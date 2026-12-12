import React from 'react';

export const Legal: React.FC = () => (
  <section className="mx-auto max-w-4xl px-4 py-12">
    <p className="font-mono text-sm uppercase tracking-widest text-primary">Legal</p>
    <h1 className="mt-2 font-display text-4xl font-bold text-white">Terms and disclaimer</h1>
    <div className="mt-8 space-y-8 leading-relaxed text-gray-300">
      <div>
        <h2 className="font-display text-xl font-semibold text-white">Educational use</h2>
        <p className="mt-2">
          CypherLab demonstrates and simulates major encryption methods for learning
          purposes. The simulations run in your browser and are provided as-is,
          without warranty of any kind.
        </p>
      </div>
      <div>
        <h2 className="font-display text-xl font-semibold text-white">Not for real data</h2>
        <p className="mt-2">
          Classical and demonstration ciphers shown here are not secure. Do not use
          them to protect passwords, personal information, or any real data. Use
          well-reviewed modern cryptography libraries and protocols instead.
        </p>
      </div>
      <div>
        <h2 className="font-display text-xl font-semibold text-white">Privacy</h2>
        <p className="mt-2">
          Text you type into a simulator is processed locally in your browser for
          the demonstration. Do not enter sensitive information into any online tool.
        </p>
      </div>
    </div>
  </section>
);

export default Legal;
