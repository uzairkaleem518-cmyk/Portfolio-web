import Link from "next/link";
import Image from "next/image";

export default function Home() {
  return (
    <main className="min-h-[85vh] flex items-center justify-center bg-white px-6">
      <div className="max-w-xl text-center">
        <div className="w-28 h-28 rounded-full mx-auto mb-6 relative overflow-hidden border-4 border-white shadow-md">
          <Image
            src="/profile.jpg"
            alt="Uzair Kaleem"
            fill
            className="object-cover"
          />
        </div>

        <p className="text-sm font-semibold text-blue-600 tracking-wide uppercase mb-3">
          Web Developer
        </p>

        <h1 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4 tracking-tight">
          Uzair Kaleem
        </h1>

        <p className="text-base text-slate-600 leading-relaxed mb-8">
          I build fast, clean, and user-friendly web applications with
          React and Next.js. Currently expanding into full-stack
          development and AI-powered tools.
        </p>

        <div className="flex gap-4 justify-center">
          <Link
            href="/projects"
            className="bg-slate-900 text-white px-6 py-3 rounded-lg font-medium hover:bg-slate-800 transition-colors"
          >
            View My Work
          </Link>
          <Link
            href="/contact"
            className="text-slate-700 px-6 py-3 rounded-lg font-medium border border-slate-200 hover:bg-slate-50 transition-colors"
          >
            Get in Touch
          </Link>
        </div>
      </div>
    </main>
  );
}