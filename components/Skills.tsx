
const skillGroups = [
  {
    title: "Frontend Development",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js"],
  },
  {
    title: "Backend Development",
    skills: ["Node.js", "Express.js", "REST APIs", "MongoDB", "Firebase"],
  },
  {
    title: "Tools & Technologies",
    skills: ["Git", "GitHub", "VS Code", "Docker", "Tailwind CSS"],
  },
];

export default function Skills() {
  return (
    <section id="skills" className="px-6 md:px-16 py-24">
      <div className="max-w-6xl mx-auto">

        <p className="text-cyan-400 font-medium mb-3">
          WHAT I WORK WITH
        </p>

        <h2 className="text-4xl font-bold text-white mb-4">
          Technical Skills
        </h2>

        <p className="text-gray-400 max-w-2xl mb-12">
          Technologies and tools I use to build modern
          and scalable web applications.
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-7">
          {skillGroups.map((group) => (
            <div
              key={group.title}
              className="bg-slate-900 border border-gray-700 rounded-2xl p-7 hover:border-cyan-400 transition"
            >
              <h3 className="text-xl font-semibold text-white mb-6">
                {group.title}
              </h3>

              <div className="flex flex-wrap gap-3">
                {group.skills.map((skill) => (
                  <span
                    key={skill}
                    className="text-sm text-cyan-300 bg-cyan-950 px-4 py-2 rounded-lg"
                  >
                    {skill}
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
