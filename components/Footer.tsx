
export default function Footer() {
  return (
    <footer className="bg-slate-950 border-t border-gray-800 px-6 md:px-16 py-10">

      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">

        {/* Logo */}
        <div>
          <h2 className="text-2xl font-bold text-cyan-400">
            Nelson<span className="text-white">.</span>
          </h2>

          <p className="text-gray-400 text-sm mt-2">
            Full Stack Web Developer
          </p>
        </div>

        {/* Social Links */}
        <div className="flex gap-6 text-gray-400">
          <a
            href="https://github.com/xyz-pixel"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-cyan-400 transition"
          >
            LinkedIn
          </a>
        </div>

      </div>

      {/* Copyright */}
      <div className="max-w-6xl mx-auto border-t border-gray-800 mt-8 pt-6 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()} Nelson. All rights reserved.
        </p>
      </div>

    </footer>
  );
}
