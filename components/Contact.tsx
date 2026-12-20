
export default function Contact() {
  return (
    <section
      id="contact"
      className="px-6 md:px-16 py-24"
    >
      <div className="max-w-4xl mx-auto text-center">

        <p className="text-cyan-400 font-medium mb-3">
          GET IN TOUCH
        </p>

        <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
          Let's Work Together
        </h2>

        <p className="text-gray-400 leading-8 max-w-2xl mx-auto mb-10">
          Have a project idea or need a website for your business?
          Feel free to contact me. Let's discuss how I can help.
        </p>

        <div className="flex flex-wrap justify-center gap-5">

          <a
            href="mailto:your-email@example.com"
            className="bg-cyan-400 text-slate-950 px-8 py-3 rounded-lg font-semibold hover:bg-cyan-300 transition"
          >
            Email Me
          </a>

          <a
            href="https://www.linkedin.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="border border-cyan-400 text-cyan-400 px-8 py-3 rounded-lg font-semibold hover:bg-cyan-400 hover:text-slate-950 transition"
          >
            LinkedIn
          </a>

        </div>

      </div>
    </section>
  );
}
