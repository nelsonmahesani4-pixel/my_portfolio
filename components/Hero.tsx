
type HeroProps = {
  name: string;
  role: string;
  description: string;
};

export default function Hero({
  name,
  role,
  description,
}: HeroProps) {
  return (
    <section
      id="home"
      className="mx-auto flex min-h-[85vh] max-w-7xl items-center px-6 py-20"
    >
      <div className="max-w-3xl">

        {/* Availability Badge */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-cyan-400/20 bg-cyan-400/5 px-4 py-2 text-sm text-cyan-300">
          <span className="h-2 w-2 rounded-full bg-cyan-400" />
          Available for freelance projects
        </div>

        {/* Introduction */}
        <p className="mb-4 text-lg text-gray-400">
          Hello, I'm {name}
        </p>

        {/* Main Heading */}
        <h1 className="text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
          Building Digital
          <span className="block text-cyan-400">
            Experiences.
          </span>
        </h1>

        {/* Role */}
        <h2 className="mt-6 text-xl font-semibold text-white sm:text-2xl">
          {role}
        </h2>

        {/* Description */}
        <p className="mt-5 max-w-2xl text-lg leading-8 text-gray-400">
          {description}
        </p>

        {/* Buttons */}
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

      </div>
    </section>
  );
}
