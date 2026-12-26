/* global React, ReactDOM, Motion, Hls */
const { useEffect, useRef, useState } = React;
const { motion, useScroll, useTransform, AnimatePresence } = window.Motion;

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 20 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, delay, ease: "easeOut" },
});

/* ---------- Icons ---------- */
const Icon = {
  Linkedin: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4 4h4v4H4zM4 10h4v10H4zM10 10h4v2a3 3 0 0 1 6 0v8h-4v-7a1.5 1.5 0 0 0-3 0v7h-3z"/>
    </svg>
  ),
  Github: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M9 19c-4 1.5-4-2-6-2m12 4v-3.5a3 3 0 0 0-.8-2.2c2.6-.3 5.3-1.3 5.3-5.8 0-1.1-.4-2.2-1.2-3 .3-1 .3-2.1-.1-3 0 0-1-.3-3.3 1.2A11 11 0 0 0 12 4c-1 0-2 .2-3 .4C6.7 2.9 5.7 3.2 5.7 3.2c-.4.9-.4 2-.1 3a4.4 4.4 0 0 0-1.2 3c0 4.5 2.7 5.5 5.3 5.8-.3.3-.6.7-.7 1.2-.1.4-.2.9-.2 1.3V21"/>
    </svg>
  ),
  Whatsapp: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M3 21l1.7-5A8.5 8.5 0 1 1 8 19.3L3 21z"/>
      <path d="M8.5 9.5c.2 1 .8 2 1.7 2.9.9.9 1.9 1.5 2.9 1.7l1.2-1.2c.3-.3.8-.4 1.2-.2l2 .7c.5.2.8.7.7 1.2-.3 1.4-1.5 2.4-2.9 2.4A8 8 0 0 1 7 9c0-1.4 1-2.6 2.4-2.9.5-.1 1 .2 1.2.7l.7 2c.2.4.1.9-.2 1.2L9.9 11"/>
    </svg>
  ),
  Arrow: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M5 12h14M13 5l7 7-7 7"/>
    </svg>
  ),
  Spark: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" {...p}>
      <path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5L18 18M6 18l2.5-2.5M15.5 8.5L18 6"/>
      <circle cx="12" cy="12" r="3"/>
    </svg>
  ),
  Code: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M8 6l-5 6 5 6M16 6l5 6-5 6M14 4l-4 16"/>
    </svg>
  ),
  Pen: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M4 20l4-1 11-11-3-3L5 16l-1 4zM14 6l3 3"/>
    </svg>
  ),
  Brain: (p) => (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
      <path d="M9 4a3 3 0 0 0-3 3 3 3 0 0 0-2 5 3 3 0 0 0 2 5 3 3 0 0 0 3 3V4zM15 4a3 3 0 0 1 3 3 3 3 0 0 1 2 5 3 3 0 0 1-2 5 3 3 0 0 1-3 3V4z"/>
    </svg>
  ),
};

const LogoMark = ({ outer = "w-7 h-7", inner = "w-3 h-3" }) => (
  <div className={`${outer} rounded-full border-2 border-white/60 flex items-center justify-center`}>
    <div className={`${inner} rounded-full border border-white/60`} />
  </div>
);

