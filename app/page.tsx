"use client";

import { useState, useEffect, useRef, FormEvent, ReactNode } from "react";
import {
  GraduationCap,
  Code2,
  Database,
  Wrench,
  Server,
  Layers,
  Cpu,
  Award,
  Users,
  Mail,
  MapPin,
  Globe,
  Briefcase,
  ArrowUpRight,
  Sparkles,
  Send,
  CheckCircle2,
  FileCode2,
  GitBranch,
  Terminal,
  ArrowUp,
  Download,
} from "lucide-react";
import {
  SiTypescript,
  SiJavascript,
  SiPython,
  SiNextdotjs,
  SiReact,
  SiTailwindcss,
  SiHtml5,
  SiCss,
  SiNodedotjs,
  SiPostgresql,
  SiMysql,
} from "react-icons/si";

function CrimsonMeshBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    if (!mounted) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: -9999, y: -9999, active: false };
    const ripples: { x: number; y: number; radius: number; alpha: number }[] = [];

    const spacing = 58;
    type NodePoint = {
      baseX: number;
      baseY: number;
      x: number;
      y: number;
      vx: number;
      vy: number;
    };

    let nodes: NodePoint[] = [];

    const initGrid = () => {
      nodes = [];
      const cols = Math.ceil(width / spacing) + 2;
      const rows = Math.ceil(height / spacing) + 2;
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const offsetX = r % 2 === 0 ? 0 : spacing * 0.5;
          const bx = c * spacing + offsetX - spacing * 0.5;
          const by = r * spacing - spacing * 0.5;
          nodes.push({ baseX: bx, baseY: by, x: bx, y: by, vx: 0, vy: 0 });
        }
      }
    };

    initGrid();

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
      initGrid();
    };

    const handleMouseMove = (e: MouseEvent) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };

    const handleMouseLeave = () => {
      mouse.active = false;
    };

    const handleClick = (e: MouseEvent) => {
      ripples.push({ x: e.clientX, y: e.clientY, radius: 10, alpha: 0.85 });
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    document.addEventListener("mouseleave", handleMouseLeave);
    window.addEventListener("click", handleClick);

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];

        if (mouse.active) {
          const dx = mouse.x - n.x;
          const dy = mouse.y - n.y;
          const dist = Math.hypot(dx, dy);
          const maxDist = 210;

          if (dist < maxDist && dist > 1) {
            const force = (1 - dist / maxDist) * 0.14;
            n.vx += dx * force * 0.08;
            n.vy += dy * force * 0.08;
          }
        }

        for (let r = 0; r < ripples.length; r++) {
          const rp = ripples[r];
          const dx = n.x - rp.x;
          const dy = n.y - rp.y;
          const dist = Math.hypot(dx, dy);
          if (Math.abs(dist - rp.radius) < 35 && dist > 0) {
            const push = (1 - Math.abs(dist - rp.radius) / 35) * 1.4;
            n.vx += (dx / dist) * push;
            n.vy += (dy / dist) * push;
          }
        }

        n.vx += (n.baseX - n.x) * 0.05;
        n.vy += (n.baseY - n.y) * 0.05;
        n.vx *= 0.84;
        n.vy *= 0.84;
        n.x += n.vx;
        n.y += n.vy;
      }

      const linkDist = spacing * 1.38;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        const distToMouseA = mouse.active
          ? Math.hypot(mouse.x - a.x, mouse.y - a.y)
          : 9999;

        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          if (Math.abs(dx) > linkDist || Math.abs(dy) > linkDist) continue;

          const d = Math.hypot(dx, dy);
          if (d < linkDist) {
            const minMouseDist = Math.min(
              distToMouseA,
              mouse.active ? Math.hypot(mouse.x - b.x, mouse.y - b.y) : 9999
            );

            let alpha = 0.05;
            if (minMouseDist < 230) {
              alpha = 0.05 + (1 - minMouseDist / 230) * 0.45;
            }

            for (let r = 0; r < ripples.length; r++) {
              const rp = ripples[r];
              const dRipple = Math.hypot(
                (a.x + b.x) * 0.5 - rp.x,
                (a.y + b.y) * 0.5 - rp.y
              );
              if (Math.abs(dRipple - rp.radius) < 40) {
                alpha = Math.max(alpha, rp.alpha * 0.55);
              }
            }

            ctx.strokeStyle = `rgba(220, 20, 60, ${alpha.toFixed(3)})`;
            ctx.lineWidth = minMouseDist < 150 ? 1.15 : 0.75;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        const dotAlpha =
          distToMouseA < 220 ? 0.14 + (1 - distToMouseA / 220) * 0.65 : 0.1;
        ctx.fillStyle = `rgba(220, 20, 60, ${dotAlpha.toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(a.x, a.y, distToMouseA < 150 ? 1.8 : 1.1, 0, Math.PI * 2);
        ctx.fill();
      }

      for (let r = ripples.length - 1; r >= 0; r--) {
        const rp = ripples[r];
        rp.radius += 7;
        rp.alpha *= 0.94;
        ctx.strokeStyle = `rgba(220, 20, 60, ${(rp.alpha * 0.35).toFixed(3)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(rp.x, rp.y, rp.radius, 0, Math.PI * 2);
        ctx.stroke();

        if (rp.alpha < 0.02) {
          ripples.splice(r, 1);
        }
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
      document.removeEventListener("mouseleave", handleMouseLeave);
      window.removeEventListener("click", handleClick);
    };
  }, [mounted]);

  if (!mounted) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      suppressHydrationWarning
      className="pointer-events-none fixed inset-0 z-0"
    />
  );
}

