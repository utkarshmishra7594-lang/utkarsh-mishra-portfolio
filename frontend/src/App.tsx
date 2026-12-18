import { useRef, useState } from "react";
import { ArrowUpRight,ArrowDownToLine,Code2, Layers, Terminal } from "lucide-react";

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