/* ---------- Navbar (appears after hero) ---------- */
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      setVisible(y > window.innerHeight * 0.75);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <motion.nav
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: visible ? 1 : 0, y: visible ? 0 : -20 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      style={{
        background: scrolled ? "rgba(0,0,0,0.45)" : "transparent",
        backdropFilter: scrolled ? "blur(14px)" : "none",
        WebkitBackdropFilter: scrolled ? "blur(14px)" : "none",
        pointerEvents: visible ? "auto" : "none",
      }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-10 lg:px-20 py-3 md:py-4 flex items-center justify-between"
    >
      <a href="#" className="flex items-center gap-2.5">
        <LogoMark />
        <span className="font-semibold text-[17px] tracking-tight">Sai Krishna</span>
      </a>
      <ul className="hidden lg:flex items-center gap-3 text-[13px]">
        {[
          { l: "About", h: "#about" },
          { l: "Services", h: "#services" },
          { l: "Projects", h: "#projects" },
          { l: "Certifications", h: "#certifications" },
          { l: "Contact", h: "#contact" },
        ].map((o, i, a) => (
          <li key={o.l} className="flex items-center gap-3">
            <a href={o.h} className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">{o.l}</a>
            {i < a.length - 1 && <span className="text-white/25">•</span>}
          </li>
        ))}
      </ul>
      <div className="flex items-center gap-2">
        <a href="https://www.linkedin.com/in/sai-krishna-810696297" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="liquid-glass w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors">
          <Icon.Linkedin className="w-[16px] h-[16px] md:w-[18px] md:h-[18px]" />
        </a>
        <a href="https://github.com/Neurosensen" target="_blank" rel="noreferrer" aria-label="GitHub" className="liquid-glass w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors">
          <Icon.Github className="w-[16px] h-[16px] md:w-[18px] md:h-[18px]" />
        </a>
        <a href="https://wa.me/916360222850" target="_blank" rel="noreferrer" aria-label="WhatsApp" className="liquid-glass w-9 h-9 md:w-10 md:h-10 rounded-full flex items-center justify-center text-white/80 hover:text-white transition-colors">
          <Icon.Whatsapp className="w-[16px] h-[16px] md:w-[18px] md:h-[18px]" />
        </a>
      </div>
    </motion.nav>
  );
}

