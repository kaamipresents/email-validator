import React from 'react';
import { Routes, Route, NavLink } from 'react-router-dom';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import EmailValidator from './components/EmailValidator';
import BulkCheck from './pages/BulkCheck';
import Blocklist from './pages/Blocklist';
import History from './pages/History';
import Settings from './pages/Settings';
import ApiDocs from './pages/ApiDocs';
import Help from './pages/Help';

function App() {
  return (
    <>
      <Header />
      <Sidebar />
      <main className="pt-24 lg:pl-64 min-h-screen">
        <Routes>
          <Route path="/" element={<EmailValidator />} />
          <Route path="/bulk" element={<BulkCheck />} />
          <Route path="/blocklist" element={<Blocklist />} />
          <Route path="/history" element={<History />} />
          <Route path="/settings" element={<Settings />} />
          <Route path="/docs" element={<ApiDocs />} />
          <Route path="/help" element={<Help />} />
        </Routes>
      </main>
      
      {/* Bottom Nav for Mobile */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white/90 backdrop-blur-lg border-t border-outline-variant/20 px-4 py-3 flex justify-around items-center z-50 pb-safe">
        <NavLink 
          to="/" 
          className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-secondary hover:text-primary transition-colors'}`}
        >
          <span className="material-symbols-outlined fill-icon">dashboard</span>
          <span className="text-[10px] font-label font-bold">Home</span>
        </NavLink>
        <NavLink 
          to="/history" 
          className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-secondary hover:text-primary transition-colors'}`}
        >
          <span className="material-symbols-outlined fill-icon">history</span>
          <span className="text-[10px] font-label">History</span>
        </NavLink>
        <NavLink 
          to="/settings" 
          className={({ isActive }) => `flex flex-col items-center gap-1 ${isActive ? 'text-primary' : 'text-secondary hover:text-primary transition-colors'}`}
        >
          <span className="material-symbols-outlined fill-icon">manage_accounts</span>
          <span className="text-[10px] font-label">Account</span>
        </NavLink>
      </nav>
    </>
  );
}

export default App;
