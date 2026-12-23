import { useEffect, useState } from "react";

const FORMSPREE_ID = import.meta.env.VITE_FORMSPREE_ID || "mdajollo";
const EMAIL = "ganpatrai112@gmail.com";

const skills = [
  { name: "React", level: 90 },
  { name: "JavaScript", level: 90 },
  { name: "Tailwind CSS", level: 95 },
  { name: "Java", level: 85 },
  { name: "Spring Boot", level: 85 },
  { name: "Flutter", level: 80 },
  { name: "Dart", level: 80 },
  { name: "REST APIs", level: 85 },
];

const projects = [
  {
    id: 1,
    name: "Smart Energy Usage Analyzer",
    type: "Backend",
    description: "Java-based system that analyzes household energy consumption and provides smart recommendations to reduce electricity bills.",
    tech: ["Java", "OOP", "File I/O"],
    live: null,
    github: "https://github.com/Ganpatdarzi/SmartEnergyUsageAnalyzer",
    gradient: "from-amber-400 via-orange-500 to-red-500",
  },
  {
    id: 2,
    name: "Smart Home System",
    type: "Backend",
    description: "IoT-inspired Java simulation for controlling smart home devices with clean OOP architecture and multithreading.",
    tech: ["Java", "OOP", "Multithreading"],
    live: null,
    github: "https://github.com/Ganpatdarzi/SmartHomeSystem",
    gradient: "from-blue-500 via-cyan-500 to-teal-500",
  },
  {
    id: 3,
    name: "OOP Project Suite",
    type: "Backend",
    description: "Comprehensive demonstration of OOP principles applied to real-world problems with clean, maintainable code.",
    tech: ["Java", "OOP"],
    live: null,
    github: "https://github.com/Ganpatdarzi/OOP-Project",
    gradient: "from-violet-500 via-purple-500 to-fuchsia-500",
  },
  {
    id: 4,
    name: "Crust & Crumb Bakery",
    type: "Web App",
    description: "Elegant and responsive bakery website with smooth animations and modern design built from scratch.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    live: "https://gleeful-raindrop-b7370c.netlify.app",
    github: null,
    gradient: "from-orange-400 via-amber-400 to-yellow-400",
  },
  {
    id: 5,
    name: "BarCode Generator",
    type: "Web App",
    description: "Fast, clean web tool to generate scannable barcodes instantly from user input.",
    tech: ["HTML5", "CSS3", "JavaScript"],
    live: "https://fanciful-naiad-ba4992.netlify.app",
    github: "https://github.com/Ganpatdarzi/BarCode",
    gradient: "from-slate-600 via-gray-700 to-zinc-800",
  },
  {
    id: 6,
    name: "MedTrack — Medicine Entry System",
    type: "Web App",
    description: "Pharmacy management system for adding, tracking, and verifying medicine inventory with database support.",
    tech: ["HTML5", "CSS3", "JavaScript", "Database"],
    live: "https://gentle-pastelito-fa098a.netlify.app",
    github: null,
    gradient: "from-emerald-400 via-teal-500 to-cyan-500",
  },
  {
    id: 7,
    name: "ScanMate — Scanner & Generator",
    type: "Mobile App",
    description: "Cross-platform Flutter app to generate and read QR/Barcodes with clean mobile-first design.",
    tech: ["Flutter", "Dart"],
    live: "https://glittery-cat-89c3b5.netlify.app",
    github: "https://github.com/Ganpatdarzi/scann",
    gradient: "from-cyan-400 via-sky-500 to-blue-500",
  },
  {
    id: 8,
    name: "Flutter Mini Game",
    type: "Mobile App",
    description: "Engaging and responsive mobile game built with Flutter featuring smooth animations and game logic.",
    tech: ["Flutter", "Dart", "Game Logic"],
    live: "https://fabulous-duckanoo-a8cffb.netlify.app",
    github: "https://github.com/Ganpatdarzi/game1",
    gradient: "from-purple-500 via-pink-500 to-rose-500",
  },
  {
    id: 9,
    name: "Event Bridge",
    type: "Web App",
    description: "Multi-vendor event marketplace where university societies publish one service request, compare structured quotations from verified vendors side by side, and record decisions with an audit trail.",
    tech: ["React", "Express", "PostgreSQL", "Tailwind CSS"],
    live: "https://event-bridge-vb33.vercel.app/",
    github: null,
    gradient: "from-indigo-500 via-blue-600 to-sky-500",
  },
];

const filters = ["All", "Web App", "Mobile App", "Backend"];

