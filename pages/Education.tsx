import React from 'react';
import { Link } from 'react-router-dom';
import { METHODS } from '../constants';

const concepts = [
  {
    title: 'Plaintext and ciphertext',
    body: 'Plaintext is the readable message. Encryption transforms it into ciphertext, which should reveal nothing useful without the key.',
  },
  {
    title: 'Keys',
    body: 'A key controls the transformation. Classical ciphers use a shift or keyword; modern systems use long random keys and carefully analysed algorithms.',
  },
  {
    title: 'Symmetric and asymmetric',
    body: 'Symmetric encryption uses one shared secret. Asymmetric systems use a public key to encrypt or verify and a private key to decrypt or sign.',
  },
  {
    title: 'Why classical ciphers fail',
    body: 'Small key spaces and preserved letter patterns allow brute force and frequency analysis. They are excellent for learning, not for protecting real data.',
  },
];

export const Education: React.FC = () => (
  <section className="mx-auto max-w-6xl px-4 py-12">
    <p className="font-mono text-sm uppercase tracking-widest text-primary">Education</p>
    <h1 className="mt-2 font-display text-4xl font-bold text-white">How encryption works</h1>
    <p className="mt-4 max-w-3xl leading-relaxed text-gray-300">
      CypherLab is a demonstration and simulation of major encryption methods.
      Start with the core ideas below, then open a method in the library to try it.
    </p>
    <div className="mt-10 grid gap-5 sm:grid-cols-2">
      {concepts.map((c) => (
        <article key={c.title} className="rounded-2xl border border-white/10 bg-surface-dark p-6">
          <h2 className="font-display text-xl font-semibold text-white">{c.title}</h2>
          <p className="mt-3 leading-relaxed text-gray-400">{c.body}</p>
        </article>
      ))}
    </div>
    <h2 className="mt-14 font-display text-2xl font-bold text-white">Methods in the library</h2>
    <ul className="mt-5 divide-y divide-white/10 rounded-2xl border border-white/10 bg-surface-dark">
      {METHODS.map((m) => (
        <li key={m.id} className="flex flex-col gap-2 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <p className="font-semibold text-white">{m.name}</p>
            <p className="text-sm text-gray-400">{m.description}</p>
          </div>
          <Link to={m.route} className="shrink-0 text-sm font-semibold text-primary">Try the simulator</Link>
        </li>
      ))}
    </ul>
  </section>
);

export default Education;
