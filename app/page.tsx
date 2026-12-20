import About from "@/components/About";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/Navbar";
import Projects from "@/components/Projects";
import Skills from "@/components/Skills";

const skills = ["Next.js", "React", "TypeScript", "Node.js", "MongoDB", "Tailwind CSS"];

export default function Home() {
  return (
    <main className="min-h-screen bg-[#070b14] text-white">
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
     <Hero name="Nelson" role="Full Stack Web Developer" description="I'm a Full Stack Web Developer specializing in Next.js, React and modern web technologies. I build responsive, scalable and user-friendly digital experiences." />/
{/* Projects Section */}
<Projects/>

{/* Skills Section */}
<Skills />
{/* About Section */}
<About />
{/* Contact Section */}
<Contact />
{/* Footer */}
<Footer />

    </main>
  );
}
