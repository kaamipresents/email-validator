from flask import Flask, request, jsonify
from flask_cors import CORS
import logging
from validator import validate_email_logic

# Configure logging
logging.basicConfig(level=logging.INFO)
logger = logging.getLogger(__name__)

app = Flask(__name__)
# Enable CORS for all routes to accept frontend requests
CORS(app)

@app.route('/api/validate', methods=['POST'])
def validate_email():
    try:
        data = request.get_json()
        if not data or 'email' not in data:
            return jsonify({'error': 'Email is required'}), 400
            
        email = data['email']
        logger.info(f"Validating email: {email}")
        
        # Run core validation logic
        result = validate_email_logic(email)
        
        return jsonify(result), 200
        
    except Exception as e:
        logger.error(f"Error during validation: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

if __name__ == '__main__':
    # Run the Flask app
    app.run(host='0.0.0.0', port=5000, debug=True)
