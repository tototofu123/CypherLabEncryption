import React, { useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { METHODS } from '../constants';

function shiftChar(ch: string, shift: number): string {
  const code = ch.charCodeAt(0);
  if (code >= 65 && code <= 90) return String.fromCharCode(((code - 65 + shift) % 26 + 26) % 26 + 65);
  if (code >= 97 && code <= 122) return String.fromCharCode(((code - 97 + shift) % 26 + 26) % 26 + 97);
  return ch;
}

function transform(text: string, key: string, algo: string, decrypt: boolean): string {
  const kind = algo.toLowerCase();
  const dir = decrypt ? -1 : 1;
  try {
    if (kind.includes('base64')) return decrypt ? atob(text) : btoa(text);
    if (kind.includes('atbash')) {
      return text.split('').map((ch) => {
        const c = ch.charCodeAt(0);
        if (c >= 65 && c <= 90) return String.fromCharCode(155 - c);
        if (c >= 97 && c <= 122) return String.fromCharCode(219 - c);
        return ch;
      }).join('');
    }
    if (kind.includes('vigenere') || kind.includes('vigenère')) {
      const k = (key || 'KEY').toUpperCase().replace(/[^A-Z]/g, '') || 'KEY';
      let i = 0;
      return text.split('').map((ch) => {
        if (!/[A-Za-z]/.test(ch)) return ch;
        const s = dir * (k.charCodeAt(i++ % k.length) - 65);
        return shiftChar(ch, s);
      }).join('');
    }
    if (kind.includes('caesar') || kind.includes('rot')) {
      const parsed = parseInt(key, 10);
      const shift = kind.includes('rot13') ? 13 : Number.isNaN(parsed) ? 3 : parsed;
      return text.split('').map((ch) => shiftChar(ch, dir * shift)).join('');
    }
    const k = key || 'CypherLab';
    const xored = text.split('').map((ch, i) =>
      String.fromCharCode(ch.charCodeAt(0) ^ k.charCodeAt(i % k.length))
    ).join('');
    return decrypt ? xored : xored;
  } catch {
    return 'Unable to transform this input. Check the text and key, then try again.';
  }
}

export const Simulator: React.FC = () => {
  const { id } = useParams();
  const method = METHODS.find((m) => m.id === id || m.route.endsWith('/' + id));
  const [text, setText] = useState('Hello, CypherLab!');
  const [key, setKey] = useState('3');
  const [decrypt, setDecrypt] = useState(false);
  const output = useMemo(
    () => (method ? transform(text, key, method.algoType + ' ' + method.id, decrypt) : ''),
    [text, key, decrypt, method]
  );
  if (!method) {
    return (
      <section className="mx-auto max-w-4xl px-4 py-16">
        <h1 className="font-display text-3xl font-bold text-white">Method not found</h1>
        <p className="mt-3 text-gray-400">Choose a method from the library.</p>
        <Link to="/" className="mt-6 inline-block font-semibold text-primary">Back to Library</Link>
      </section>
    );
  }
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <Link to="/" className="text-sm font-semibold text-primary">Back to Library</Link>
      <div className="mt-6 flex items-start gap-4">
        <span className="material-symbols-outlined text-5xl text-primary">{method.icon}</span>
        <div>
          <p className="font-mono text-sm uppercase tracking-widest text-gray-400">
            {method.era} · {method.category}
          </p>
          <h1 className="mt-1 font-display text-4xl font-bold text-white">{method.name}</h1>
        </div>
      </div>
      <p className="mt-6 max-w-3xl leading-relaxed text-gray-300">{method.longDescription}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {method.tags.map((t) => (
          <span key={t} className="rounded-full border border-white/15 px-3 py-1 text-xs text-gray-300">{t}</span>
        ))}
      </div>
      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-surface-dark p-6">
          <label className="text-sm font-semibold text-white">Input text</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            rows={6}
            className="mt-3 w-full rounded-lg border border-white/15 bg-black/30 px-4 py-3 text-white outline-none focus:border-primary"
          />
          <label className="mt-5 block text-sm font-semibold text-white">Key / shift</label>
          <input
            value={key}
            onChange={(e) => setKey(e.target.value)}
            className="mt-3 w-full rounded-lg border border-white/15 bg-black/30 px-4 py-3 text-white outline-none focus:border-primary"
          />
          <div className="mt-5 flex gap-3">
            <button onClick={() => setDecrypt(false)} className={!decrypt ? 'rounded-lg bg-primary px-4 py-2 font-semibold text-black' : 'rounded-lg border border-white/20 px-4 py-2 text-white'}>Encrypt</button>
            <button onClick={() => setDecrypt(true)} className={decrypt ? 'rounded-lg bg-primary px-4 py-2 font-semibold text-black' : 'rounded-lg border border-white/20 px-4 py-2 text-white'}>Decrypt</button>
          </div>
        </div>
        <div className="rounded-2xl border border-primary/30 bg-surface-dark p-6">
          <p className="text-sm font-semibold text-white">Output</p>
          <p className="mt-3 min-h-40 whitespace-pre-wrap break-words rounded-lg bg-black/40 px-4 py-3 font-mono text-primary">{output}</p>
          <p className="mt-4 text-sm text-gray-400">Security score: {method.securityScore}/10</p>
          <p className="mt-2 text-sm text-gray-400">Known vulnerability: {method.vulnerability}</p>
          <p className="mt-4 text-xs text-gray-500">Educational simulation only. Do not use classical or demonstration ciphers to protect real data.</p>
        </div>
      </div>
    </section>
  );
};

export default Simulator;
