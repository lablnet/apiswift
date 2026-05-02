export default function FAQ() {
  const faqs = [
    { q: "Is my data stored on a server?", a: "No. All your requests, history, and environments are stored locally in your browser using an embedded SQLite database." },
    { q: "Is APISwift open source?", a: "Yes, APISwift is completely open source and free to use." },
    { q: "Can I document my APIs?", a: "Absolutely. APISwift includes a one-click export feature that converts your projects into standard OpenAPI 3.0 (Swagger) specifications. To use it, create a project, save your requests to it, and click the 'OpenAPI' (book icon) next to the project name in the sidebar." },
    { q: "What is the difference between OpenAPI and Swagger?", a: "Swagger was the original name for the specification. Since version 3.0, the spec has been renamed to OpenAPI. Today, 'Swagger' usually refers to the set of tools (like Swagger UI) used to implement the OpenAPI specification." },
    { q: "Can I use it offline?", a: "Yes! Because it's a client-side application with local storage, you can test local APIs even without an internet connection." }
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 md:py-16">
      <h1 className="text-3xl md:text-4xl font-bold mb-8 md:mb-12 text-center text-text">Frequently Asked Questions</h1>
      <div className="space-y-4 md:space-y-6">
        {faqs.map((faq, i) => (
          <div key={i} className="glass-panel p-6">
            <h3 className="text-lg md:text-xl font-bold mb-3 text-primary-300">{faq.q}</h3>
            <p className="text-sm md:text-base text-textMuted leading-relaxed">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
