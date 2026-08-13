export default function Contact() {
  return (
    <main className="max-w-xl mx-auto px-6 py-20 text-center">
      <p className="text-sm font-semibold text-blue-600 tracking-wide uppercase mb-3">
        Contact
      </p>
      <h1 className="text-4xl font-bold text-slate-900 mb-4 tracking-tight">
        Let's work together
      </h1>
      <p className="text-slate-600 leading-relaxed mb-10">
        Feel free to reach out — I'm always open to discussing new
        projects or opportunities.
      </p>

      <div className="flex flex-col gap-3 max-w-xs mx-auto">
        <a
          href="mailto:uzair@example.com"
          className="bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors"
        >
          Email Me
        </a>
        <a
          href="https://github.com"
          target="_blank"
          className="text-slate-700 px-6 py-3 rounded-lg font-medium border border-slate-200 hover:bg-slate-50 transition-colors"
        >
          GitHub
        </a>
        <a
          href="https://linkedin.com"
          target="_blank"
          className="text-slate-700 px-6 py-3 rounded-lg font-medium border border-slate-200 hover:bg-slate-50 transition-colors"
        >
          LinkedIn
        </a>
      </div>
    </main>
  );
}