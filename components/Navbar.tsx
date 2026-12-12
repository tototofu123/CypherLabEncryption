import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const links = [
  { to: '/', label: 'Library' },
  { to: '/education', label: 'Education' },
  { to: '/legal', label: 'Legal' },
];

export const Navbar: React.FC = () => (
  <header className="sticky top-0 z-50 border-b border-white/10 bg-[#121212]/90 backdrop-blur">
    <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
      <Link to="/" className="font-display text-xl font-bold tracking-wide text-white">
        Cypher<span className="text-primary">Lab</span>
      </Link>
      <div className="flex items-center gap-5 text-sm">
        {links.map((l) => (
          <NavLink key={l.to} to={l.to} className={({ isActive }) => isActive ? 'text-primary font-semibold' : 'text-gray-300 hover:text-white'}>
            {l.label}
          </NavLink>
        ))}
      </div>
    </nav>
  </header>
);

export default Navbar;
