
export default function Navbar() {
  return (
    <nav className="w-full px-6 md:px-16 py-6 flex justify-between items-center border-b border-gray-800">

      {/* Logo */}
      <a href="#home" className="text-2xl font-bold text-cyan-400">
        Nelson<span className="text-white">.</span>
      </a>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-gray-300">
        <a href="#home" className="hover:text-cyan-400 transition">Home</a>
        <a href="#projects" className="hover:text-cyan-400 transition">Projects</a>
        <a href="#skills" className="hover:text-cyan-400 transition">Skills</a>
        <a href="#about" className="hover:text-cyan-400 transition">About</a>
        <a href="#contact" className="hover:text-cyan-400 transition">Contact</a>
      </div>

      {/* Contact Button */}
      <a
        href="#contact"
        className="bg-cyan-400 text-slate-950 px-5 py-2 rounded-lg font-semibold hover:bg-cyan-300 transition"
      >
        Hire Me
      </a>

    </nav>
  );
}
