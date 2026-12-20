import Hero from "@/components/Hero";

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
     <Hero name="Nelson" role="Full Stack Web Developer" description="I'm a Full Stack Web Developer specializing in Next.js, React and modern web technologies. I build responsive, scalable and user-friendly digital experiences." />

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
