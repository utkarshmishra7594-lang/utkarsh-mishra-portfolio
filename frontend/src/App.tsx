import { useRef, useState } from "react";
import {
  ArrowDownToLine,
  ArrowUpRight,
  Code2,
  Database,
  Layers,
  Server,
  Terminal,
} from "lucide-react";

function App() {
    const isSubmittingRef = useRef(false);
    const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState("");
  const [statusType, setStatusType] = useState<"success" | "error" | "">("");
  const [errors, setErrors] = useState<Record<string, string>>({});

    const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    setErrors((prev) => ({
      ...prev,
      [name]: "",
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmittingRef.current) return;

    isSubmittingRef.current = true;


    setIsSubmitting(true);
    setStatusMessage("");
    setStatusType("");
    setErrors({});

    try {
      const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:8080";

      const response = await fetch(`${API_BASE_URL}/api/contact`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setErrors(data.errors ?? {});
        setStatusMessage("Please correct the highlighted fields.");
        setStatusType("error");
        return;
      }

      setStatusMessage(data.message || "Message sent successfully!");
      setStatusType("success");

      setFormData({
        name: "",
        email: "",
        subject: "",
        message: "",
      });
    } catch {
      setStatusMessage("Unable to connect to the server. Please try again.");
      setStatusType("error");
    } finally {
      isSubmittingRef.current = false;
      setIsSubmitting(false);
    }
  };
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
      <section className="relative mx-auto flex min-h-[75vh] max-w-7xl items-center px-6 py-14 sm:py-16 md:py-20">
        <div className="pointer-events-none absolute right-10 top-10 h-72 w-72 rounded-full bg-blue-600/20 blur-[120px]" />

        <div className="relative grid w-full items-center gap-12 md:grid-cols-2 md:gap-16">
          <div>
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-4 py-2 text-xs text-blue-300 sm:mb-8 sm:text-sm">
              <span className="h-2 w-2 shrink-0 rounded-full bg-blue-400" />
              B.Tech CSE · Sitare University · Class of 2029
            </div>

            <p className="mb-3 text-base font-medium text-slate-400 sm:mb-4 sm:text-lg">
              Hello, I&apos;m Utkarsh Mishra.
            </p>

            <h1 className="max-w-2xl text-3xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
              Building{" "}
              <span className="bg-gradient-to-r from-blue-400 to-cyan-300 bg-clip-text text-transparent">
                Java Backends &amp; Full-Stack
              </span>{" "}
              Web Applications.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-slate-400 sm:mt-7 sm:text-lg sm:leading-8">
              I&apos;m a B.Tech CSE student at Sitare University (Class of 2029)
              focusing on Java Backend and Full-Stack Development. I&apos;m
              developing practical skills in Java, Spring Boot, REST APIs, SQL,
              React, and TypeScript, and have solved 300+ DSA problems on
              GeeksforGeeks.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-4">
              <a
                href="#projects"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 px-6 py-3.5 font-medium text-white transition hover:bg-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D1A] sm:w-auto"
              >
                Explore My Work
                <ArrowUpRight size={18} />
              </a>

              <a
                href="/Resume_Utkarsh_Mishra.pdf"
                download="Utkarsh_Mishra_Resume.pdf"
                className="inline-flex w-full items-center justify-center gap-2 rounded-xl border border-slate-700 px-6 py-3.5 font-medium text-slate-200 transition hover:border-blue-500 hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-[#080D1A] sm:w-auto"
              >
                Download Resume
                <ArrowDownToLine size={18} />
              </a>
            </div>

            {/* Coding & Social Profile Links */}
            <div className="mt-7 flex flex-wrap items-center gap-2.5 sm:mt-8">
              <a
                href="https://github.com/utkarshmishra7594-lang"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#10182B] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-sm"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 text-slate-400"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2Z" />
                </svg>
                GitHub
              </a>

              <a
                href="https://linkedin.com/in/utkarsh-mishra-b16352367"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#10182B] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-sm"
              >
                <svg
                  aria-hidden="true"
                  className="h-4 w-4 text-blue-400"
                  viewBox="0 0 24 24"
                  fill="currentColor"
                >
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z" />
                </svg>
                LinkedIn
              </a>

              <a
                href="https://leetcode.com/u/2tAN1z1zAi/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#10182B] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-sm"
              >
                <Code2 className="text-cyan-400" size={16} aria-hidden="true" />
                LeetCode
              </a>

              <a
                href="https://www.geeksforgeeks.org/profile/utkarshmindvx"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-[#10182B] px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500/50 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 sm:text-sm"
              >
                <Terminal className="text-emerald-400" size={16} aria-hidden="true" />
                GeeksforGeeks
              </a>
            </div>
          </div>

          {/* Developer visual */}
          <div className="relative isolate mx-auto w-full max-w-md">
            <div className="relative z-10 rounded-2xl border border-slate-700/80 bg-[#10182B] p-5 shadow-2xl shadow-blue-950/40 sm:p-6">
              <div className="mb-6 flex items-center gap-2 border-b border-slate-700 pb-4">
                <span className="h-3 w-3 rounded-full bg-red-400" />
                <span className="h-3 w-3 rounded-full bg-yellow-400" />
                <span className="h-3 w-3 rounded-full bg-green-400" />
                <span className="ml-3 text-xs text-slate-400">
                  Developer.java
                </span>
              </div>

              <div className="space-y-4 overflow-x-auto font-mono text-xs sm:space-y-5 sm:text-sm">
                <p className="text-slate-400">// Java Backend &amp; Full-Stack</p>
                <p>
                  <span className="text-purple-400">var</span>{" "}
                  <span className="text-cyan-300">developer</span> ={" "}
                  <span className="text-blue-300">Map</span>.of(
                </p>
                <div className="space-y-2.5 pl-4 sm:space-y-3 sm:pl-5">
                  <p>
                    <span className="text-blue-300">&quot;name&quot;</span>,{" "}
                    <span className="text-green-300">&quot;Utkarsh Mishra&quot;</span>,
                  </p>
                  <p>
                    <span className="text-blue-300">&quot;backend&quot;</span>,{" "}
                    <span className="text-green-300">&quot;Java · Spring Boot&quot;</span>,
                  </p>
                  <p>
                    <span className="text-blue-300">&quot;frontend&quot;</span>,{" "}
                    <span className="text-green-300">&quot;React · TypeScript&quot;</span>,
                  </p>
                  <p>
                    <span className="text-blue-300">&quot;database&quot;</span>,{" "}
                    <span className="text-green-300">&quot;SQL · PostgreSQL&quot;</span>
                  </p>
                </div>
                <p>);</p>
              </div>

              <div className="mt-7 grid grid-cols-3 gap-2.5 border-t border-slate-700 pt-5 sm:mt-8 sm:gap-3 sm:pt-6">
                <div className="rounded-xl bg-slate-800/70 p-3 text-center">
                  <Server className="mx-auto mb-2 text-blue-400" size={20} />
                  <span className="text-xs text-slate-300">Backend</span>
                </div>
                <div className="rounded-xl bg-slate-800/70 p-3 text-center">
                  <Database className="mx-auto mb-2 text-cyan-400" size={20} />
                  <span className="text-xs text-slate-300">SQL</span>
                </div>
                <div className="rounded-xl bg-slate-800/70 p-3 text-center">
                  <Layers className="mx-auto mb-2 text-purple-400" size={20} />
                  <span className="text-xs text-slate-300">Full-Stack</span>
                </div>
              </div>
            </div>

            <div className="pointer-events-none absolute -bottom-3 -right-2 -z-10 h-full w-full rounded-2xl border border-blue-500/20 sm:-bottom-5 sm:-right-4" />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section
        id="about"
        aria-labelledby="about-heading"
        className="border-t border-slate-800 bg-[#0B1220] px-6 py-16 sm:py-24"
      >
        <div className="mx-auto max-w-7xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Get to know me
          </p>

          <h2
            id="about-heading"
            className="text-3xl font-bold text-white sm:text-5xl"
          >
            About Me
          </h2>

          <div className="mt-10 grid gap-10 sm:mt-12 md:grid-cols-2 md:gap-12">
            <div>
              <h3 className="text-xl font-semibold leading-snug text-slate-200 sm:text-2xl">
                Currently learning, building, and strengthening my development
                skills.
              </h3>

              <p className="mt-5 text-base leading-7 text-slate-400 sm:mt-6 sm:leading-8">
                I focus on understanding how backend services, databases, and
                frontend interfaces work together. I believe in learning concepts
                step by step and applying them through practical projects.
              </p>

              <p className="mt-4 text-base leading-7 text-slate-400 sm:mt-5 sm:leading-8">
                I am currently learning and strengthening my skills in Java,
                Spring Boot, REST APIs, SQL, React, and TypeScript. In my
                projects, I have applied concepts such as application logic,
                database integration, input validation, error handling, and
                responsive user interface development.
              </p>

              <p className="mt-4 text-base leading-7 text-slate-400 sm:mt-5 sm:leading-8">
                Alongside development, I regularly practice Data Structures and
                Algorithms and have solved 200+ problems on LeetCode and 300+
                problems on GeeksforGeeks. I aim to continuously improve my
                problem-solving and programming skills.
              </p>
            </div>

            <div className="grid content-start gap-5 sm:grid-cols-2 md:grid-cols-1">
              <div className="rounded-2xl border border-slate-800 bg-[#10182B] p-6">
                <h3 className="text-lg font-semibold text-blue-400">
                  Backend Development
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  Java · Spring Boot · REST APIs
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-[#10182B] p-6">
                <h3 className="text-lg font-semibold text-blue-400">
                  Frontend Development
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  React · TypeScript · HTML · CSS
                </p>
              </div>

              <div className="rounded-2xl border border-slate-800 bg-[#10182B] p-6 sm:col-span-2 md:col-span-1">
                <h3 className="text-lg font-semibold text-blue-400">
                  Database &amp; Engineering
                </h3>
                <p className="mt-3 text-sm leading-6 text-slate-300">
                  PostgreSQL · MySQL · SQL · Validation · Testing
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
            Projects
          </p>

          <h2 className="text-4xl font-bold text-white sm:text-5xl">
            Featured Projects
          </h2>

          <p className="mt-5 max-w-2xl leading-8 text-slate-400">
            Completed full-stack and backend-driven web applications built with
            Java, Spring Boot, React, Python, and relational databases.
          </p>

          <div className="mt-12 grid gap-7 md:grid-cols-2">
            {/* Full-Stack Portfolio & Contact API */}
            <article className="group flex h-full flex-col rounded-2xl border border-slate-800 bg-[#10182B] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#131D33] hover:shadow-[0_20px_50px_-15px_rgba(37,99,235,0.2)]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-blue-500/10 font-mono text-sm font-bold tracking-wider text-blue-400">
                  FP
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Completed · Live
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-white">
                Full-Stack Portfolio & Contact API
              </h3>

              <p className="mt-1.5 text-sm font-medium text-blue-400/90">
                Full-Stack Web Application & REST API
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
                A full-stack personal portfolio with a React and TypeScript
                frontend connected to a Java Spring Boot REST API and PostgreSQL
                database. Implements validated contact form submissions (POST
                /api/contact), centralized exception handling
                (@RestControllerAdvice), a health check endpoint (GET
                /api/health), and JUnit/MockMvc unit tests, packaged with Docker
                and deployed on Render.
              </p>

              <div className="mt-auto pt-7">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    React
                  </span>
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    TypeScript
                  </span>
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    Java
                  </span>
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    Spring Boot
                  </span>
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    PostgreSQL
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/90 pt-5 text-sm">
                  <span className="text-slate-400">Deployed on Render</span>

                  <a
                    href="https://utkarsh-mishra-dev-portfolio-8472.onrender.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md font-medium text-blue-400 transition hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    Live Demo
                    <ArrowUpRight
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      size={16}
                    />
                  </a>
                </div>
              </div>
            </article>

            {/* Weather Dashboard */}
            <article className="group flex h-full flex-col rounded-2xl border border-slate-800 bg-[#10182B] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#131D33] hover:shadow-[0_20px_50px_-15px_rgba(37,99,235,0.2)]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-cyan-500/10 font-mono text-sm font-bold tracking-wider text-cyan-400">
                  WD
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  Completed · Live
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-white">
                Weather Dashboard
              </h3>

              <p className="mt-1.5 text-sm font-medium text-blue-400/90">
                Weather Forecast & Analytics Web App
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
                A responsive weather dashboard built with Python, Flask, HTML,
                CSS, JavaScript, and Bootstrap using the OpenWeatherMap API.
                Displays current weather metrics with progress bars, 5-day and
                24-hour forecasts in 3-hour intervals, a Chart.js temperature
                trend chart, browser geolocation lookup, next-day rain alerts,
                °C/°F unit switching, dark/light mode, and localStorage
                persistence for home city, favorites, and search history.
              </p>

              <div className="mt-auto pt-7">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    Python
                  </span>
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    Flask
                  </span>
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    HTML
                  </span>
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    CSS
                  </span>
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    JavaScript
                  </span>
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    Bootstrap
                  </span>
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    OpenWeatherMap API
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/90 pt-5 text-sm">
                  <span className="text-slate-400">
                    Completed web application · REST API integration
                  </span>

                  <a
                    href="https://weather-dashboard-cpic.onrender.com/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md font-medium text-blue-400 transition hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    Live Demo
                    <ArrowUpRight
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      size={16}
                    />
                  </a>
                </div>
              </div>
            </article>

            {/* Cyber Cafe Management System */}
            <article className="group flex h-full flex-col rounded-2xl border border-slate-800 bg-[#10182B] p-7 transition duration-300 hover:-translate-y-1 hover:border-blue-500/40 hover:bg-[#131D33] hover:shadow-[0_20px_50px_-15px_rgba(37,99,235,0.2)]">
              <div className="flex items-center justify-between gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-indigo-500/10 font-mono text-sm font-bold tracking-wider text-indigo-300">
                  CC
                </div>

                <span className="inline-flex items-center gap-1.5 rounded-full border border-blue-500/30 bg-blue-500/10 px-3 py-1 text-xs font-medium text-blue-300">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-400" />
                  Completed · GitHub
                </span>
              </div>

              <h3 className="mt-6 text-2xl font-semibold tracking-tight text-white">
                Cyber Cafe Management System
              </h3>

              <p className="mt-1.5 text-sm font-medium text-blue-400/90">
                Relational DBMS & Billing Web App
              </p>

              <p className="mt-4 text-sm leading-7 text-slate-400 sm:text-base">
                A DBMS-focused web application built with Python, Flask, and
                MySQL using raw parameterized SQL (no ORM) across 7 normalized
                InnoDB tables, 3 SQL views, and 5 indexes. Implements Scrypt
                admin authentication, CSRF protection, pessimistic row locking
                (SELECT ... FOR UPDATE) for concurrent PC allocation, ACID
                checkout billing, 1:N partial payments (Cash/UPI) with
                overpayment rollback, and an automated Python verification
                script.
              </p>

              <div className="mt-auto pt-7">
                <div className="flex flex-wrap gap-2">
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    Python
                  </span>
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    Flask
                  </span>
                  <span className="rounded-md border border-slate-700/70 bg-slate-900/70 px-2.5 py-1 font-mono text-xs text-slate-300 transition group-hover:border-slate-600/80">
                    MySQL
                  </span>
                </div>

                <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/90 pt-5 text-sm">
                  <span className="text-slate-400">
                    Not deployed · Source available
                  </span>

                  <a
                    href="https://github.com/utkarshmishra7594-lang/CyberCafeManagement"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-md font-medium text-blue-400 transition hover:text-blue-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
                  >
                    View on GitHub
                    <ArrowUpRight
                      className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      size={16}
                    />
                  </a>
                </div>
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
      <section id="contact" className="py-24 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <p className="text-sm uppercase tracking-widest text-cyan-400 mb-3">
              Get In Touch
            </p>
            <h2 className="text-4xl font-bold mb-4">Let's Connect</h2>
            <p className="text-gray-400">
              Have an opportunity or want to discuss a project? Send me a message.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label htmlFor="name" className="block mb-2 text-sm">
                  Your Name
                </label>

                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  onInvalid={(e) => {
                    e.preventDefault();
                    setErrors((prev) => ({
                      ...prev,
                      name: "Please enter your name.",
                    }));
                  }}
                  maxLength={100}
                  required
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className="w-full rounded-lg bg-gray-900 border border-gray-700 p-3 text-white"
                  placeholder="Enter your name"
                />

                {errors.name && (
                  <p id="name-error" className="text-red-400 text-sm mt-1">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block mb-2 text-sm">
                  Your Email
                </label>


                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  onInvalid={() => {
                    setErrors((prev) => ({
                      ...prev,
                      email: "Please enter a valid email address.",
                    }));
                  }}
                  required
                  aria-invalid={!!errors.email}
                  aria-describedby={errors.email ? "email-error" : undefined}
                  className="w-full rounded-lg bg-gray-900 border border-gray-700 p-3 text-white"
                  placeholder="Enter your email"
                />

                {errors.email && (
                  <p id="email-error" className="text-red-400 text-sm mt-1">
                    {errors.email}
                  </p>
                )}
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="block mb-2 text-sm">
                Subject
              </label>

              <input
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                onInvalid={(e) => {
                e.preventDefault();
                setErrors((prev) => ({
                  ...prev,
                  subject: "Please enter a subject.",
                }));
              }}
                maxLength={150}
                required
                aria-invalid={!!errors.subject}
                aria-describedby={errors.subject ? "subject-error" : undefined}
                className="w-full rounded-lg bg-gray-900 border border-gray-700 p-3 text-white"
                placeholder="Enter subject"
              />

              {errors.subject && (
                <p id="subject-error" className="text-red-400 text-sm mt-1">
                  {errors.subject}
                </p>
              )}
            </div>

            <div>
              <label htmlFor="message" className="block mb-2 text-sm">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                onInvalid={(e) => {
                  e.preventDefault();
                  setErrors((prev) => ({
                    ...prev,
                    message: "Please enter your message.",
                  }));
                }}
                maxLength={2000}
                rows={6}
                required
                aria-invalid={!!errors.message}
                aria-describedby={errors.message ? "message-error" : undefined}
                className="w-full rounded-lg bg-gray-900 border border-gray-700 p-3 text-white resize-none"
                placeholder="Write your message..."
              />

              {errors.message && (
                <p id="message-error" className="text-red-400 text-sm mt-1">
                  {errors.message}
                </p>
              )}
            </div>

            {statusMessage && (
              <p
                role="status"
                className={statusType === "success" ? "text-green-400" : "text-red-400"}
              >
                {statusMessage}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full md:w-auto px-8 py-3 rounded-lg bg-cyan-500 text-black font-semibold hover:bg-cyan-400 transition disabled:opacity-50"
            >
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
          </form>

          <div className="text-center mt-10 text-gray-400">
            <p>Or contact me directly:</p>
            <a
              href="mailto:utkarshmishra7594@gmail.com"
              className="text-cyan-400 hover:underline mt-2 inline-block"
            >
              utkarshmishra7594@gmail.com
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
