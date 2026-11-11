
import { ArrowUpRight,ArrowDownToLine,Code2, Layers, Terminal } from "lucide-react";

function App() {
  return (
    <main
      id="home"
      className="min-h-screen overflow-x-clip bg-[#080D1A] text-slate-100"
    >

      
      {/* Navigation */}
      <nav className="sticky top-0 z-50 border-b border-white/10 bg-slate-950/90 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl flex-col gap-5 px-6 py-5 md:flex-row md:items-center md:justify-between">
          {/* Branding */}
          <a href="#home" className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 font-bold">
              UM
            </div>
            <span className="text-lg font-semibold tracking-wide text-white">
              Utkarsh Mishra
            </span>
          </a>

          {/* Navigation Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-slate-400">
            <a href="#home" className="transition hover:text-blue-400">Home</a>
            <a href="#about" className="transition hover:text-blue-400">About</a>
            <a href="#skills" className="transition hover:text-blue-400">Skills</a>
            <a href="#projects" className="transition hover:text-blue-400">Projects</a>
            <a href="#education" className="transition hover:text-blue-400">Education</a>
            <a href="#contact" className="transition hover:text-blue-400">Contact</a>
          </div>
        </div>
      </nav>


      {/* Hero */}
      <section className="relative mx-auto flex min-h-[75vh] max-w-7xl items-center px-6 py-20">
        <div className="pointer-events-none absolute right-10 top-10 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="relative grid w-full items-center gap-16 md:grid-cols-2">
          <div>
            <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
              <span className="h-2 w-2 rounded-full bg-blue-400" />
              B.Tech CSE Student · Class of 2029
            </div>

            <p className="mb-4 text-lg font-medium text-slate-400">
              Hello, I'm Utkarsh Mishra.
            </p>

            <h1 className="max-w-2xl text-5xl font-bold leading-tight tracking-tight sm:text-6xl lg:text-7xl">
              Building my path in{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                software development.
              </span>
            </h1>

            <p className="mt-7 max-w-xl text-lg leading-8 text-slate-400">
              A Computer Science student focused on strengthening my
              programming fundamentals, solving problems, and building
              useful applications.
            </p>

            <div className="mt-10 flex flex-wrap gap-4">
              <a
                href="#projects"
                className="rounded-xl bg-blue-600 px-6 py-3.5 font-medium transition hover:bg-blue-500"
              >
                Explore my work
                <ArrowUpRight className="ml-2 inline" size={18} />
              </a>

              <a
                href="#about"
                className="rounded-xl border border-slate-700 px-6 py-3.5 font-medium transition hover:border-slate-500"
              >
                About me
              </a>

              <a
                href="/Resume_Utkarsh_Mishra.pdf"
                download="Utkarsh_Mishra_Resume.pdf"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700 px-6 py-3.5 font-medium text-slate-200 transition hover:border-blue-500 hover:text-blue-300"
              >
                Download Resume
                <ArrowDownToLine size={18} />
              </a>

            </div>
          </div>

          {/* Developer visual */}
          <div className="relative mx-auto w-full max-w-md">
            <div className="rounded-2xl border border-slate-700/80 bg-[#10182B] p-6 shadow-2xl shadow-blue-950/40">
              <div className="mb-6 flex items-center gap-2 border-b border-slate-700 pb-4">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-3 text-xs text-slate-500">
                  developer.js
                </span>
              </div>

              <div className="space-y-5 font-mono text-sm">
                <p className="text-slate-500">// A little about me</p>
                <p>
                  <span className="text-purple-400">const</span>{" "}
                  <span className="text-cyan-300">developer</span> = {"{"}
                </p>
                <div className="space-y-3 pl-5">
                  <p>
                    <span className="text-blue-300">name</span>:{" "}
                    <span className="text-green-300">"Utkarsh Mishra"</span>,
                  </p>
                  <p>
                    <span className="text-blue-300">degree</span>:{" "}
                    <span className="text-green-300">"B.Tech CSE"</span>,
                  </p>
                  <p>
                    <span className="text-blue-300">focus</span>:{" "}
                    <span className="text-green-300">"Software Development"</span>,
                  </p>
                  <p>
                    <span className="text-blue-300">mindset</span>:{" "}
                    <span className="text-green-300">"Always Learning"</span>
                  </p>
                </div>
                <p>{"}"}</p>
              </div>

              <div className="mt-8 grid grid-cols-3 gap-3 border-t border-slate-700 pt-6">
                <div className="rounded-xl bg-slate-800/70 p-3 text-center">
                  <Code2 className="mx-auto mb-2 text-blue-400" size={21} />
                  <span className="text-xs text-slate-400">Code</span>
                </div>
                <div className="rounded-xl bg-slate-800/70 p-3 text-center">
                  <Terminal className="mx-auto mb-2 text-cyan-400" size={21} />
                  <span className="text-xs text-slate-400">Learn</span>
                </div>
                <div className="rounded-xl bg-slate-800/70 p-3 text-center">
                  <Layers className="mx-auto mb-2 text-purple-400" size={21} />
                  <span className="text-xs text-slate-400">Build</span>
                </div>
              </div>
            </div>

            <div className="absolute -bottom-5 -right-4 -z-10 h-full w-full rounded-2xl border border-blue-500/20" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        className="border-t border-slate-800 bg-[#0B1220] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Get to know me
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            About Me
          </h2>

          <div className="mt-12 grid gap-12 md:grid-cols-2">
            <div>
              <h3 className="text-2xl font-semibold text-slate-200">
                Learning today. Building for tomorrow.
              </h3>

              <p className="mt-6 leading-8 text-slate-400">
                I'm a B.Tech Computer Science student at Sitare University,
                currently in my second year. I'm interested in software
                development and continuously working to strengthen my
                technical foundations.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                My learning journey includes Java programming, data
                structures and algorithms, databases, and web development.
                I believe in understanding concepts deeply and applying
                them through consistent practice and projects.
              </p>

              <p className="mt-5 leading-8 text-slate-400">
                My goal is to grow into a capable software developer by
                learning, building, solving problems, and improving every day.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-slate-800 bg-[#10182B] p-6">
                <h3 className="text-lg font-semibold text-blue-400">
                  Education
                </h3>
                <p className="mt-4 font-medium text-white">
                  B.Tech in Computer Science
                </p>
                <p className="mt-2 text-sm text-slate-400">
                  Sitare University
                </p>
                <p className="mt-1 text-sm text-slate-500">
                  2025 – 2029
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-[#10182B] p-6">
                <h3 className="text-lg font-semibold text-blue-400">
                  Primary Language
                </h3>
                <p className="mt-4 font-medium text-white">Java</p>
                <p className="mt-2 text-sm text-slate-400">
                  Programming and problem-solving
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-[#10182B] p-6 sm:col-span-2">
                <h3 className="text-lg font-semibold text-blue-400">
                  Current Focus
                </h3>
                <p className="mt-4 text-slate-300">
                  Data Structures & Algorithms · Web Development ·
                  Database Management · Software Engineering
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>


      {/* Skills Section */}
      <section
        id="skills"
        className="border-t border-slate-800 px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            What I work with
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Technical Skills
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-slate-400">
            Technologies and concepts I have been learning,
            practising, and applying through coursework and
            hands-on practice.
          </p>

          <div className="mt-12 grid gap-6 md:grid-cols-2">

            {/* Programming */}
            <div className="rounded-2xl border border-slate-800 bg-[#10182B] p-7">
              <h3 className="text-xl font-semibold text-white">
                Programming & Problem Solving
              </h3>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-lg bg-blue-500/10 px-4 py-2 text-blue-300">
                  Java
                </span>
                <span className="rounded-lg bg-blue-500/10 px-4 py-2 text-blue-300">
                  Data Structures & Algorithms
                </span>
                <span className="rounded-lg bg-blue-500/10 px-4 py-2 text-blue-300">
                  Object-Oriented Programming
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Building programming fundamentals and problem-solving
                skills through regular practice.
              </p>
            </div>

            {/* Web Development */}
            <div className="rounded-2xl border border-slate-800 bg-[#10182B] p-7">
              <h3 className="text-xl font-semibold text-white">
                Web Development
              </h3>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-lg bg-cyan-500/10 px-4 py-2 text-cyan-300">
                  HTML
                </span>
                <span className="rounded-lg bg-cyan-500/10 px-4 py-2 text-cyan-300">
                  CSS
                </span>
                <span className="rounded-lg bg-cyan-500/10 px-4 py-2 text-cyan-300">
                  JavaScript
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Learning frontend development and building interactive
                web experiences.
              </p>
            </div>

            {/* Database */}
            <div className="rounded-2xl border border-slate-800 bg-[#10182B] p-7">
              <h3 className="text-xl font-semibold text-white">
                Database
              </h3>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-lg bg-purple-500/10 px-4 py-2 text-purple-300">
                  SQL
                </span>
                <span className="rounded-lg bg-purple-500/10 px-4 py-2 text-purple-300">
                  DBMS
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Understanding relational databases, queries, and
                database management concepts.
              </p>
            </div>

            {/* Tools */}
            <div className="rounded-2xl border border-slate-800 bg-[#10182B] p-7">
              <h3 className="text-xl font-semibold text-white">
                Developer Tools
              </h3>

              <div className="mt-6 flex flex-wrap gap-3">
                <span className="rounded-lg bg-green-500/10 px-4 py-2 text-green-300">
                  Git
                </span>
                <span className="rounded-lg bg-green-500/10 px-4 py-2 text-green-300">
                  GitHub
                </span>
                <span className="rounded-lg bg-green-500/10 px-4 py-2 text-green-300">
                  VS Code
                </span>
              </div>

              <p className="mt-5 text-sm text-slate-400">
                Practising coding workflows, using development tools,
                and learning version control.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section
        id="projects"
        className="border-t border-slate-800 bg-[#0B1220] px-6 py-24"
      >
        <div className="mx-auto max-w-7xl">

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Projects & Ideas
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Featured Projects
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-slate-400">
            A selection of projects and ideas that reflect my learning,
            problem-solving approach, and interest in software development.
          </p>

          <div className="mt-12 grid gap-7 md:grid-cols-2">

            {/* AI Twin */}
            <article className="group rounded-2xl border border-slate-800 bg-[#10182B] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50">

              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-500/10 text-xl text-blue-400">
                  AI
                </div>

                <span className="rounded-full border border-yellow-500/30 bg-yellow-500/10 px-3 py-1 text-xs text-yellow-300">
                  Early Setup
                  
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-semibold text-white">
                AI Twin
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                A planned personal and professional knowledge system
                intended to organize information, retain useful context,
                and provide knowledge-based answers. Initial project
                setup and README preparation have been completed.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                <span className="rounded-md bg-slate-800 px-3 py-1.5 text-xs text-slate-300">
                  Artificial Intelligence
                </span>
                <span className="rounded-md bg-slate-800 px-3 py-1.5 text-xs text-slate-300">
                  Knowledge Management
                </span>
              </div>

              <div className="mt-7 border-t border-slate-800 pt-5">
                <p className="text-sm text-slate-500">
                  Personal project · Planning and initial setup
                </p>
              </div>
            </article>

            {/* Kisan Setu */}
            <article className="group rounded-2xl border border-slate-800 bg-[#10182B] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/50">

              <div className="flex items-center justify-between">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-500/10 text-xl text-green-400">
                  KS
                </div>

                <span className="rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs text-blue-300">
                  SIH 2026 Concept
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-semibold text-white">
                Kisan Setu
              </h3>

              <p className="mt-4 leading-7 text-slate-400">
                An innovation concept for improving farmers' access to
                mandi services through feature-phone booking, queue
                updates, and AI-assisted quality pre-screening with
                human oversight.Proposed as a solution concept for SIH 2026.
              </p>

              <div className="mt-7 flex flex-wrap gap-2">
                <span className="rounded-md bg-slate-800 px-3 py-1.5 text-xs text-slate-300">
                  AI-Assisted Workflow
                </span>
                <span className="rounded-md bg-slate-800 px-3 py-1.5 text-xs text-slate-300">
                  Digital Agriculture
                </span>
                <span className="rounded-md bg-slate-800 px-3 py-1.5 text-xs text-slate-300">
                  IVR Concept
                </span>
              </div>

              <div className="mt-7 border-t border-slate-800 pt-5">
                <p className="text-sm text-slate-500">
                  Innovation concept · Solution design and presentation
                </p>
              </div>
            </article>

          </div>
        </div>
      </section>


      {/* Education Section */}
      <section id="education" className="px-6 py-24">
        <div className="mx-auto max-w-6xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            My Background
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Education
          </h2>

          <div className="mt-10 rounded-2xl border border-white/10 bg-slate-900/60 p-8">
            <div className="flex flex-col justify-between gap-4 md:flex-row md:items-start">
              <div>
                <h3 className="text-xl font-semibold text-white">
                  Bachelor of Technology in Computer Science
                </h3>

                <p className="mt-2 text-blue-400">
                  Sitare University
                </p>

                <p className="mt-4 leading-7 text-slate-400">
                  Pursuing my undergraduate degree with a focus on
                  programming fundamentals, data structures and
                  algorithms, databases, and software development.
                </p>
              </div>

              <span className="w-fit whitespace-nowrap rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-sm text-blue-300">
                2025 – 2029
              </span>
            </div>
          </div>
        </div>
      </section>


      {/* Contact Section */}
      <section
        id="contact"
        className="border-t border-slate-800 bg-[#0B1220] px-6 py-24"
      >
        <div className="mx-auto max-w-4xl text-center">

          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Get In Touch
          </p>

          <h2 className="text-3xl font-bold text-white md:text-4xl">
            Let's Connect
          </h2>

          <p className="mx-auto mt-5 max-w-2xl leading-8 text-slate-400">
            I'm open to connecting with fellow developers,
            learning from new perspectives, and exploring
            software development internship opportunities.
          </p>

          {/* Contact Button */}
          <div className="mt-8">
            <a
              href="mailto:utkarshmishra7594@gmail.com"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-medium text-white transition hover:bg-blue-500"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="5" width="18" height="14" rx="2" />
                <path d="m3 7 9 6 9-6" />
              </svg>
              Contact Me
              <ArrowUpRight size={18} />
            </a>
          </div>

          {/* Email Address */}
          <a
            href="mailto:utkarshmishra7594@gmail.com"
            className="mt-5 inline-block text-sm text-slate-400 transition hover:text-blue-400"
          >
            utkarshmishra7594@gmail.com
          </a>

          {/* Social Profile Buttons */}
          <div className="mt-7 flex flex-wrap items-center justify-center gap-4">

            {/* GitHub */}
            <a
              href="https://github.com/utkarshmishra7594-lang"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-blue-500 hover:text-blue-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.67-3.76-1.32-3.76-1.32-.5-1.28-1.23-1.62-1.23-1.62-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.59 1.2 3.22.92.1-.72.39-1.2.7-1.48-2.48-.28-5.09-1.24-5.09-5.53 0-1.22.44-2.22 1.15-3-.12-.28-.5-1.42.11-2.96 0 0 .94-.3 3.05 1.15a10.6 10.6 0 0 1 5.55 0c2.11-1.45 3.05-1.15 3.05-1.15.61 1.54.23 2.68.11 2.96.72.78 1.15 1.78 1.15 3 0 4.3-2.61 5.25-5.1 5.52.4.35.75 1.03.75 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
              </svg>
              GitHub Profile
              <ArrowUpRight size={18} />
            </a>

            {/* LinkedIn */}
            <a
              href="https://www.linkedin.com/in/utkarsh-mishra-b16352367/"
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-slate-700 px-6 py-3 text-sm font-medium text-slate-200 transition hover:border-blue-500 hover:text-blue-300"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                width="19"
                height="19"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M20.45 2H3.55A1.55 1.55 0 0 0 2 3.55v16.9A1.55 1.55 0 0 0 3.55 22h16.9A1.55 1.55 0 0 0 22 20.45V3.55A1.55 1.55 0 0 0 20.45 2ZM8 19H5V9h3ZM6.5 7.7A1.75 1.75 0 1 1 6.5 4.2a1.75 1.75 0 0 1 0 3.5ZM19 19h-3v-4.87c0-1.16-.02-2.65-1.62-2.65-1.62 0-1.87 1.26-1.87 2.56V19h-3V9h2.88v1.37h.04a3.16 3.16 0 0 1 2.84-1.56c3.04 0 3.6 2 3.6 4.6Z" />
              </svg>
              LinkedIn Profile
              <ArrowUpRight size={18} />
            </a>

          </div>
        </div>
      </section>



      
      {/* Footer */}
      <footer className="border-t border-slate-800 bg-[#080D1A] px-6 py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-3 text-center">
          <p className="text-sm text-slate-400">
            © 2026 Utkarsh Mishra. All rights reserved.
          </p>

          <p className="text-sm text-slate-500">
            Designed and built by Utkarsh Mishra
          </p>
        </div>
      </footer>
    </main>
  );
}

export default App;
