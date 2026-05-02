export default function Landing() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 text-center">
      <h1 className="text-5xl font-extrabold tracking-tight mb-8">
        The Modern <span className="text-primary-500">API Client</span>
      </h1>
      <p className="text-xl text-textMuted max-w-2xl mx-auto mb-12">
        Test, debug, and document your APIs directly from the browser. Fully local, incredibly fast, and beautifully designed.
      </p>
      <div className="flex justify-center gap-4">
        <a href="/tester" className="px-8 py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-lg font-semibold transition-colors shadow-lg shadow-primary-500/30">
          Start Testing Now
        </a>
      </div>
      
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
        <div className="glass-panel p-8">
          <h3 className="text-xl font-semibold mb-4 text-primary-400">Local First</h3>
          <p className="text-textMuted">Powered by WebAssembly SQLite, your data stays in your browser. No accounts, no cloud sync, complete privacy.</p>
        </div>
        <div className="glass-panel p-8">
          <h3 className="text-xl font-semibold mb-4 text-primary-400">Beautiful UI</h3>
          <p className="text-textMuted">A premium, dark-mode first design that feels great to use for hours.</p>
        </div>
        <div className="glass-panel p-8">
          <h3 className="text-xl font-semibold mb-4 text-primary-400">Powerful Testing</h3>
          <p className="text-textMuted">Construct complex requests, add assertions, and manage environments seamlessly.</p>
        </div>
      </div>
    </div>
  );
}