/* ---------- About (video hero-style) ---------- */
function About() {
  return (
    <section id="about" className="relative min-h-[100svh] w-full overflow-hidden flex items-center justify-center">
      <video
        className="absolute inset-0 w-full h-full object-cover z-0"
        autoPlay muted loop playsInline preload="auto"
        crossOrigin="anonymous"
      >
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_120549_0cd82c36-56b3-4dd9-b190-069cfc3a623f.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 z-[1]" style={{ background: "linear-gradient(to bottom, rgba(0,0,0,0.35) 0%, rgba(0,0,0,0.15) 40%, rgba(0,0,0,0.65) 100%)" }} />
      <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-[hsl(var(--background))] to-transparent z-[1]" />

      <div className="relative z-10 pt-24 md:pt-32 pb-20 md:pb-24 px-5 md:px-6 flex flex-col items-center text-center max-w-5xl mx-auto">
        <motion.p {...fadeUp(0)} className="uppercase text-[11px] md:text-sm mb-6 md:mb-8" style={{ color: "hsl(var(--muted-foreground))", letterSpacing: "0.3em" }}>
          About Me
        </motion.p>
        <motion.h2 {...fadeUp(0.1)} className="text-4xl sm:text-5xl md:text-7xl lg:text-8xl font-medium leading-[1.08]" style={{ letterSpacing: "-1.5px" }}>
          I craft with <span className="font-serif italic font-normal">prompts</span>,<br/>code and design.
        </motion.h2>
        <motion.p {...fadeUp(0.2)} className="text-base md:text-lg mt-8 md:mt-10 max-w-2xl" style={{ color: "hsl(var(--hero-subtitle))" }}>
          I'm T Sai Krishna Murthy — an Artificial Intelligence &amp; Data Science student building at the intersection of generative AI and thoughtful design. I work as a prompt engineer, web developer and graphic designer, helping ideas take real shape on the web.
        </motion.p>
        <motion.div {...fadeUp(0.3)} className="flex flex-wrap gap-3 mt-8 md:mt-10 justify-center">
          <a href="#contact" className="bg-[hsl(var(--foreground))] text-[hsl(var(--background))] rounded-full px-6 md:px-7 py-3 text-[12px] md:text-[13px] font-semibold tracking-[0.12em] uppercase hover:opacity-90 transition-opacity">
            Work With Me
          </a>
          <a href="#certifications" className="liquid-glass rounded-full px-6 md:px-7 py-3 text-[12px] md:text-[13px] font-semibold tracking-[0.12em] uppercase text-white">
            View Credentials
          </a>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Services / What I do ---------- */
function Services() {
  const services = [
    {
      icon: Icon.Brain,
      name: "Prompt Engineering",
      desc: "Designing prompts and evaluation loops that make LLMs reliable — from structured outputs to autonomous agents and RAG systems.",
    },
    {
      icon: Icon.Code,
      name: "Web Development",
      desc: "Modern, responsive front-ends with React, Next.js and Tailwind — performant sites that feel considered end-to-end.",
    },
    {
      icon: Icon.Pen,
      name: "Graphic Design",
      desc: "Identity systems, posters, thumbnails and social graphics — visual work that travels well across feeds and formats.",
    },
  ];
  return (
    <section id="services" className="relative pt-32 md:pt-56 pb-20 md:pb-32 px-5 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <motion.p {...fadeUp(0)} className="text-xs tracking-[3px] uppercase text-[hsl(var(--muted-foreground))]">
            What I Do
          </motion.p>
          <motion.h2 {...fadeUp(0.1)} className="text-3xl sm:text-4xl md:text-6xl lg:text-7xl font-medium mt-5 leading-[1.05]" style={{ letterSpacing: "-1px" }}>
            Three disciplines, <span className="font-serif italic font-normal">one voice.</span>
          </motion.h2>
          <motion.p {...fadeUp(0.2)} className="text-[hsl(var(--muted-foreground))] text-base md:text-lg max-w-2xl mx-auto mt-6 md:mt-8">
            I like problems that need both logic and taste. These are the directions I keep coming back to.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-3 gap-5 md:gap-6 mt-12 md:mt-20">
          {services.map((s, i) => {
            const I = s.icon;
            return (
              <motion.div
                key={s.name}
                {...fadeUp(0.1 + i * 0.08)}
                className="liquid-glass rounded-2xl p-8 flex flex-col gap-6"
              >
                <div className="w-12 h-12 rounded-xl flex items-center justify-center" style={{ background: "rgba(255,255,255,0.05)", border: "1px solid rgba(255,255,255,0.08)" }}>
                  <I className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-xl">{s.name}</h3>
                  <p className="text-[hsl(var(--muted-foreground))] text-sm mt-3 leading-relaxed">{s.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ---------- Scroll word reveal ---------- */
function ScrollWord({ progress, word, index, total, isHi }) {
  const start = index / total;
  const end = start + 1 / total;
  const opacity = useTransform(progress, [start, end], [0.15, 1]);
  return (
    <motion.span
      style={{ opacity, color: isHi ? "hsl(var(--foreground))" : "hsl(var(--hero-subtitle))" }}
      className="inline-block mr-[0.25em]"
    >
      {word}
    </motion.span>
  );
}
function ScrollWords({ text, highlight = [], className = "" }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "start 0.15"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className={className}>
      {words.map((w, i) => (
        <ScrollWord key={i} progress={scrollYProgress} word={w} index={i} total={words.length}
          isHi={highlight.includes(w.replace(/[^a-zA-Z]/g, ""))} />
      ))}
    </p>
  );
}

/* ---------- Philosophy (scroll reveal) ---------- */
function Philosophy() {
  return (
    <section className="relative py-20 md:py-32 px-5 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-center mb-12 md:mb-24">
          <video
            className="w-full max-w-[800px] aspect-video md:aspect-square object-cover rounded-2xl"
            src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260325_132944_a0d124bb-eaa1-4082-aa30-2310efb42b4b.mp4"
            autoPlay muted loop playsInline preload="auto"
          />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <ScrollWords
            text="I build where curiosity meets clarity — where an idea finds its form, a system finds its voice, and the right prompt turns into a real, useful thing."
            highlight={["curiosity", "meets", "clarity"]}
            className="text-xl sm:text-2xl md:text-4xl lg:text-5xl font-medium leading-[1.15]"
          />
          <div className="mt-8 md:mt-10">
            <ScrollWords
              text="Less noise, less friction, more meaning — that's the brief I give myself on every project, big or small."
              className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-medium leading-[1.25]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------- Certifications ---------- */
function Certifications() {
  const certs = [
    {
      issuer: "Google",
      title: "Google AI Professional Certificate",
      date: "Feb 2026",
      courses: "7 Courses · AI Fundamentals, Brainstorming, Research, Writing, Content Creation, Data Analysis, App Building",
      file: "https://coursera.org/share/a966d1d318e6817323a4fcb2d3246cf4",
    },
    {
      issuer: "Vanderbilt University",
      title: "Prompt Engineering Specialization",
      date: "Feb 2026",
      courses: "3 Courses · Prompt Engineering for ChatGPT, ChatGPT Advanced Data Analysis, Trustworthy Generative AI",
      file: "https://coursera.org/share/32be42454e57fe74ae396cbc6e6997eb",
    },
  ];
  return (
    <section id="certifications" className="relative py-24 md:py-44 px-5 md:px-16">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <motion.p {...fadeUp(0)} className="text-xs tracking-[3px] uppercase text-[hsl(var(--muted-foreground))]">
            Certifications
          </motion.p>
          <motion.h2 {...fadeUp(0.1)} className="text-4xl md:text-6xl font-medium mt-5 leading-[1.05]" style={{ letterSpacing: "-1.5px" }}>
            Receipts for the <span className="font-serif italic font-normal">curiosity.</span>
          </motion.h2>
          <motion.p {...fadeUp(0.2)} className="text-[hsl(var(--muted-foreground))] text-lg max-w-2xl mx-auto mt-8">
            A sampling of programs I've completed — full certificates available on request.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 mt-16">
          {certs.map((c, i) => (
            <motion.a
              key={c.title}
              href={c.file}
              target="_blank"
              rel="noreferrer"
              {...fadeUp(0.1 + i * 0.1)}
              className="liquid-glass rounded-2xl p-8 flex flex-col gap-5 group transition-transform hover:-translate-y-0.5"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">{c.issuer}</span>
                <span className="text-xs text-[hsl(var(--muted-foreground))]">{c.date}</span>
              </div>
              <h3 className="font-medium text-2xl md:text-3xl leading-tight" style={{ letterSpacing: "-0.5px" }}>{c.title}</h3>
              <p className="text-[hsl(var(--muted-foreground))] text-sm leading-relaxed">{c.courses}</p>
              <div className="mt-2 flex items-center gap-2 text-sm text-white/80 group-hover:text-white transition-colors">
                <span>View certificate</span>
                <Icon.Arrow className="w-4 h-4" />
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Contact with HLS bg ---------- */
function Contact() {
  const videoRef = useRef(null);
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    const src = "https://stream.mux.com/8wrHPCX2dC3msyYU9ObwqNdm00u3ViXvOSHUMRYSEe5Q.m3u8";
    if (window.Hls && window.Hls.isSupported()) {
      const hls = new window.Hls();
      hls.loadSource(src);
      hls.attachMedia(v);
      return () => hls.destroy();
    } else if (v.canPlayType("application/vnd.apple.mpegurl")) {
      v.src = src;
    }
  }, []);

  const channels = [
    { label: "LinkedIn", value: "sai-krishna", href: "https://www.linkedin.com/in/sai-krishna-810696297", icon: Icon.Linkedin },
    { label: "GitHub", value: "Neurosensen", href: "https://github.com/Neurosensen", icon: Icon.Github },
    { label: "WhatsApp", value: "+91 63602 22850", href: "https://wa.me/916360222850", icon: Icon.Whatsapp },
  ];

  return (
    <section id="contact" className="relative py-24 md:py-44 px-5 md:px-16 overflow-hidden">
      <video ref={videoRef} autoPlay muted loop playsInline className="absolute inset-0 w-full h-full object-cover z-0" />
      <div className="absolute inset-0 bg-[hsl(var(--background))]/60 z-[1]" />

      <div className="relative z-10 max-w-3xl mx-auto text-center flex flex-col items-center">
        <motion.div {...fadeUp(0)} className="mb-6">
          <LogoMark outer="w-10 h-10" inner="w-5 h-5" />
        </motion.div>
        <motion.p {...fadeUp(0.05)} className="text-xs tracking-[3px] uppercase text-[hsl(var(--muted-foreground))]">
          Let's Talk
        </motion.p>
        <motion.h2 {...fadeUp(0.1)} className="text-4xl md:text-6xl lg:text-7xl font-medium leading-[1.05] mt-5" style={{ letterSpacing: "-1.5px" }}>
          Have a project? <span className="font-serif italic font-normal">Say hello.</span>
        </motion.h2>
        <motion.p {...fadeUp(0.2)} className="text-[hsl(var(--muted-foreground))] text-lg mt-6 max-w-xl">
          I'm open to freelance, collaborations and internship-style roles. The fastest path is WhatsApp, but any of these work.
        </motion.p>

        <motion.div {...fadeUp(0.3)} className="grid sm:grid-cols-3 gap-4 mt-12 w-full">
          {channels.map((c) => {
            const I = c.icon;
            return (
              <a key={c.label} href={c.href} target="_blank" rel="noreferrer"
                className="liquid-glass rounded-xl p-5 flex flex-col items-start text-left gap-3 hover:-translate-y-0.5 transition-transform">
                <div className="flex items-center justify-between w-full">
                  <I className="w-5 h-5 text-white/80" />
                  <Icon.Arrow className="w-4 h-4 text-white/60" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-[hsl(var(--muted-foreground))]">{c.label}</p>
                  <p className="text-[15px] mt-1 text-white">{c.value}</p>
                </div>
              </a>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Soft blend bridge between sections ---------- */
// Renders a backdrop-blurred gradient strip that overlaps both neighbors so
// section edges fade smoothly into one another (colors + luminance).
function SoftBlend({ from = "#000000", to = "#000000", height = 180, overlap = 80 }) {
  return (
    <div
      aria-hidden="true"
      className="relative w-full pointer-events-none z-[3]"
      style={{
        height: `${height}px`,
        marginTop: `-${overlap}px`,
        marginBottom: `-${overlap}px`,
      }}
    >
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(to bottom, ${from} 0%, ${to} 100%)`,
          backdropFilter: "blur(28px)",
          WebkitBackdropFilter: "blur(28px)",
          maskImage: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 28%, #000 72%, rgba(0,0,0,0) 100%)",
          WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 28%, #000 72%, rgba(0,0,0,0) 100%)",
        }}
      />
    </div>
  );
}

/* ---------- Orbis-styled Projects gallery ---------- */
const PROJECTS = [
  {
    title: "Orbital // Agent Loop",
    kind: "Prompt Engineering",
    score: "8.7",
    brief: "Multi-agent prompt loops that plan, critique, and self-correct — tuned for research and creative synthesis.",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_053923_22c0a6a5-313c-474c-85ff-3b50d25e944a.mp4",
  },
  {
    title: "Signal / Web Studio",
    kind: "Web Development",
    score: "9.0",
    brief: "Responsive, motion-driven sites built with React, Tailwind, and Framer Motion — clean code, fast loads, strong typography.",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_054411_511c1b7a-fb2f-42ef-bf6c-32c0b1a06e79.mp4",
  },
  {
    title: "Neuro / Brand System",
    kind: "Graphic Design",
    score: "8.2",
    brief: "Identity systems, social kits, and editorial layouts — built in Photoshop & Illustrator with a bias for negative space.",
    video: "https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055427_ac7035b5-9f3b-4289-86fc-941b2432317d.mp4",
  },
];

/* ---------- Featured projects ---------- */
const FEATURED = [
  {
    name: "Save Docs",
    folder: "save-docs/",
    alt: "Save Docs running on two phones: the home screen and a PAN card it has read and filled in",
    text: "Keeps a family's important papers in one place. It scans them, reads them in English and Hindi, reminds you before they expire and packs the right set for any application. Encrypted on the phone, and there again when you change phones.",
  },
  {
    name: "BunkBuddy",
    folder: "bunkbuddy/",
    alt: "BunkBuddy running on two phones: today's classes and the bunk calculator",
    text: "Tells college students exactly how many classes they can skip, and how to recover when they skip too many. Subject targets, timetable, home screen widget and a shareable report, all offline with zero permissions.",
  },
];

function FeaturedProject({ project }) {
  return (
    <motion.a {...fadeUp(0.1)} href={project.folder}
      className="liquid-glass group block rounded-[32px] p-[18px] mt-12 md:mt-16 transition-colors hover:bg-white/[0.04]">
      <div className="grid lg:grid-cols-2 gap-6 lg:gap-12 items-center">
        <div className="w-full rounded-[24px] overflow-hidden aspect-square lg:aspect-[5/4]">
          <img src={`${project.folder}card.webp`} width="1000" height="1000" loading="lazy" className="w-full h-full object-cover object-top"
            alt={project.alt} />
        </div>
        <div className="px-2 pb-4 lg:py-6 lg:pr-8">
          <p className="uppercase text-[11px] tracking-[0.2em] text-cream/60 font-mono-s">Android App</p>
          <h3 className="uppercase text-[40px] sm:text-[56px] lg:text-[72px] text-cream mt-2 leading-[1]">{project.name}</h3>
          <p className="text-[15px] md:text-[17px] leading-[1.55] text-cream/80 mt-5 max-w-[46ch]" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>
            {project.text}
          </p>
          <p className="text-[14px] text-cream/60 mt-4" style={{ fontFamily: "Inter, system-ui, sans-serif" }}>Designed and built by T Sai Krishna Murthy, in collaboration with AI</p>
          <span className="inline-flex items-center gap-3 mt-7 uppercase text-[16px] text-neon">
            View case study <Icon.Arrow className="w-5 h-5 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </motion.a>
  );
}

function Projects() {
  return (
    <section id="projects" className="orbis-section relative py-20 md:py-32 px-5 md:px-16" style={{ background: "#010828" }}>
      <div className="max-w-[1831px] mx-auto">
        {/* Header row */}
        <div className="flex flex-col lg:flex-row items-start lg:items-end justify-between gap-8 lg:gap-10">
          <motion.h2 {...fadeUp(0)} className="uppercase text-[28px] sm:text-[44px] md:text-[52px] lg:text-[60px] leading-[1] text-cream">
            Collection of<br/>
            <span className="inline-block ml-8 sm:ml-16 md:ml-24 lg:ml-32">
              <span className="font-condiment text-neon normal-case" style={{ mixBlendMode: "exclusion" }}>Space</span>
              <span className="ml-3">objects</span>
            </span>
          </motion.h2>

          <motion.a {...fadeUp(0.1)} href="#contact" className="group flex flex-col items-end">
            <div className="flex items-end gap-3 uppercase">
              <span className="text-[28px] sm:text-[44px] md:text-[60px] leading-none text-cream">See</span>
              <span className="flex flex-col text-[18px] sm:text-[28px] md:text-[36px] leading-[1] text-cream">
                <span>All</span><span>Projects</span>
              </span>
            </div>
            <div className="h-[5px] md:h-[10px] w-full mt-3 bg-neon group-hover:opacity-80 transition-opacity" style={{ minWidth: "150px" }} />
          </motion.a>
        </div>

        {FEATURED.map((project) => <FeaturedProject key={project.name} project={project} />)}

        {/* Card grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6 mt-5 md:mt-6">
          {PROJECTS.map((p, i) => (
            <motion.div key={p.title} {...fadeUp(0.1 + i * 0.08)}
              className="liquid-glass rounded-[32px] p-[18px] transition-colors hover:bg-white/[0.04]">
              <div className="relative w-full rounded-[24px] overflow-hidden" style={{ paddingBottom: "100%" }}>
                <video className="absolute inset-0 w-full h-full object-cover"
                  autoPlay muted loop playsInline preload="auto">
                  <source src={p.video} type="video/mp4" />
                </video>
                {/* overlay bar */}
                <div className="absolute left-4 right-4 bottom-4 liquid-glass rounded-[20px] px-5 py-4 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="uppercase text-[11px] tracking-[0.15em] text-cream/70">Rarity Score:</span>
                    <span className="text-[16px] text-cream">{p.score}/10</span>
                  </div>
                  <span className="uppercase text-[10px] tracking-[0.2em] text-neon font-mono-s">Live</span>
                </div>
              </div>
              <div className="mt-5 px-2">
                <p className="uppercase text-[11px] tracking-[0.2em] text-cream/60 font-mono-s">{p.kind}</p>
                <p className="uppercase text-[20px] text-cream mt-1 leading-[1.1]">{p.title}</p>
                <p className="text-[13px] leading-[1.5] text-cream/70 mt-3 max-w-[36ch]">{p.brief}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ---------- Beyond CTA (Orbis Section 4) ---------- */
function BeyondCTA() {
  return (
    <section className="orbis-section relative overflow-hidden min-h-[70vh] md:min-h-[auto]" style={{ background: "#010828" }}>
      <video className="w-full h-full md:h-auto min-h-[70vh] md:min-h-0 object-cover md:object-fill block absolute md:relative inset-0" autoPlay muted loop playsInline preload="auto">
        <source src="https://d8j0ntlcm91z4.cloudfront.net/user_38xzZboKViGWJOttwIXH07lWA1P/hf_20260331_055729_72d66327-b59e-4ae9-bb70-de6ccb5ecdb0.mp4" type="video/mp4" />
      </video>
      <div className="absolute inset-0 bg-black/30 md:bg-transparent pointer-events-none" />

      {/* Headline, right-aligned */}
      <div className="absolute inset-0 flex items-center justify-end pr-[6%] sm:pr-[10%] md:pr-[12%] lg:pr-[20%] pl-[6%] lg:pl-[15%]">
        <motion.div {...fadeUp(0)} className="relative text-right">
          <h2 className="uppercase text-cream leading-[1] text-[22px] sm:text-[32px] md:text-[44px] lg:text-[60px]">
            <span className="block mb-3 sm:mb-6 md:mb-10">
              <span className="relative inline-block">
                <span className="absolute right-0 -top-[0.7em] font-condiment text-neon normal-case text-[0.6em] leading-[1] whitespace-nowrap" style={{ mixBlendMode: "exclusion" }}>
                  Go beyond
                </span>
                Build
              </span>
              {" "}with me.
            </span>
            <span className="block">Prompt what's hidden.</span>
            <span className="block">Design what's next.</span>
            <span className="block">Follow the signal.</span>
          </h2>
        </motion.div>
      </div>
    </section>
  );
}

/* ---------- Footer ---------- */
function Footer() {
  return (
    <footer className="py-12 px-6 md:px-20 border-t border-[hsl(var(--border))]/30 flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-[hsl(var(--muted-foreground))] text-sm">© 2026 T Sai Krishna Murthy. Built with care.</p>
      <ul className="flex items-center gap-6 text-sm">
        <li><a href="#about" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">About</a></li>
        <li><a href="#services" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">Services</a></li>
        <li><a href="#projects" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">Projects</a></li>
        <li><a href="#certifications" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">Certifications</a></li>
        <li><a href="#contact" className="text-[hsl(var(--muted-foreground))] hover:text-[hsl(var(--foreground))] transition-colors">Contact</a></li>
      </ul>
    </footer>
  );
}

/* ---------- Blur bridge ---------- */
function BlurBridge() {
  return (
    <div className="relative h-[220px] w-full overflow-hidden -mt-[160px] pointer-events-none z-[2]">
      <div className="absolute inset-0" style={{
        background: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, rgba(0,0,0,0.55) 45%, rgba(0,0,0,0.92) 80%, #000 100%)",
        backdropFilter: "blur(22px)",
        WebkitBackdropFilter: "blur(22px)",
        maskImage: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 55%, #000 100%)",
        WebkitMaskImage: "linear-gradient(to bottom, rgba(0,0,0,0) 0%, #000 55%, #000 100%)",
      }} />
    </div>
  );
}

function PortfolioApp() {
  return (
    <div className="mindloop-root bg-[hsl(var(--background))] text-[hsl(var(--foreground))] font-sans relative">
      <BlurBridge />
      <Navbar />
      <About />
      <SoftBlend from="rgba(0,0,0,0.9)" to="rgba(0,0,0,1)" />
      <Services />
      <SoftBlend from="rgba(0,0,0,1)" to="rgba(1,8,40,1)" />
      <Projects />
      <SoftBlend from="rgba(1,8,40,1)" to="rgba(0,0,0,1)" />
      <Philosophy />
      <SoftBlend from="rgba(0,0,0,1)" to="rgba(0,0,0,1)" />
      <Certifications />
      <SoftBlend from="rgba(0,0,0,1)" to="rgba(1,8,40,1)" />
      <BeyondCTA />
      <SoftBlend from="rgba(1,8,40,1)" to="rgba(0,0,0,1)" />
      <Contact />
      <Footer />
    </div>
  );
}

const mount = document.getElementById("mindloop-root");
ReactDOM.createRoot(mount).render(<PortfolioApp />);