export default function Portfolio() {
  const [darkMode, setDarkMode] = useState(() => {
    const saved = localStorage.getItem("theme");
    if (saved === "dark" || saved === "light") return saved === "dark";
    return window.matchMedia("(prefers-color-scheme: dark)").matches;
  });
  const [activeFilter, setActiveFilter] = useState("All");
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [formStatus, setFormStatus] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    localStorage.setItem("theme", darkMode ? "dark" : "light");
    document.documentElement.classList.toggle("dark", darkMode);
  }, [darkMode]);

  useEffect(() => {
    if (!emailCopied) return;
    const timer = setTimeout(() => setEmailCopied(false), 2000);
    return () => clearTimeout(timer);
  }, [emailCopied]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const filteredProjects = activeFilter === "All" ? projects : projects.filter((p) => p.type === activeFilter);

  const theme = darkMode
    ? { bg: "bg-[#0B1120]", text: "text-slate-200", card: "bg-slate-900/80", border: "border-slate-700", muted: "text-slate-400" }
    : { bg: "bg-[#F0F9FF]", text: "text-slate-900", card: "bg-white", border: "border-sky-100", muted: "text-slate-600" };

  const scrollTo = (id) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  const copyEmail = async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(EMAIL);
      } else {
        const input = document.createElement("textarea");
        input.value = EMAIL;
        input.style.position = "fixed";
        input.style.opacity = "0";
        document.body.appendChild(input);
        input.select();
        const copied = document.execCommand("copy");
        document.body.removeChild(input);
        if (!copied) throw new Error("Copy failed");
      }
      setEmailCopied(true);
    } catch {
      setEmailCopied(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setFormStatus(null);

    try {
      const response = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        body: new FormData(e.target),
        headers: { Accept: "application/json" },
      });

      if (response.ok) {
        setFormStatus({ type: "success", message: "✅ Message sent successfully! I'll reply soon." });
        e.target.reset();
      } else {
        setFormStatus({ type: "error", message: "❌ Failed to send. Please try again." });
      }
    } catch {
      setFormStatus({ type: "error", message: "❌ Network error. Please check your connection." });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className={`${darkMode ? "dark" : ""} ${theme.bg} ${theme.text} min-h-screen transition-colors duration-500`} style={{ fontFamily: "'JetBrains Mono', ui-monospace, SFMono-Regular, monospace" }}>
      
      {/* Background Grid */}
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none">
        <div className="absolute inset-0" style={{ backgroundImage: `linear-gradient(${darkMode ? '#334155' : '#bae6fd'} 1px, transparent 1px), linear-gradient(90deg, ${darkMode ? '#334155' : '#bae6fd'} 1px, transparent 1px)`, backgroundSize: '40px 40px' }} />
      </div>

      {/* Navbar */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all ${scrolled ? `${theme.bg} backdrop-blur-lg shadow-md border-b ${theme.border}` : "bg-transparent"}`}>
        <div className="max-w-6xl mx-auto px-6 py-5 flex justify-between items-center">
          <div className="text-2xl font-bold bg-gradient-to-r from-green-500 to-cyan-500 bg-clip-text text-transparent">&lt;Ganpat /&gt;</div>
          
          <div className="hidden md:flex items-center gap-8 text-sm font-medium">
            {["About", "Skills", "Projects", "Contact"].map(item => (
              <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="hover:text-green-500 transition-colors">{item}</button>
            ))}
            <button onClick={() => setDarkMode(!darkMode)} className="text-xl hover:scale-110 transition" aria-label="Toggle dark mode">{darkMode ? "☀️" : "🌙"}</button>
          </div>

          <button
            className="md:hidden text-3xl"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? "✕" : "☰"}
          </button>
        </div>

        {menuOpen && (
          <div className={`md:hidden px-6 pb-5 border-t ${theme.border} ${theme.bg} backdrop-blur-lg`}>
            <div className="flex flex-col gap-4 pt-4 text-sm font-medium">
              {["About", "Skills", "Projects", "Contact"].map(item => (
                <button key={item} onClick={() => scrollTo(item.toLowerCase())} className="text-left hover:text-green-500 transition-colors">{item}</button>
              ))}
              <button onClick={() => setDarkMode(!darkMode)} className="flex items-center gap-2 pt-3 border-t border-inherit hover:text-green-500 transition-colors">
                <span className="text-xl" aria-hidden="true">{darkMode ? "☀️" : "🌙"}</span>
                <span>{darkMode ? "Light Mode" : "Dark Mode"}</span>
              </button>
            </div>
          </div>
        )}
      </nav>

      <main>
      {/* Hero */}
      <section id="home" className="relative z-10 min-h-screen flex items-center justify-center px-6 pt-16 pb-20">
        <div className="max-w-4xl text-center">
          <div className="inline-block mb-6 px-5 py-2 rounded-full bg-green-100 dark:bg-green-900 text-green-700 dark:text-green-300 text-sm font-medium">
            Open to Opportunities
          </div>

          <div className="w-40 h-40 mx-auto mb-6 rounded-3xl overflow-hidden border-4 border-white dark:border-slate-700 shadow-2xl">
            <img src="/images/profile.jpg" alt="Ganpat Rai" className="w-full h-full object-cover" />
          </div>

          <h1 className="text-5xl md:text-6xl font-bold mb-2">Ganpat Rai</h1>
          <p className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 mb-6">Full-Stack Web & Mobile Developer</p>
          <p className="max-w-xl mx-auto text-gray-600 dark:text-gray-400 mb-10 text-[15.5px]">
            I turn ideas into fast, clean, and scalable web and mobile applications.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button onClick={() => scrollTo("contact")} className="px-9 py-3.5 bg-gradient-to-r from-green-500 to-cyan-500 text-white rounded-2xl font-semibold hover:scale-105 transition shadow-lg">Hire Me</button>
            <button onClick={() => scrollTo("projects")} className="px-9 py-3.5 border border-gray-300 dark:border-gray-600 rounded-2xl font-semibold hover:bg-gray-100 dark:hover:bg-gray-800 transition">View Projects</button>
          </div>

          {/* Small Icons */}
          <div className="flex justify-center gap-8">
            <button onClick={copyEmail} aria-label="Copy email address" className="flex flex-col items-center gap-1.5 group">
              <div className="w-10 h-10 flex items-center justify-center text-2xl border border-gray-300 dark:border-gray-600 rounded-2xl group-hover:border-green-500 transition-all">
                ✉️
              </div>
              <span className="text-xs font-medium text-gray-500 dark:text-slate-400 group-hover:text-green-600 dark:group-hover:text-green-400 transition-colors">
                {emailCopied ? "Copied ✓" : "Email"}
              </span>
            </button>

            <a href="https://www.linkedin.com/in/ganpat-rai-9013a2335" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1.5 group">
              <div className="w-10 h-10 flex items-center justify-center text-2xl border border-gray-300 dark:border-gray-600 rounded-2xl group-hover:border-blue-500 transition-all">
                💼
              </div>
              <span className="text-xs font-medium text-gray-500 dark:text-slate-400 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">LinkedIn</span>
            </a>

            <a href="https://github.com/Ganpatdarzi" target="_blank" rel="noopener noreferrer" className="flex flex-col items-center gap-1.5 group">
              <div className="w-10 h-10 flex items-center justify-center text-2xl border border-gray-300 dark:border-gray-600 rounded-2xl group-hover:border-gray-700 transition-all">
                ⌨
              </div>
              <span className="text-xs font-medium text-gray-500 dark:text-slate-400 group-hover:text-gray-700 dark:group-hover:text-slate-200 transition-colors">GitHub</span>
            </a>
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="relative z-10 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-2"><span className="text-green-500" aria-hidden="true">#</span> About Me</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-green-400 to-cyan-400 mb-10 rounded" />

          <div className="grid md:grid-cols-2 gap-12">
            <div className={`${theme.muted} space-y-6 text-[15.2px] leading-relaxed`}>
              <p>I'm a passionate software engineer from Hyderabad, Sindh, Pakistan. I love building complete digital products from idea to deployment.</p>
              <p>I started my journey with Core Java, discovered my passion for beautiful UIs with React and Tailwind, and now enjoy creating delightful mobile experiences with Flutter.</p>
            </div>

            <div>
              <h3 className="text-lg font-semibold mb-5 text-cyan-600 dark:text-cyan-400">What Makes Me Different</h3>
              <div className="space-y-3">
                {["Rapid Learner", "End-to-End Developer", "Clean Code Advocate", "Community Active", "Strong Problem Solver"].map((item, i) => (
                  <div key={i} className={`px-5 py-3.5 rounded-2xl border ${theme.border} ${theme.card} text-sm`}>{item}</div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section id="skills" className="relative z-10 py-20 px-6">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-4xl font-bold mb-2"><span className="text-green-500" aria-hidden="true">#</span> Skills & Stack</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-green-400 to-cyan-400 mb-10 rounded" />

          <div className="grid md:grid-cols-2 gap-6">
            {skills.map((skill, i) => (
              <div key={i} className={`p-6 rounded-3xl border ${theme.border} ${theme.card}`}>
                <div className="flex justify-between mb-3 text-sm font-medium">
                  <span>{skill.name}</span>
                  <span className="text-green-500">{skill.level}%</span>
                </div>
                <div className={`h-2.5 rounded-full overflow-hidden ${darkMode ? "bg-slate-700" : "bg-slate-200"}`}>
                  <div className="h-full bg-gradient-to-r from-green-500 to-cyan-500 rounded-full transition-all duration-1000" style={{ width: `${skill.level}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects - More Attractive with Colors */}
      <section id="projects" className="relative z-10 py-20 px-6">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-bold mb-2"><span className="text-green-500" aria-hidden="true">#</span> Featured Projects</h2>
          <div className="h-1 w-20 bg-gradient-to-r from-green-400 to-cyan-400 mb-10 rounded" />

          <div className="flex flex-wrap gap-3 mb-10">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActiveFilter(f)}
                className={`px-6 py-2 text-sm rounded-full border transition-all ${
                  activeFilter === f
                    ? "bg-green-500 text-white border-green-500 shadow-md"
                    : `${theme.border} hover:border-green-400 hover:bg-green-50 dark:hover:bg-green-950`
                }`}
              >
                {f}
              </button>
            ))}
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProjects.map((p) => (
              <div key={p.id} className={`group rounded-3xl border ${theme.border} ${theme.card} overflow-hidden hover:shadow-2xl transition-all duration-300 hover:-translate-y-1`}>
                <div className={`h-52 bg-gradient-to-br ${p.gradient} flex items-center justify-center relative`}>
                  <div className="text-8xl font-black text-white/10 group-hover:text-white/20 transition-all">
                    {p.name.charAt(0)}
                  </div>
                  <div className="absolute top-4 right-4 px-3 py-1 text-xs font-medium bg-white/90 text-gray-800 rounded-full">
                    {p.type}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="font-semibold text-lg mb-2">{p.name}</h3>
                  <p className={`${theme.muted} text-sm mb-5 line-clamp-3`}>{p.description}</p>

                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.tech.map((tech, index) => (
                      <span key={index} className="text-xs px-4 py-1.5 bg-white dark:bg-slate-800 border border-gray-200 dark:border-slate-700 rounded-full text-gray-700 dark:text-gray-300">
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex gap-4 text-sm font-medium">
                    {p.live && (
                      <a href={p.live} target="_blank" rel="noopener noreferrer" className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 flex items-center gap-1">
                        🔗 Live Demo
                      </a>
                    )}
                    {p.github && (
                      <a href={p.github} target="_blank" rel="noopener noreferrer" className="text-sky-600 dark:text-sky-400 hover:text-sky-700 dark:hover:text-sky-300 flex items-center gap-1">
                        ⌨ View Code
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="relative z-10 py-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-4xl font-bold text-center mb-3"><span className="text-green-500" aria-hidden="true">#</span> Let's Work Together</h2>
          <p className="text-center text-gray-600 dark:text-gray-400 mb-10">Have a project in mind? Feel free to reach out.</p>

          <form onSubmit={handleSubmit} className={`p-8 rounded-3xl border ${theme.border} ${theme.card}`}>
            <input type="text" name="name" placeholder="Your Name" className={`w-full px-5 py-4 rounded-2xl border ${theme.border} mb-4 focus:outline-none focus:border-green-400`} required />
            <input type="email" name="email" placeholder="Your Email Address" className={`w-full px-5 py-4 rounded-2xl border ${theme.border} mb-4 focus:outline-none focus:border-green-400`} required />
            <textarea name="message" placeholder="Write your message here..." rows="5" className={`w-full px-5 py-4 rounded-2xl border ${theme.border} mb-6 focus:outline-none focus:border-green-400 resize-y`} required />
            
            <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-gradient-to-r from-green-500 to-cyan-500 text-white font-semibold rounded-2xl transition hover:brightness-110 disabled:opacity-60 disabled:cursor-not-allowed">
              {isSubmitting ? "Sending..." : "Send Message"}
            </button>
            {formStatus && (
              <p role="status" aria-live="polite" className={`mt-4 text-center text-sm font-medium ${formStatus.type === "success" ? "text-green-600 dark:text-green-400" : "text-red-600 dark:text-red-400"}`}>
                {formStatus.message}
              </p>
            )}
          </form>
        </div>
      </section>
      </main>

      <footer className={`py-12 text-center text-sm ${theme.muted} border-t ${theme.border}`}>
        © {new Date().getFullYear()} Ganpat Rai • Crafted with passion in Sindh, Pakistan
      </footer>
    </div>
  );
}