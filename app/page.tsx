
const skills = ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      {/* Navbar */}
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <a href="#" className="text-2xl font-bold tracking-tight">
          Nelson<span className="text-cyan-400">.</span>
        </a>

        <div className="hidden items-center gap-8 text-sm text-gray-400 md:flex">
          <a href="#home" className="transition hover:text-cyan-400">Home</a>
          <a href="#about" className="transition hover:text-cyan-400">About</a>
          <a href="#projects" className="transition hover:text-cyan-400">Projects</a>
          <a href="#contact" className="transition hover:text-cyan-400">Contact</a>
        </div>

        <a
          href="#contact"
          className="rounded-full border border-cyan-400/50 px-5 py-2.5 text-sm text-cyan-300 transition hover:bg-cyan-400 hover:text-black"
        >
          Let's Talk
        </a>
      </nav>

      {/* Hero Section */}
      <section
        id="home"
        className="mx-auto flex min-h-[80vh] max-w-7xl flex-col justify-center px-6 py-20"
      >
        <div className="max-w-3xl">

          <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
            <span className="h-2 w-2 rounded-full bg-cyan-400" />
            Available for freelance projects
          </div>

          <p className="mb-4 text-lg font-medium text-gray-400">
            Hello, I'm Nelson
          </p>

          <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
            Building Digital
            <span className="block text-cyan-400">
              Experiences.
            </span>
          </h1>

          <p className="mt-7 max-w-2xl text-lg leading-8 text-gray-400">
            I'm a Full Stack Web Developer specializing in Next.js,
            React and modern web technologies. I build responsive,
            scalable and user-friendly digital experiences.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#projects"
              className="rounded-full bg-cyan-400 px-7 py-3.5 font-semibold text-black transition hover:bg-cyan-300"
            >
              Explore My Work →
            </a>

            <a
              href="#contact"
              className="rounded-full border border-white/20 px-7 py-3.5 font-semibold transition hover:border-cyan-400 hover:text-cyan-400"
            >
              Contact Me
            </a>
          </div>

          {/* Technology Stack */}
          <div className="mt-16 border-t border-white/10 pt-8">
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-gray-500">
              Technologies I Work With
            </p>

            <div className="flex flex-wrap gap-3">
              {skills.map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-white/10 bg-white/[0.03] px-4 py-2 text-sm text-gray-300 transition hover:border-cyan-400/50 hover:text-cyan-300"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>

        </div>
      </section>

      {/* Placeholder sections for next lessons */}
      <section id="about" className="px-6 py-10 text-center text-gray-500">
        About section coming next.
      </section>

      <section id="projects" className="px-6 py-10 text-center text-gray-500">
        Projects section coming next.
      </section>

      <section id="contact" className="px-6 py-10 text-center text-gray-500">
        Contact section coming next.
      </section>

    </main>
  );
}
