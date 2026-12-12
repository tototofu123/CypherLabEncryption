import React from 'react';
import { Link } from 'react-router-dom';

export const Footer: React.FC = () => (
  <footer className="border-t border-white/10 bg-[#0d0d0d]">
    <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-4 py-8 text-sm text-gray-400 sm:flex-row">
      <p>CypherLab — a demonstration and simulation of major encryption methods.</p>
      <div className="flex gap-5">
        <Link to="/" className="hover:text-white">Library</Link>
        <Link to="/education" className="hover:text-white">Education</Link>
        <Link to="/legal" className="hover:text-white">Legal</Link>
      </div>
    </div>
  </footer>
);

export default Footer;
