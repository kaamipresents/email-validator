import React from 'react';
import { NavLink, Link } from 'react-router-dom';

export default function Sidebar() {
  const getNavLinkClass = ({ isActive }) => 
    `flex items-center gap-3 px-6 py-3 transition-all duration-200 ease-in-out ${
      isActive 
        ? 'text-primary font-bold border-r-4 border-primary bg-surface-variant/50' 
        : 'text-secondary hover:bg-surface-variant/50 font-medium'
    }`;

  const getIconClass = ({ isActive }) =>
    `material-symbols-outlined ${isActive ? 'fill-icon' : ''}`;

  return (
    <aside className="hidden lg:flex flex-col h-screen w-64 fixed left-0 top-0 bg-surface-container-low py-8 z-40">
      <div className="px-6 mb-10 mt-16 text-center lg:text-left">
        <Link to="/">
            <h2 className="font-headline text-2xl text-primary font-bold tracking-tight">Alexandria</h2>
            <p className="font-body text-[10px] font-bold text-secondary uppercase tracking-[0.2em] mt-1 ml-1">Email Intelligence</p>
        </Link>
      </div>
      <nav className="flex-1 space-y-1 mt-4">
        <NavLink to="/" className={getNavLinkClass} end>
          {({ isActive }) => (
            <>
              <span className={getIconClass({isActive})}>verified_user</span>
              <span className="font-body text-sm">Verify</span>
            </>
          )}
        </NavLink>
        <NavLink to="/bulk" className={getNavLinkClass}>
          {({ isActive }) => (
            <>
              <span className={getIconClass({isActive})}>list_alt</span>
              <span className="font-body text-sm">Bulk Check</span>
            </>
          )}
        </NavLink>
        <NavLink to="/blocklist" className={getNavLinkClass}>
          {({ isActive }) => (
            <>
              <span className={getIconClass({isActive})}>block</span>
              <span className="font-body text-sm">Blocklist</span>
            </>
          )}
        </NavLink>
        <NavLink to="/settings" className={getNavLinkClass}>
          {({ isActive }) => (
            <>
              <span className={getIconClass({isActive})}>settings</span>
              <span className="font-body text-sm">Settings</span>
            </>
          )}
        </NavLink>
      </nav>
      <div className="px-6 mt-auto pb-4">
        <div className="p-4 rounded-xl bg-gradient-to-br from-primary to-primary-container text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 -mt-2 -mr-2 opacity-10">
            <span className="material-symbols-outlined text-6xl">insights</span>
          </div>
          <p className="text-[10px] font-label font-bold uppercase tracking-widest opacity-90 mb-3 relative z-10">Current Plan: Free</p>
          <button className="w-full py-2.5 bg-white text-primary font-bold text-xs rounded-lg hover:shadow-md transition-all active:scale-95 relative z-10">Upgrade to Pro</button>
        </div>
      </div>
    </aside>
  );
}
