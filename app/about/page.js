
export default function About() {
  const skills = [
    "JavaScript",
    "React",
    "Next.js",
    "Node.js",
    "MongoDB",
    "Tailwind CSS",
    "Git & GitHub",
  ];

  return (
    <main className="max-w-2xl mx-auto px-6 py-20">
      <p className="text-sm font-semibold text-blue-600 tracking-wide uppercase mb-3">
        About
      </p>
      <h1 className="text-4xl font-bold text-slate-900 mb-6 tracking-tight">
        A bit about me
      </h1>

      <p className="text-slate-600 leading-relaxed mb-12">
        Hi, I'm Uzair Kaleem, a web developer passionate about building
        clean and functional web applications using React and Next.js.
        I enjoy turning ideas into real, working products — and I'm
        currently expanding my skills into full-stack development and
        AI-powered applications.
      </p>

      <h2 className="text-lg font-semibold text-slate-900 mb-4">
        Skills
      </h2>

      <div className="flex flex-wrap gap-2">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="bg-slate-50 border border-slate-200 text-slate-700 px-4 py-2 rounded-lg text-sm font-medium"
          >
            {skill}
          </span>
        ))}
      </div>
    </main>
  );
}