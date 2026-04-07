"use client";

import { useRef, useEffect, useState } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useInView,
  useSpring,
  AnimatePresence,
} from "framer-motion";
import {
  ArrowUpRight,
  Github,
  Linkedin,
  Mail,
  ChevronDown,
  Sparkles,
  Layers,
  Pen,
  Eye,
  Users,
  Phone,
  Figma,
  MousePointer2,
  Palette,
  LayoutTemplate,
} from "lucide-react";

/* ─── Data ─────────────────────────────────────────────────── */

const ROLES = ["UI Designer", "UX Designer", "Researcher", "Prototyper", "Strategist"];

const MARQUEE_ITEMS = [
  "USER RESEARCH",
  "✦",
  "WIREFRAMING",
  "✦",
  "PROTOTYPING",
  "✦",
  "DESIGN SYSTEMS",
  "✦",
  "USABILITY TESTING",
  "✦",
  "FIGMA",
  "✦",
  "INTERACTION DESIGN",
  "✦",
  "VISUAL DESIGN",
  "✦",
];

const PROJECTS = [
  {
    id: "01",
    title: "FinFlow Banking App",
    tag: "Mobile · UX/UI · 2025",
    description:
      "End-to-end redesign of a digital banking experience for 2M+ users. Reduced task completion time by 40% through streamlined information architecture and intuitive navigation patterns.",
    tags: ["User Research", "Wireframing", "Figma", "Prototyping"],
    color: "from-chart-1/20 to-chart-2/10",
    accent: "text-chart-1",
    metric: "−40% task time",
  },
  {
    id: "02",
    title: "Verdant SaaS Dashboard",
    tag: "Web · Design System · 2025",
    description:
      "Built a scalable design system with 120+ components for a B2B SaaS platform. Unified 5 product teams under one visual language and cut design-to-dev handoff time in half.",
    tags: ["Design System", "Component Library", "Figma", "Tokens"],
    color: "from-brand/20 to-brand/5",
    accent: "text-brand",
    metric: "120+ components",
  },
  {
    id: "03",
    title: "Mira Health Platform",
    tag: "Mobile · UX Research · 2026",
    description:
      "Led UX research and redesign for a telehealth platform. Conducted 30+ user interviews and usability sessions, distilling insights into a compassionate, accessible interface.",
    tags: ["UX Research", "Accessibility", "User Testing", "Figma"],
    color: "from-chart-3/20 to-chart-4/10",
    accent: "text-chart-3",
    metric: "30+ interviews",
  },
  {
    id: "04",
    title: "Lumio E-learning App",
    tag: "Mobile · Interaction Design · 2026",
    description:
      "Designed a gamified learning experience for K-12 students. Focused on micro-interactions, delight, and accessible typography to keep young learners engaged.",
    tags: ["Interaction Design", "Motion", "Accessibility", "Figma"],
    color: "from-chart-5/20 to-chart-4/10",
    accent: "text-chart-5",
    metric: "+68% engagement",
  },
];

const SKILLS = [
  { label: "UI / Visual Design", level: 96, icon: <Palette size={16} /> },
  { label: "UX Research", level: 91, icon: <Users size={16} /> },
  { label: "Figma & Prototyping", level: 97, icon: <Pen size={16} /> },
  { label: "Design Systems", level: 90, icon: <Layers size={16} /> },
  { label: "Interaction Design", level: 88, icon: <MousePointer2 size={16} /> },
  { label: "Wireframing", level: 93, icon: <LayoutTemplate size={16} /> },
];

const STATS = [
  { value: "4+", label: "Years of experience" },
  { value: "25+", label: "Products designed" },
  { value: "5M+", label: "Users impacted" },
  { value: "99%", label: "Client satisfaction" },
];

