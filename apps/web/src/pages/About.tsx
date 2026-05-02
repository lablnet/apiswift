export default function About() {
  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-16">
      <h1 className="text-3xl md:text-4xl font-bold mb-6 md:mb-8 text-text">About APISwift</h1>
      <div className="prose prose-invert max-w-none">
        <p className="text-base md:text-lg text-textMuted mb-6 leading-relaxed">
          APISwift is built with a simple philosophy: API testing should be fast, beautiful, and completely private.
        </p>
        <p className="text-sm md:text-base text-textMuted mb-6 leading-relaxed">
          Traditional API clients often require you to create accounts and sync your sensitive request data to their servers. We believe your data is yours. By leveraging modern web technologies like WebAssembly and an embedded SQLite database, APISwift stores everything directly on your machine.
        </p>
        <div className="glass-panel p-6 md:p-8 mt-12">
          <h2 className="text-xl md:text-2xl font-bold mb-4 text-primary-400">Our Tech Stack</h2>
          <ul className="list-disc pl-6 text-textMuted space-y-2 text-sm md:text-base">
            <li>React 19 & TypeScript for a robust frontend</li>
            <li>Tailwind CSS for a premium aesthetic</li>
            <li>Zustand for lightweight state management</li>
            <li>sql.js (SQLite compiled to WASM) for local data persistence</li>
          </ul>
        </div>
      </div>
    </div>
  );
}
