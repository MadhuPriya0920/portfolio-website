import { useEffect, useState } from "react";

function App() {

  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch("https://portfolio-backend-akjk.onrender.com/api/projects/")
      .then((response) => response.json())
      .then((data) => setProjects(data))
      .catch((error) => console.error(error));
  }, []);

  return (
    <div className="bg-black text-white min-h-screen font-sans">

      {/* Navbar */}
      <nav className="flex justify-between items-center px-6 md:px-10 py-5 bg-[#0b1324] sticky top-0 z-50 shadow-lg">

        <h1 className="text-2xl md:text-3xl font-bold text-cyan-400">
          Madhu Priya K B
        </h1>

        <ul className="flex gap-5 md:gap-8 text-sm md:text-base">

          <a href="#about">
            <li className="hover:text-cyan-400 transition cursor-pointer">
              About
            </li>
          </a>

          <a href="#skills">
            <li className="hover:text-cyan-400 transition cursor-pointer">
              Skills
            </li>
          </a>

          <a href="#projects">
            <li className="hover:text-cyan-400 transition cursor-pointer">
              Projects
            </li>
          </a>

          <a href="#contact">
            <li className="hover:text-cyan-400 transition cursor-pointer">
              Contact
            </li>
          </a>

        </ul>

      </nav>

      {/* Hero Section */}
      <section className="flex flex-col justify-center items-center text-center px-6 py-24">

        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6 leading-tight">

          Hello, I'm{" "}
          <span className="text-cyan-400">
            Madhu Priya K B
          </span>

        </h1>

        <p className="text-lg md:text-xl text-gray-300 max-w-4xl leading-8">

          Student at Vellore Institute of Technology (VIT), Vellore |
          Full Stack Developer | AI & ML Enthusiast

        </p>

        <div className="flex gap-5 mt-10 flex-wrap justify-center">

          <a
            href="#projects"
            className="bg-cyan-400 text-black px-7 py-3 rounded-xl font-semibold hover:scale-105 hover:bg-cyan-300 transition duration-300"
          >
            View Projects
          </a>

          <a
            href="/Madhu_Priya_K_B.pdf"
            download
            className="border border-cyan-400 text-cyan-400 px-7 py-3 rounded-xl font-semibold hover:bg-cyan-400 hover:text-black transition duration-300"
          >
            Download Resume
          </a>

        </div>

      </section>

      {/* About Section */}
      <section
        id="about"
        className="px-6 md:px-20 py-20"
      >

        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-8">
          About Me
        </h2>

        <p className="text-gray-300 text-base md:text-lg leading-8 max-w-5xl">

          Sophomore pursuing an Integrated M.Tech in Software Engineering,
          passionate about Artificial Intelligence, Machine Learning and
          Full-Stack Development.

          Passionate about building innovative, scalable and real-world
          tech solutions that create meaningful impact.

          Currently sharpening skills through hands-on projects,
          continuous learning and exploring how technology can solve
          complex real-world challenges.

        </p>

      </section>

      {/* Skills Section */}
      <section
        id="skills"
        className="px-6 md:px-20 py-20"
      >

        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-10">
          Skills
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">

          {/* Skill Cards */}

          <div className="bg-[#17243b] p-5 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">
              React.js
            </h3>

            <p className="text-gray-400">
              Intermediate
            </p>
          </div>

          <div className="bg-[#17243b] p-5 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">
              Python
            </h3>

            <p className="text-gray-400">
              Intermediate
            </p>
          </div>

          <div className="bg-[#17243b] p-5 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">
              HTML/CSS
            </h3>

            <p className="text-gray-400">
              Intermediate
            </p>
          </div>

          <div className="bg-[#17243b] p-5 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">
              SQL
            </h3>

            <p className="text-gray-400">
              Intermediate
            </p>
          </div>

          <div className="bg-[#17243b] p-5 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">
              Git/GitHub
            </h3>

            <p className="text-gray-400">
              Intermediate
            </p>
          </div>

          <div className="bg-[#17243b] p-5 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">
              Django
            </h3>

            <p className="text-gray-400">
              Beginner
            </p>
          </div>

          <div className="bg-[#17243b] p-5 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">
              PostgreSQL
            </h3>

            <p className="text-gray-400">
              Beginner
            </p>
          </div>

          <div className="bg-[#17243b] p-5 rounded-2xl hover:scale-105 transition duration-300 shadow-lg">
            <h3 className="text-xl font-semibold mb-2">
              Machine Learning
            </h3>

            <p className="text-gray-400">
              Beginner
            </p>
          </div>

        </div>

      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="px-6 md:px-20 py-20"
      >

        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-10">
          Projects
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">

          {projects.map((project) => (

            <div
              key={project.id}
              className="bg-[#17243b] p-6 rounded-2xl hover:scale-105 transition duration-300 shadow-lg"
            >

              <h3 className="text-xl font-bold mb-4">
                {project.title}
              </h3>

              <p className="text-gray-300 leading-7 mb-5 text-sm md:text-base">
                {project.description}
              </p>

              <p className="text-cyan-400 mb-5 text-sm">
                {project.tech_stack}
              </p>

              <div className="flex gap-6">

                <a
                  href={project.github_link}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-cyan-400 transition"
                >
                  GitHub
                </a>

                {
                  project.live_demo && (
                    <a
                      href={project.live_demo}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-cyan-400 transition"
                    >
                      Live Demo
                    </a>
                  )
                }

              </div>

            </div>

          ))}

        </div>

      </section>

      {/* Contact Section */}
      <section
        id="contact"
        className="px-6 md:px-20 py-20"
      >

        <h2 className="text-3xl md:text-4xl font-bold text-cyan-400 mb-8">
          Contact
        </h2>

        <div className="space-y-5 text-base md:text-lg text-gray-300">

          <p>
            📧 madhupriyakb2006@gmail.com
          </p>

          <p>
            📧 madhupriya.k2024@vitstudent.ac.in
          </p>

          <p>
            🔗{" "}
            <a
              href="https://www.linkedin.com/in/madhu-priya-kb"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              linkedin.com/in/madhu-priya-kb
            </a>
          </p>

          <p>
            💻{" "}
            <a
              href="https://github.com/MadhuPriya0920"
              target="_blank"
              rel="noreferrer"
              className="hover:text-cyan-400 transition"
            >
              github.com/MadhuPriya0920
            </a>
          </p>

        </div>

      </section>

      {/* Footer */}
      <footer className="text-center py-8 border-t border-gray-800 text-gray-500 text-sm">

        © 2026 Madhu Priya K B. All rights reserved.

      </footer>

    </div>
  );
}

export default App;