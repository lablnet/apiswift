export default function Landing() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-24 text-center">
      <h1 className="text-4xl md:text-5xl lg:text-6xl font-extrabold tracking-tight mb-6 md:mb-8 text-text">
        The Modern <span className="text-primary-500">API Client</span>
      </h1>
      <p className="text-base md:text-xl text-textMuted max-w-2xl mx-auto mb-8 md:mb-12 leading-relaxed">
        Test, debug, and document your APIs directly from the browser. Fully local, incredibly fast, and beautifully designed.
      </p>
      <div className="flex justify-center gap-4">
        <a href="/tester" className="px-6 md:px-8 py-3 md:py-4 bg-primary-600 hover:bg-primary-500 text-white rounded-xl font-bold transition-all shadow-lg shadow-primary-500/30 active:scale-95">
          Start Testing Now
        </a>
      </div>
      
      <div className="mt-24 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8 text-left">
        <div className="glass-panel p-6 md:p-8">
          <h3 className="text-xl font-bold mb-4 text-primary-400">Local First</h3>
          <p className="text-textMuted text-sm md:text-base leading-relaxed">Powered by WebAssembly SQLite, your data stays in your browser. No accounts, no cloud sync, complete privacy.</p>
        </div>
        <div className="glass-panel p-6 md:p-8">
          <h3 className="text-xl font-bold mb-4 text-primary-400">Beautiful UI</h3>
          <p className="text-textMuted text-sm md:text-base leading-relaxed">A premium, dark-mode first design that feels great to use for hours.</p>
        </div>
        <div className="glass-panel p-6 md:p-8">
          <h3 className="text-xl font-bold mb-4 text-primary-400">API Documentation</h3>
          <p className="text-textMuted text-sm md:text-base leading-relaxed">Instantly export your projects as standard OpenAPI 3.0 (Swagger) specifications with a single click.</p>
        </div>
        <div className="glass-panel p-6 md:p-8">
          <h3 className="text-xl font-bold mb-4 text-primary-400">Powerful Testing</h3>
          <p className="text-textMuted text-sm md:text-base leading-relaxed">Construct complex requests, add assertions, and manage environments seamlessly.</p>
        </div>
      </div>
    </div>
  );
}
