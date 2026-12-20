
export default function About() {
  return (
    <section
      id="about"
      className="px-6 md:px-16 py-24"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        {/* Left Content */}
        <div>
          <p className="text-cyan-400 font-medium mb-3">
            GET TO KNOW ME
          </p>

          <h2 className="text-4xl font-bold text-white mb-6">
            About Me
          </h2>

          <p className="text-gray-400 leading-8 mb-5">
            I'm a Full Stack Web Developer passionate about
            building modern, responsive and user-friendly
            web applications.
          </p>

          <p className="text-gray-400 leading-8 mb-5">
            I work with technologies like Next.js, React,
            TypeScript, Node.js and MongoDB to create
            practical digital solutions.
          </p>

          <p className="text-gray-400 leading-8">
            I enjoy learning new technologies, solving
            problems and continuously improving my
            development skills.
          </p>
        </div>

        {/* Right Content */}
        <div className="bg-slate-900 border border-gray-700 rounded-2xl p-8">

          <h3 className="text-2xl font-bold text-white mb-6">
            Quick Introduction
          </h3>

          <div className="space-y-5">

            <div>
              <p className="text-gray-500 text-sm">Name</p>
              <p className="text-white font-medium">Nelson</p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Role</p>
              <p className="text-white font-medium">
                Full Stack Web Developer
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Specialization</p>
              <p className="text-white font-medium">
                Modern Web Applications
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Learning Focus</p>
              <p className="text-white font-medium">
                Next.js & Full Stack Development
              </p>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
