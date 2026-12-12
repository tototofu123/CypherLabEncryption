import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { METHODS } from '../constants';

export const Library: React.FC = () => {
  const [query, setQuery] = useState('');
  const methods = useMemo(
    () =>
      METHODS.filter(
        (m) =>
          m.name.toLowerCase().includes(query.toLowerCase()) ||
          m.description.toLowerCase().includes(query.toLowerCase()) ||
          m.category.toLowerCase().includes(query.toLowerCase())
      ),
    [query]
  );
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <p className="font-mono text-sm uppercase tracking-widest text-primary">CypherLab</p>
      <h1 className="mt-2 font-display text-4xl font-bold text-white sm:text-5xl">
        Encryption, demonstrated and simulated.
      </h1>
      <p className="mt-4 max-w-2xl text-gray-300">
        Explore major encryption methods, from classical ciphers to modern algorithms,
        with a basic description and an interactive simulation for each one.
      </p>
      <input
        value={query}
        onChange={(e) => setQuery(e.target.value)}
        placeholder="Search methods..."
        className="mt-8 w-full max-w-md rounded-lg border border-white/15 bg-white/5 px-4 py-3 text-white placeholder-gray-500 outline-none focus:border-primary"
      />
      <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {methods.map((m) => (
          <Link
            key={m.id}
            to={m.route}
            className="block rounded-2xl border border-white/10 bg-surface-dark p-6 transition hover:border-primary/60"
          >
            <div className="flex items-start justify-between gap-3">
              <span className="material-symbols-outlined text-3xl text-primary">{m.icon}</span>
              <span className="rounded-full border border-white/15 px-2 py-1 text-xs text-gray-300">
                {m.era}
              </span>
            </div>
            <h2 className="mt-4 font-display text-xl font-semibold text-white">{m.name}</h2>
            <p className="mt-2 text-sm leading-relaxed text-gray-400">{m.description}</p>
            <div className="mt-4 flex items-center justify-between text-xs text-gray-500">
              <span>{m.category}</span>
              <span>Security {m.securityScore}/10</span>
            </div>
            <p className="mt-4 text-sm font-semibold text-primary">Open simulator</p>
          </Link>
        ))}
      </div>
      {methods.length === 0 && <p className="mt-10 text-gray-400">No methods match your search.</p>}
    </section>
  );
};

export default Library;
