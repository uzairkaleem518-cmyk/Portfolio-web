export default function Projects() {
  const projects = [
    {
      title: "Portfolio Website",
      description:
        "My personal portfolio built with Next.js and Tailwind CSS, featuring responsive design and smooth navigation.",
      tech: ["Next.js", "Tailwind CSS", "React"],
      github: "https://github.com",
      live: "https://example.com",
    },
    {
      title: "Todo App",
      description:
        "A todo list application built with React, using useReducer for state management and localStorage for persistence.",
      tech: ["React", "useReducer", "CSS"],
      github: "https://github.com",
      live: "https://example.com",
    },
    {
      title: "Weather App",
      description:
        "A weather forecast app that fetches real-time data from an external API and displays it with a clean UI.",
      tech: ["React", "API", "useEffect"],
      github: "https://github.com",
      live: "https://example.com",
    },
  ];

  return (
    <main className="max-w-3xl mx-auto px-6 py-20">
      <p className="text-sm font-semibold text-blue-600 tracking-wide uppercase mb-3">
        Work
      </p>
      <h1 className="text-4xl font-bold text-slate-900 mb-3 tracking-tight">
        Projects
      </h1>
      <p className="text-slate-600 mb-12">
        A few things I've built while learning and practicing web development.
      </p>

      <div className="grid gap-5 sm:grid-cols-2">
        {projects.map((project, index) => (
          <div
            key={index}
            className="border border-slate-200 rounded-xl p-6 hover:border-slate-300 hover:shadow-sm transition-all flex flex-col"
          >
            <h2 className="text-lg font-semibold text-slate-900 mb-2">
              {project.title}
            </h2>

            <p className="text-slate-600 text-sm mb-4 flex-grow leading-relaxed">
              {project.description}
            </p>

            <div className="flex flex-wrap gap-2 mb-5">
              {project.tech.map((item, i) => (
                <span
                  key={i}
                  className="bg-slate-50 text-slate-600 text-xs px-3 py-1 rounded-md font-medium"
                >
                  {item}
                </span>
              ))}
            </div>

            <div className="flex gap-4 text-sm font-medium pt-4 border-t border-slate-100">
              <a
                href={project.github}
                target="_blank"
                className="text-slate-700 hover:text-slate-900 transition-colors"
              >
                GitHub
              </a>
              <a
                href={project.live}
                target="_blank"
                className="text-blue-600 hover:text-blue-700 transition-colors"
              >
                Live Demo
              </a>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}