const PROCESS = [
  {
    step: "01",
    title: "Discover",
    desc: "User research, interviews, competitive analysis, and defining the problem space.",
    icon: <Eye size={22} />,
  },
  {
    step: "02",
    title: "Define",
    desc: "Synthesizing research into user personas, journey maps, and clear design requirements.",
    icon: <Users size={22} />,
  },
  {
    step: "03",
    title: "Design",
    desc: "Wireframes, high-fidelity mockups, prototypes, and an evolving design system.",
    icon: <Pen size={22} />,
  },
  {
    step: "04",
    title: "Deliver",
    desc: "Usability testing, iteration, developer handoff, and measuring post-launch impact.",
    icon: <Sparkles size={22} />,
  },
];

/* ─── Sub-components ────────────────────────────────────────── */

function MarqueeRow({ reverse = false, slow = false }: { reverse?: boolean; slow?: boolean }) {
  const items = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];
  return (
    <div className="overflow-hidden flex whitespace-nowrap">
      <div
        className={`flex gap-8 pr-8 ${slow ? "animate-marquee-slow" : "animate-marquee"} ${reverse ? "[animation-direction:reverse]" : ""}`}
        style={{ willChange: "transform" }}
      >
        {items.map((item, i) => (
          <span
            key={i}
            className={`text-xs font-bold tracking-[0.25em] ${item === "✦" ? "text-brand" : "text-muted-foreground"}`}
          >
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function RoleCycler() {
  const [index, setIndex] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setIndex((i) => (i + 1) % ROLES.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-block overflow-hidden align-bottom">
      <AnimatePresence mode="wait">
        <motion.span
          key={ROLES[index]}
          className="inline-block text-brand"
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: "0%", opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
        >
          {ROLES[index]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function SkillBar({
  label,
  level,
  icon,
  index,
}: {
  label: string;
  level: number;
  icon: React.ReactNode;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const spring = useSpring(0, { stiffness: 60, damping: 18 });
  useEffect(() => {
    if (inView) spring.set(level);
  }, [inView, level, spring]);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: -24 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group"
    >
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2 text-sm font-medium text-foreground">
          <span className="text-brand">{icon}</span>
          {label}
        </div>
        <span className="text-xs text-muted-foreground font-mono">{level}%</span>
      </div>
      <div className="h-1 w-full bg-border rounded-full overflow-hidden">
        <motion.div
          className="h-full rounded-full bg-brand"
          initial={{ width: 0 }}
          animate={inView ? { width: `${level}%` } : {}}
          transition={{ duration: 1.2, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
        />
      </div>
    </motion.div>
  );
}

function ProjectCard({
  project,
  index,
}: {
  project: (typeof PROJECTS)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.2 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 48 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.65, delay: index * 0.12, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -6, transition: { duration: 0.3 } }}
      className={`relative group bg-gradient-to-br ${project.color} border border-border rounded-2xl p-7 flex flex-col gap-5 cursor-pointer overflow-hidden`}
    >
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none bg-gradient-to-br from-brand/5 to-transparent rounded-2xl" />

      <div className="flex items-start justify-between gap-4">
        <span className="font-mono text-4xl font-bold text-border select-none leading-none">
          {project.id}
        </span>
        <div className="flex items-center gap-2">
          <span className={`text-xs font-bold px-2.5 py-1 rounded-full bg-foreground/5 border border-border ${project.accent}`}>
            {project.metric}
          </span>
          <motion.div
            whileHover={{ rotate: 45, scale: 1.15 }}
            transition={{ type: "spring", stiffness: 300 }}
            className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground group-hover:text-brand group-hover:border-brand transition-colors duration-300"
          >
            <ArrowUpRight size={16} />
          </motion.div>
        </div>
      </div>

      <div>
        <p className={`text-xs font-semibold tracking-widest uppercase mb-2 ${project.accent}`}>
          {project.tag}
        </p>
        <h3 className="text-xl font-bold text-foreground leading-tight mb-3">{project.title}</h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{project.description}</p>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tags.map((t) => (
          <span
            key={t}
            className="text-xs font-medium px-2.5 py-1 rounded-full bg-foreground/5 border border-border text-muted-foreground"
          >
            {t}
          </span>
        ))}
      </div>
    </motion.div>
  );
}

function StatCard({
  value,
  label,
  index,
}: {
  value: string;
  label: string;
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, scale: 0.85 }}
      animate={inView ? { opacity: 1, scale: 1 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center text-center gap-1 p-6 border border-border rounded-2xl bg-card"
    >
      <span
        className="text-4xl font-extrabold text-foreground"
        style={{ fontFamily: "var(--font-display)" }}
      >
        {value}
      </span>
      <span className="text-xs text-muted-foreground font-medium tracking-wide uppercase">
        {label}
      </span>
    </motion.div>
  );
}

function ProcessCard({
  item,
  index,
}: {
  item: (typeof PROCESS)[0];
  index: number;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.3 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 36 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.55, delay: index * 0.13, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -4, transition: { duration: 0.25 } }}
      className="group flex flex-col gap-4 p-6 rounded-2xl border border-border bg-card hover:border-brand/40 transition-colors duration-300"
    >
      <div className="flex items-center justify-between">
        <div className="w-10 h-10 rounded-xl bg-brand/10 border border-brand/20 flex items-center justify-center text-brand group-hover:bg-brand group-hover:text-brand-foreground transition-all duration-300">
          {item.icon}
        </div>
        <span className="font-mono text-3xl font-bold text-border">{item.step}</span>
      </div>
      <div>
        <h3
          className="text-base font-bold text-foreground mb-1"
          style={{ fontFamily: "var(--font-display)" }}
        >
          {item.title}
        </h3>
        <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
      </div>
    </motion.div>
  );
}

/* ─── Page ──────────────────────────────────────────────────── */

export default function Portfolio() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.88]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 1], ["0%", "20%"]);

  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 });
  useEffect(() => {
    const handler = (e: MouseEvent) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handler);
    return () => window.removeEventListener("mousemove", handler);
  }, []);
  const cx = useSpring(cursorPos.x, { stiffness: 120, damping: 24 });
  const cy = useSpring(cursorPos.y, { stiffness: 120, damping: 24 });

  const SOCIAL = [
    {
      icon: <Github size={18} />,
      href: "https://github.com/CodeBlitz1",
      label: "GitHub",
    },
    {
      icon: <Linkedin size={18} />,
      href: "https://www.linkedin.com/in/shripad-chaudhari-140567298",
      label: "LinkedIn",
    },
  ];

  return (
    <main
      className="bg-background text-foreground overflow-x-hidden"
      style={{ fontFamily: "var(--font-sans)" }}
    >
      {/* Cursor glow */}
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-50 rounded-full"
        style={{
          x: cx,
          y: cy,
          translateX: "-50%",
          translateY: "-50%",
          width: 320,
          height: 320,
          background:
            "radial-gradient(circle, oklch(0.78 0.19 55 / 0.07) 0%, transparent 70%)",
        }}
      />

      {/* ── Nav ──────────────────────────────────────────────── */}
      <motion.nav
        initial={{ y: -60, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
        className="fixed top-0 left-0 right-0 z-40 flex items-center justify-between px-6 md:px-12 py-5 border-b border-border/50 backdrop-blur-md bg-background/80"
      >
        <a
          href="#"
          className="text-sm font-bold tracking-widest uppercase text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Shripad<span className="text-brand">.</span>
        </a>
        <div className="hidden md:flex items-center gap-8 text-xs font-semibold tracking-widest uppercase text-muted-foreground">
          {["Work", "Process", "About", "Skills", "Contact"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="hover:text-foreground transition-colors duration-200 relative group"
            >
              {item}
              <span className="absolute -bottom-0.5 left-0 w-0 h-px bg-brand group-hover:w-full transition-all duration-300" />
            </a>
          ))}
        </div>
        <a
          href="#contact"
          className="text-xs font-bold tracking-widest uppercase px-4 py-2 rounded-full border border-border hover:bg-brand hover:text-brand-foreground hover:border-brand transition-all duration-300"
        >
          Hire Me
        </a>
      </motion.nav>

      {/* ── Hero ─────────────────────────────────────────────── */}
      <section
        ref={heroRef}
        className="relative min-h-screen flex flex-col items-center justify-center px-6 pt-24 pb-16 text-center overflow-hidden"
      >
        {/* grid bg */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "linear-gradient(oklch(1 0 0 / 3%) 1px, transparent 1px), linear-gradient(90deg, oklch(1 0 0 / 3%) 1px, transparent 1px)",
            backgroundSize: "60px 60px",
          }}
        />
        {/* glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] rounded-full pointer-events-none"
          style={{
            background:
              "radial-gradient(circle, oklch(0.78 0.19 55 / 0.12) 0%, transparent 65%)",
          }}
        />

        <motion.div
          style={{ scale: heroScale, opacity: heroOpacity, y: heroY }}
          className="relative z-10 flex flex-col items-center gap-6 max-w-5xl"
        >
          {/* badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex items-center gap-2 px-4 py-1.5 rounded-full border border-brand/30 bg-brand/10 text-brand text-xs font-semibold tracking-widest uppercase"
          >
            <Sparkles size={12} />
            UI / UX Designer · Open to work
          </motion.div>

          {/* heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(3.2rem,11vw,8.5rem)] font-extrabold leading-[0.9] tracking-tight text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Shripad
            <br />
            <RoleCycler />
          </motion.h1>

          {/* sub */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="max-w-xl text-base md:text-lg text-muted-foreground leading-relaxed"
          >
            I design digital experiences that balance beauty and function — turning complex user problems into intuitive, delightful interfaces people love to use.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="flex flex-wrap items-center justify-center gap-4 mt-2"
          >
            <a
              href="#work"
              className="group flex items-center gap-2 px-7 py-3.5 rounded-full bg-brand text-brand-foreground text-sm font-bold tracking-wide hover:opacity-90 transition-all duration-300"
            >
              View Case Studies
              <motion.span
                whileHover={{ x: 4, y: -4 }}
                transition={{ type: "spring", stiffness: 400 }}
              >
                <ArrowUpRight size={16} />
              </motion.span>
            </a>
            <a
              href="#contact"
              className="flex items-center gap-2 px-7 py-3.5 rounded-full border border-border text-sm font-bold tracking-wide hover:bg-secondary transition-all duration-300"
            >
              Get In Touch
            </a>
          </motion.div>

          {/* social */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="flex items-center gap-5 mt-2"
          >
            {SOCIAL.map(({ icon, href }, i) => (
              <motion.a
                key={i}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ y: -3, scale: 1.1 }}
                className="text-muted-foreground hover:text-brand transition-colors duration-200"
              >
                {icon}
              </motion.a>
            ))}
          </motion.div>
        </motion.div>

        {/* scroll cue */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.5 }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-muted-foreground"
        >
          <span className="text-xs tracking-widest uppercase font-medium">Scroll</span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ repeat: Infinity, duration: 1.6, ease: "easeInOut" }}
          >
            <ChevronDown size={16} />
          </motion.div>
        </motion.div>
      </section>

      {/* ── Marquee ──────────────────────────────────────────── */}
      <div className="py-5 border-y border-border overflow-hidden select-none">
        <MarqueeRow />
      </div>
      <div className="py-5 border-b border-border overflow-hidden select-none bg-secondary/30">
        <MarqueeRow reverse slow />
      </div>

      {/* ── Stats ────────────────────────────────────────────── */}
      <section className="px-6 md:px-12 py-20 max-w-5xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {STATS.map((stat, i) => (
            <StatCard key={i} {...stat} index={i} />
          ))}
        </div>
      </section>

      {/* ── Work ─────────────────────────────────────────────── */}
      <section id="work" className="px-6 md:px-12 py-24 max-w-7xl mx-auto">
        <SectionLabel label="Case Studies" index={0} />
        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(2.5rem,6vw,5rem)] font-extrabold leading-none tracking-tight mb-14 text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Products I've{" "}
          <span className="text-brand">Designed</span>
        </motion.h2>
        <div className="grid md:grid-cols-2 gap-5">
          {PROJECTS.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section
        id="process"
        className="px-6 md:px-12 py-24 border-t border-border bg-secondary/20"
      >
        <div className="max-w-6xl mx-auto">
          <SectionLabel label="My Process" index={0} />
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-none tracking-tight mb-14 text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            How I{" "}
            <span className="text-brand">Work</span>
          </motion.h2>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {PROCESS.map((item, i) => (
              <ProcessCard key={item.step} item={item} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* ── About ────────────────────────────────────────────── */}
      <section id="about" className="px-6 md:px-12 py-24 border-t border-border">
        <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-16 items-center">
          <div>
            <SectionLabel label="About Me" index={0} />
            <motion.h2
              initial={{ opacity: 0, y: 32 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-tight tracking-tight mb-6 text-foreground"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Designing with
              <br />
              <span className="text-brand">empathy & intent</span>
            </motion.h2>
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="space-y-4 text-muted-foreground text-base leading-relaxed"
            >
              <p>
                I'm <span className="text-foreground font-semibold">Shripad Chaudhari</span> — a UI/UX Designer passionate about creating digital experiences that are not just visually stunning, but deeply usable and accessible to everyone.
              </p>
              <p>
                My approach is rooted in empathy. I spend time understanding users' needs, frustrations, and goals before touching any design tool. Every pixel I place has purpose, and every interaction I craft has intent.
              </p>
              <p>
                I've collaborated with product teams, developers, and stakeholders to ship products that genuinely improve people's lives — from banking apps to e-learning platforms.
              </p>
            </motion.div>
            <motion.a
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              href="#contact"
              className="mt-8 inline-flex items-center gap-2 text-sm font-bold tracking-wide text-brand hover:underline underline-offset-4"
            >
              Let's create something great <ArrowUpRight size={16} />
            </motion.a>
          </div>

          {/* Avatar + decoration */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="relative flex items-center justify-center"
          >
            <div className="relative w-72 h-72 md:w-96 md:h-96">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 30, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border border-border border-dashed"
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-8 rounded-full border border-brand/30 border-dashed"
              />
              <div className="absolute inset-12 rounded-full bg-secondary flex items-center justify-center overflow-hidden border border-border">
                <div className="text-7xl select-none">🎨</div>
              </div>
              {[
                { emoji: "✏️", label: "Design first", pos: "top-2 right-0" },
                { emoji: "🔬", label: "Research driven", pos: "bottom-4 left-0" },
                { emoji: "💡", label: "User focused", pos: "bottom-0 right-6" },
              ].map(({ emoji, label, pos }, i) => (
                <motion.div
                  key={i}
                  animate={{ y: [0, -6, 0] }}
                  transition={{
                    duration: 3 + i * 0.7,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: i * 0.5,
                  }}
                  className={`absolute ${pos} flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-card border border-border text-xs font-semibold shadow-lg`}
                >
                  <span>{emoji}</span> {label}
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ── Skills ───────────────────────────────────────────── */}
      <section
        id="skills"
        className="px-6 md:px-12 py-24 border-t border-border bg-secondary/20"
      >
        <div className="max-w-5xl mx-auto">
          <SectionLabel label="Expertise" index={0} />
          <motion.h2
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
            className="text-[clamp(2rem,5vw,4rem)] font-extrabold leading-none tracking-tight mb-14 text-foreground"
            style={{ fontFamily: "var(--font-display)" }}
          >
            Skills &{" "}
            <span className="text-brand">Tools</span>
          </motion.h2>
          <div className="grid md:grid-cols-2 gap-12">
            <div className="space-y-7">
              {SKILLS.map((skill, i) => (
                <SkillBar key={skill.label} {...skill} index={i} />
              ))}
            </div>
            <div className="grid grid-cols-2 gap-4 content-start">
              {[
                "Figma",
                "Adobe XD",
                "Sketch",
                "InVision",
                "Miro",
                "Notion",
                "Maze",
                "Hotjar",
                "Principle",
                "After Effects",
                "Lottie",
                "Zeplin",
              ].map((tool, i) => (
                <motion.div
                  key={tool}
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: i * 0.04 }}
                  whileHover={{ scale: 1.05, backgroundColor: "var(--color-accent)" }}
                  className="flex items-center gap-2 px-4 py-3 rounded-xl bg-card border border-border text-sm font-medium text-muted-foreground hover:text-foreground transition-colors duration-200 cursor-default"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-brand flex-shrink-0" />
                  {tool}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── CTA Marquee ──────────────────────────────────────── */}
      <div className="py-16 border-y border-border overflow-hidden bg-brand/5">
        <div className="flex whitespace-nowrap">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="flex gap-8 pr-8"
          >
            {Array(10)
              .fill(null)
              .map((_, i) => (
                <span
                  key={i}
                  className="flex items-center gap-6 text-[clamp(1.5rem,4vw,3.5rem)] font-extrabold tracking-tight"
                  style={{ fontFamily: "var(--font-display)" }}
                >
                  <span className="text-foreground">LET'S DESIGN TOGETHER</span>
                  <span className="text-brand">✦</span>
                </span>
              ))}
          </motion.div>
        </div>
      </div>

      {/* ── Contact ──────────────────────────────────────────── */}
      <section
        id="contact"
        className="px-6 md:px-12 py-32 max-w-3xl mx-auto text-center"
      >
        <SectionLabel label="Get In Touch" index={0} center />
        <motion.h2
          initial={{ opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
          className="text-[clamp(2.5rem,7vw,5.5rem)] font-extrabold leading-none tracking-tight mb-6 text-foreground"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Say <span className="text-brand">Hello</span>
          <br />
          👋
        </motion.h2>
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-muted-foreground text-lg mb-10 max-w-md mx-auto"
        >
          Have a product to design or just want to chat about UX? I'm always open to interesting conversations and new opportunities.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
        >
          <a
            href="mailto:shrichaudhari2005@gmail.com"
            className="group flex items-center gap-3 px-8 py-4 rounded-full bg-brand text-brand-foreground font-bold text-sm tracking-wide hover:opacity-90 transition-opacity"
          >
            <Mail size={18} />
            shrichaudhari2005@gmail.com
          </a>
          <a
            href="tel:+919579541243"
            className="flex items-center gap-3 px-8 py-4 rounded-full border border-border font-bold text-sm tracking-wide hover:bg-secondary transition-colors"
          >
            <Phone size={18} className="text-brand" />
            +91 95795 41243
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.5 }}
          className="flex items-center justify-center gap-8"
        >
          {SOCIAL.map(({ icon, href, label }) => (
            <motion.a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ y: -4, scale: 1.15 }}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center gap-1.5 text-muted-foreground hover:text-brand transition-colors duration-200"
            >
              {icon}
              <span className="text-xs font-medium">{label}</span>
            </motion.a>
          ))}
        </motion.div>
      </section>

      {/* ── Footer ───────────────────────────────────────────── */}
      <footer className="border-t border-border px-6 md:px-12 py-8 flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-muted-foreground">
        <span
          className="font-bold text-foreground tracking-widest"
          style={{ fontFamily: "var(--font-display)" }}
        >
          Shripad<span className="text-brand">.</span>
        </span>
        <span>© 2026 Shripad Chaudhari. All rights reserved.</span>
        <span className="flex items-center gap-1">
          Designed with <span className="text-brand mx-0.5">♥</span> by Shripad
        </span>
      </footer>
    </main>
  );
}

/* ── Helper ──────────────────────────────────────────────────── */
function SectionLabel({
  label,
  index = 0,
  center = false,
}: {
  label: string;
  index?: number;
  center?: boolean;
}) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: center ? 0 : -16 }}
      animate={inView ? { opacity: 1, x: 0 } : {}}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className={`flex items-center gap-2 mb-4 ${center ? "justify-center" : ""}`}
    >
      <span className="w-1.5 h-1.5 rounded-full bg-brand" />
      <span className="text-xs font-bold tracking-[0.2em] uppercase text-muted-foreground">
        {label}
      </span>
    </motion.div>
  );
}