export default function Home() {
  const [activeProject, setActiveProject] = useState<string>("InfecSure");
  const [submitted, setSubmitted] = useState(false);
  const [senderName, setSenderName] = useState("");
  const [senderEmail, setSenderEmail] = useState("");
  const [senderMessage, setSenderMessage] = useState("");

  const [showScrollTop, setShowScrollTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowScrollTop(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleContactSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName || "Visitor"}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\nMessage:\n${senderMessage}`
    );
    window.location.href = `mailto:milasha69official@gmail.com?subject=${subject}&body=${body}`;
    setSubmitted(true);
  };

  const projectDetails: Record<
    string,
    { title: string; tag: string; summary: string; architecture: string }
  > = {
    InfecSure: {
      title: "InfecSure",
      tag: "Healthcare & Monitoring",
      summary:
        "Infection tracking and structured reporting workflow designed for clarity, speed, and dependable record handling.",
      architecture:
        "Structured role-based records, clean status pipelines, and responsive web views.",
    },
    BloomBuds: {
      title: "BloomBuds",
      tag: "Web Platform",
      summary:
        "Modern digital ordering and catalog platform built with intuitive navigation and high-contrast responsive cards.",
      architecture:
        "Modular UI components, streamlined item browsing, and predictable state updates.",
    },
    LibrarySystem: {
      title: "Library Management System",
      tag: "Management System",
      summary:
        "End-to-end book cataloging, member borrowing, and return tracking built for organized daily operations.",
      architecture:
        "Relational data modeling, search & availability checks, and clear administrative logs.",
    },
  };

  const skillIcons: Record<string, ReactNode> = {
    TypeScript: <SiTypescript className="h-3.5 w-3.5 text-[#3178C6]" />,
    JavaScript: <SiJavascript className="h-3.5 w-3.5 text-[#D4A017]" />,
    Python: <SiPython className="h-3.5 w-3.5 text-[#3776AB]" />,
    Java: <FileCode2 className="h-3.5 w-3.5 text-[#dc143c]" />,
    SQL: <Database className="h-3.5 w-3.5 text-[#dc143c]" />,
    "Next.js": <SiNextdotjs className="h-3.5 w-3.5 text-[#09090b]" />,
    React: <SiReact className="h-3.5 w-3.5 text-[#087ea4]" />,
    "Tailwind CSS": <SiTailwindcss className="h-3.5 w-3.5 text-[#06B6D4]" />,
    HTML5: <SiHtml5 className="h-3.5 w-3.5 text-[#E34F26]" />,
    CSS3: <SiCss className="h-3.5 w-3.5 text-[#1572B6]" />,
    "Node.js": <SiNodedotjs className="h-3.5 w-3.5 text-[#339933]" />,
    "REST APIs": <Server className="h-3.5 w-3.5 text-[#dc143c]" />,
    "Auth Flows": <Layers className="h-3.5 w-3.5 text-[#dc143c]" />,
    "Data Validation": <Cpu className="h-3.5 w-3.5 text-[#dc143c]" />,
    PostgreSQL: <SiPostgresql className="h-3.5 w-3.5 text-[#4169E1]" />,
    MySQL: <SiMysql className="h-3.5 w-3.5 text-[#4479A1]" />,
    "Git & GitHub": <GitBranch className="h-3.5 w-3.5 text-[#F05032]" />,
    "VS Code": <Terminal className="h-3.5 w-3.5 text-[#dc143c]" />,
  };

  const skillGroups = [
    {
      title: "Languages",
      icon: <Code2 className="h-4 w-4" />,
      items: ["TypeScript", "JavaScript", "Python", "Java", "SQL"],
    },
    {
      title: "Frontend",
      icon: <Layers className="h-4 w-4" />,
      items: ["Next.js", "React", "Tailwind CSS", "HTML5", "CSS3"],
    },
    {
      title: "Backend & APIs",
      icon: <Server className="h-4 w-4" />,
      items: ["Node.js", "REST APIs", "Auth Flows", "Data Validation"],
    },
    {
      title: "Databases & Tools",
      icon: <Database className="h-4 w-4" />,
      items: ["PostgreSQL", "MySQL", "Git & GitHub", "VS Code"],
    },
  ];

  return (
    <div className="min-h-screen bg-[#09090b] text-zinc-100 relative selection:bg-[#dc143c] selection:text-white">
      <CrimsonMeshBackground />

      <header className="sticky top-0 z-20 border-b border-zinc-800/80 bg-[#09090b]/85 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <a
            href="#hero"
            className="text-lg font-bold tracking-tight text-white"
          >
            MiLASHA<span className="text-[#dc143c]">.DEV</span>
          </a>

          <nav className="hidden md:flex items-center gap-6 text-sm text-zinc-300">
            <a href="#hero" className="hover:text-[#dc143c] transition-colors">
              Home
            </a>
            <a href="#about" className="hover:text-[#dc143c] transition-colors">
              About
            </a>
            <a href="#skills" className="hover:text-[#dc143c] transition-colors">
              Skills
            </a>
            <a href="#projects" className="hover:text-[#dc143c] transition-colors">
              Projects
            </a>
            <a href="#research" className="hover:text-[#dc143c] transition-colors">
              Research
            </a>
            <a href="#contact" className="hover:text-[#dc143c] transition-colors">
              Contact
            </a>
          </nav>

          <a
            href="/Milasha_Subasinghe_CV.pdf"
            download="Milasha_Subasinghe_CV.pdf"
            className="inline-flex items-center gap-1.5 rounded-lg bg-[#dc143c] px-4 py-2 text-sm font-medium text-white hover:bg-[#b91c1c] transition-colors"
          >
            <Download className="h-4 w-4" />
            Download CV
          </a>
        </div>
      </header>

      <main className="relative z-10 mx-auto max-w-6xl px-6 py-14 space-y-20">
        <section
          id="hero"
          className="grid gap-10 lg:grid-cols-12 items-center pt-2"
        >
          <div className="lg:col-span-7 space-y-6">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#dc143c]/15 border border-[#dc143c]/40 px-3.5 py-1 text-xs font-semibold text-[#ff5c77]">
              <Sparkles className="h-3.5 w-3.5" />
              AVAILABLE FOR SOFTWARE ENGINEERING INTERNSHIP
            </span>

            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight text-white leading-[1.12]">
              Hi, I&apos;m <span className="text-[#dc143c]">Milasha</span>{" "}
              Building clean, scalable software &amp; web systems.
            </h1>

            <p className="text-zinc-300 text-base sm:text-lg leading-relaxed max-w-2xl">
              Industrial Information Technology undergraduate passionate about
              full-stack engineering, structured data systems, and fast,
              accessible interfaces.
            </p>

            <div className="flex flex-wrap gap-3.5 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-[#dc143c] px-5 py-3 text-sm font-semibold text-white hover:bg-[#b91c1c] transition-colors"
              >
                View Projects <ArrowUpRight className="h-4 w-4" />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-lg border border-zinc-700 bg-zinc-900/80 px-5 py-3 text-sm font-semibold text-zinc-100 hover:border-[#dc143c] transition-colors"
              >
                <Mail className="h-4 w-4 text-[#dc143c]" /> Contact Me
              </a>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <img
              src="/profile.png"
              alt="Milasha Subasinghe"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)",
                maskImage:
                  "linear-gradient(to bottom, rgba(0,0,0,1) 68%, rgba(0,0,0,0) 100%)",
              }}
              className="w-72 sm:w-80 md:w-96 h-auto object-contain select-none pointer-events-none"
            />
          </div>
        </section>

        <section id="about" className="space-y-6 scroll-mt-24">
          <div>
           
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Background &amp; Academic Foundation
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="frosted-glass-card rounded-2xl p-7 space-y-4">
              <h3 className="text-xl font-bold text-[#09090b]">About Me</h3>
              <p className="text-sm sm:text-base text-muted-ink leading-relaxed">
                I enjoy turning real-world operational problems into clear,
                maintainable software. My focus is writing readable code,
                structuring reliable data flows, and creating responsive interfaces
                that feel effortless across desktop and mobile devices.
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="rounded-md bg-zinc-200 px-3 py-1 text-xs font-semibold text-[#09090b]">
                  Full-Stack Mindset
                </span>
                <span className="rounded-md bg-zinc-200 px-3 py-1 text-xs font-semibold text-[#09090b]">
                  Problem Solving
                </span>
                <span className="rounded-md bg-zinc-200 px-3 py-1 text-xs font-semibold text-[#09090b]">
                  Team Collaboration
                </span>
              </div>
            </div>

            <div className="frosted-glass-card rounded-2xl p-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#dc143c]">
                <GraduationCap className="h-4 w-4" />
                Education
              </div>
              <h3 className="text-xl font-bold text-[#09090b]">
                Uva Wellassa University
              </h3>
              <p className="text-sm font-semibold text-[#09090b]">
                BSc (Hons) in Industrial Information Technology
              </p>
              <p className="text-sm text-muted-ink leading-relaxed">
                Coursework covering software engineering principles, database
                systems, web technologies, and quantitative data analysis.
              </p>
            </div>
          </div>
        </section>

        <section id="skills" className="space-y-6 scroll-mt-24">
          <div>
            
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Core Stack &amp; Tooling
            </h2>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {skillGroups.map((group) => (
              <div
                key={group.title}
                className="frosted-glass-card rounded-2xl p-6 space-y-3"
              >
                <div className="flex items-center gap-2 text-[#dc143c] font-bold text-sm">
                  {group.icon}
                  <span>{group.title}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="inline-flex items-center gap-1.5 rounded-md bg-zinc-200 px-2.5 py-1 text-xs font-semibold text-[#09090b]"
                    >
                      {skillIcons[item]}
                      <span>{item}</span>
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section id="projects" className="space-y-6 scroll-mt-24">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
                Selected Builds &amp; Systems
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              {Object.keys(projectDetails).map((key) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setActiveProject(key)}
                  className={`rounded-lg px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    activeProject === key
                      ? "bg-[#dc143c] text-white"
                      : "bg-zinc-900 text-zinc-300 border border-zinc-800 hover:border-[#dc143c]"
                  }`}
                >
                  {projectDetails[key].title}
                </button>
              ))}
            </div>
          </div>

          <div className="grid gap-6 md:grid-cols-3">
            {Object.values(projectDetails).map((proj) => (
              <article
                key={proj.title}
                className="frosted-glass-card rounded-2xl p-6 flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="text-lg font-bold text-[#09090b]">
                      {proj.title}
                    </h3>
                    <span className="rounded-full bg-[#dc143c]/15 px-2.5 py-0.5 text-xs font-semibold text-[#b91c1c]">
                      {proj.tag}
                    </span>
                  </div>
                  <p className="text-sm text-muted-ink leading-relaxed">
                    {proj.summary}
                  </p>
                </div>
                <p className="border-t border-zinc-300 pt-3 text-xs font-medium text-muted-ink">
                  {proj.architecture}
                </p>
              </article>
            ))}
          </div>

          <div className="frosted-glass-card rounded-2xl p-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-bold uppercase tracking-wider text-[#dc143c]">
                Case Highlight — {projectDetails[activeProject].title}
              </span>
              <p className="text-sm text-muted-ink">
                {projectDetails[activeProject].architecture}
              </p>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#09090b] bg-zinc-200 px-3 py-1.5 rounded-lg self-start md:self-auto">
              <Wrench className="h-3.5 w-3.5 text-[#dc143c]" />
              Click project tabs above to switch highlight
            </span>
          </div>
        </section>

        <section id="research" className="space-y-6 scroll-mt-24">
          <div>
            
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Applied Research &amp; Community
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-2">
            <div className="frosted-glass-card rounded-2xl p-7 space-y-4">
              <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#dc143c]">
                <Cpu className="h-4 w-4" />
                Research Work
              </div>
              <h3 className="text-xl font-bold text-[#09090b]">
                District-Level Rice Yield Forecasting
              </h3>
              <p className="text-sm text-muted-ink leading-relaxed">
                Investigating historical agricultural and environmental patterns
                to forecast rice yields across districts, supporting data-informed
                planning and analysis.
              </p>
              <div className="border-t border-zinc-300 pt-3 flex flex-wrap gap-2 text-xs font-semibold text-[#09090b]">
                <span className="rounded-md bg-zinc-200 px-2.5 py-1">
                  Data Preprocessing
                </span>
                <span className="rounded-md bg-zinc-200 px-2.5 py-1">
                  Forecasting Models
                </span>
                <span className="rounded-md bg-zinc-200 px-2.5 py-1">
                  Evaluation Metrics
                </span>
              </div>
            </div>

            <div className="grid gap-6 sm:grid-cols-2">
              <div className="frosted-glass-card rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#dc143c]">
                  <Users className="h-4 w-4" />
                  Leadership
                </div>
                <h3 className="text-base font-bold text-[#09090b]">
                  Student &amp; Tech Communities
                </h3>
                <p className="text-xs sm:text-sm text-muted-ink leading-relaxed">
                  Active participation in university technical initiatives, peer
                  learning, and collaborative event organization.
                </p>
              </div>

              <div className="frosted-glass-card rounded-2xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#dc143c]">
                  <Award className="h-4 w-4" />
                  Certifications
                </div>
                <h3 className="text-base font-bold text-[#09090b]">
                  Continuous Learning
                </h3>
                <p className="text-xs sm:text-sm text-muted-ink leading-relaxed">
                  Add your verified software engineering, cloud, or data
                  credentials here as you complete them.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section id="contact" className="space-y-6 scroll-mt-24">
          <div>
           
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-1">
              Let&apos;s Connect for Internship Roles
            </h2>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="frosted-glass-card rounded-2xl p-7 lg:col-span-5 space-y-5">
              <h3 className="text-lg font-bold text-[#09090b]">
                Direct Channels
              </h3>
              <p className="text-sm text-muted-ink leading-relaxed">
                Open to Software Engineering internship opportunities, technical
                interviews, and project discussions.
              </p>

              <div className="space-y-3 text-sm text-[#09090b]">
                <a
                  href="mailto:milasha69official@gmail.com"
                  className="flex items-center gap-3 hover:text-[#dc143c] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#dc143c] shrink-0" />
                  <span>milasha69official@gmail.com</span>
                </a>
                <div className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 text-[#dc143c] shrink-0" />
                  <span>Sri Lanka (Uva Wellassa University)</span>
                </div>
                <div className="flex items-center gap-4 pt-2">
                  <a
                    href="https://github.com/MiLASHA69-Dc?tab=overview&from=2026-10-01&to=2026-10-31"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#09090b] hover:text-[#dc143c] transition-colors"
                  >
                    <Globe className="h-4 w-4" /> GitHub
                  </a>
                  <a
                    href="https://www.linkedin.com/in/milasha-subasinghe-b1b99a30a"
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#09090b] hover:text-[#dc143c] transition-colors"
                  >
                    <Briefcase className="h-4 w-4" /> LinkedIn
                  </a>
                </div>
              </div>
            </div>

            <div className="frosted-glass-card rounded-2xl p-7 lg:col-span-7">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-3">
                  <CheckCircle2 className="h-10 w-10 text-[#dc143c]" />
                  <h3 className="text-lg font-bold text-[#09090b]">
                    Email Client Opened
                  </h3>
                  <p className="text-sm text-muted-ink max-w-md">
                    Your message has been prepared for{" "}
                    <span className="font-semibold text-[#09090b]">
                      milasha69official@gmail.com
                    </span>
                    . You can also reach out directly via LinkedIn.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(false);
                      setSenderName("");
                      setSenderEmail("");
                      setSenderMessage("");
                    }}
                    className="mt-2 rounded-lg bg-[#09090b] px-4 py-2 text-xs font-semibold text-white hover:bg-zinc-800 cursor-pointer"
                  >
                    Send Another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#09090b]">
                        Your Name
                      </label>
                      <input
                        type="text"
                        required
                        value={senderName}
                        onChange={(e) => setSenderName(e.target.value)}
                        placeholder="Recruiter / Hiring Manager"
                        className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-[#09090b] placeholder:text-zinc-400 focus:border-[#dc143c] focus:outline-none"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-xs font-bold text-[#09090b]">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        value={senderEmail}
                        onChange={(e) => setSenderEmail(e.target.value)}
                        placeholder="name@company.com"
                        className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-[#09090b] placeholder:text-zinc-400 focus:border-[#dc143c] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="space-y-1">
                    <label className="text-xs font-bold text-[#09090b]">
                      Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={senderMessage}
                      onChange={(e) => setSenderMessage(e.target.value)}
                      placeholder="Share details about the Software Engineering internship or role..."
                      className="w-full rounded-lg border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-[#09090b] placeholder:text-zinc-400 focus:border-[#dc143c] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#dc143c] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#b91c1c] transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4" /> Send Message
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-zinc-800/80 bg-[#09090b] py-8">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-6 text-xs text-zinc-400">
          <span>
            MILASHA<span className="text-[#dc143c]">.DEV</span> • Built with
            Next.js &amp; Tailwind CSS
          </span>
          <span>© 2026 Milasha Subasinghe. All rights reserved.</span>
        </div>
      </footer>
      

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        aria-label="Scroll back to top"
        title="Back to top"
        className="fixed bottom-6 right-6 z-50 inline-flex h-11 w-11 items-center justify-center rounded-full border border-zinc-600/50 bg-zinc-700/45 text-zinc-200/80 backdrop-blur-sm transition-all duration-200 hover:border-[#dc143c] hover:bg-zinc-700/75 hover:text-white cursor-pointer"
      >
        <ArrowUp className="h-4 w-4" />
      </button>
    </div>
  );
}
   
    