import re
import dns.resolver
import smtplib
import socket
import logging

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

# Basic disposable domains list for demonstration
DISPOSABLE_DOMAINS = {
    'mailinator.com', '10minutemail.com', 'guerrillamail.com', 'temp-mail.org', 
    'trashmail.com', 'yopmail.com', 'throwawaymail.com', 'tempmail.com'
}

ROLE_BASED_PREFIXES = {
    'admin', 'info', 'sales', 'support', 'webmaster', 'billing', 
    'postmaster', 'abuse', 'contact', 'help', 'noreply', 'no-reply'
}

def validate_format(email: str) -> bool:
    """Validate email syntax using Regex."""
    # A standard regex check for basic syntax
    regex = r'^[\w\.-]+@([\w-]+\.)+[\w-]{2,4}$'
    return re.match(regex, email) is not None

def get_domain(email: str) -> str:
    """Extract domain from email."""
    try:
        return email.split('@')[1].lower()
    except IndexError:
        return ''

def get_prefix(email: str) -> str:
    """Extract local part (prefix) from email."""
    try:
        return email.split('@')[0].lower()
    except IndexError:
        return ''

def get_mx_records(domain: str) -> list:
    """Fetch MX records for a domain."""
    records = []
    try:
        answers = dns.resolver.resolve(domain, 'MX')
        records = sorted([{ 'preference': r.preference, 'exchange': str(r.exchange).rstrip('.') } for r in answers], key=lambda x: x['preference'])
    except Exception as e:
        logger.error(f"MX lookup failed for {domain}: {str(e)}")
    return records

def check_smtp(mx_record: str, domain: str, email: str, sender_email: str = 'verify@example.com') -> dict:
    """
    Perform SMTP handshake to:
    1. Check if domain exists/responds.
    2. Check if the recipient email exists.
    3. Determine if the domain has a catch-all configuration.
    """
    results = {
        'smtp_check': False,
        'catch_all': False,
        'error': None
    }
    
    # Generate a random likely non-existent email to test catch-all
    random_fake_email = f"invalid999randomlygenerated001@{domain}"
    
    try:
        # Connect to MX server
        server = smtplib.SMTP(timeout=5)
        server.set_debuglevel(0)
        server.connect(mx_record, 25)
        server.helo(server.local_hostname or socket.gethostname())
        server.mail(sender_email)
        
        # Test catch-all
        code_catch_all, _ = server.rcpt(random_fake_email)
        if code_catch_all == 250:
            results['catch_all'] = True
            
        # Test actual recipient
        code_recipient, _ = server.rcpt(email)
        if code_recipient == 250:
            results['smtp_check'] = True
            
        server.quit()
    except Exception as e:
        logger.error(f"SMTP check failed on {mx_record} for {email}: {str(e)}")
        results['error'] = str(e)
    
    return results

def validate_email_logic(email: str) -> dict:
    """Run all validation steps and aggregate results."""
    result = {
        'email': email,
        'valid_format': False,
        'domain_exists': False,
        'mx_records': False,
        'smtp_check': False,
        'catch_all': False,
        'disposable': False,
        'role_based': False,
        'status': 'invalid'
    }
    
    # 1. Format Validation
    if not validate_format(email):
        return result
        
    result['valid_format'] = True
    
    domain = get_domain(email)
    prefix = get_prefix(email)
    
    if not domain:
        return result
        
    # 2. Role-based & Disposable Checks
    if prefix in ROLE_BASED_PREFIXES:
        result['role_based'] = True
        
    if domain in DISPOSABLE_DOMAINS:
        result['disposable'] = True
        
    # 3. MX Records
    mx_list = get_mx_records(domain)
    if not mx_list:
        return result
        
    result['mx_records'] = True
    result['domain_exists'] = True
    
    # 4. SMTP Handshake on highest priority MX record
    best_mx = mx_list[0]['exchange']
    smtp_results = check_smtp(best_mx, domain, email)
    
    # If connection times out, we assume domain exists but smtp fails. We treat as unknown or invalid.
    # To keep it robust, if error occurs we mark as unknown unless disposable
    if smtp_results.get('error'):
        result['status'] = 'unknown'
        # Can still flag risky if disposable or role_based
        if result['disposable']:
            result['status'] = 'invalid'
        elif result['role_based']:
            result['status'] = 'risky'
        return result
    
    result['smtp_check'] = smtp_results['smtp_check']
    result['catch_all'] = smtp_results['catch_all']
    
    # 5. Determine Overall Status
    if result['disposable'] or (result['valid_format'] and not result['mx_records']):
        result['status'] = 'invalid'
    elif result['catch_all'] or result['role_based']:
        result['status'] = 'risky'
    elif result['smtp_check']:
        result['status'] = 'valid'
    else:
        # If smtp_check is false but mx records exist, and connection succeeded, then mailbox doesn't exist.
        result['status'] = 'invalid'
        
    return result
