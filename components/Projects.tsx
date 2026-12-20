
type Project = {
  title: string;
  description: string;
  technologies: string[];
  category: string;
};

const projects: Project[] = [
  {
    title: "Restaurant Website",
    description:
      "A modern restaurant website with menu, services and contact information.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "Web Development",
  },
  {
    title: "Academy Management",
    description:
      "A platform concept for managing students, courses and academic records.",
    technologies: ["React", "Node.js", "MongoDB"],
    category: "Full Stack",
  },
  {
    title: "Personal Portfolio",
    description:
      "A responsive personal portfolio to showcase skills and development projects.",
    technologies: ["Next.js", "TypeScript", "Tailwind CSS"],
    category: "Frontend",
  },
];

export default function Projects() {
  return (
    <section id="projects" className="px-6 md:px-16 py-24">
      <div className="max-w-6xl mx-auto">

        <p className="text-cyan-400 mb-3 font-medium">
          MY WORK
        </p>

        <h2 className="text-4xl font-bold text-white mb-4">
          Featured Projects
        </h2>

        <p className="text-gray-400 mb-12 max-w-2xl">
          A collection of projects demonstrating my
          skills in modern web development.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {projects.map((project, index) => (
            <div
              key={project.title}
              className="border border-gray-700 rounded-2xl p-7 bg-slate-900 hover:border-cyan-400 transition"
            >
              <p className="text-cyan-400 text-sm mb-4">
                {project.category}
              </p>

              <h3 className="text-xl font-bold text-white mb-3">
                {project.title}
              </h3>

              <p className="text-gray-400 leading-7 mb-6">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs text-cyan-300 bg-cyan-950 px-3 py-2 rounded-full"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
