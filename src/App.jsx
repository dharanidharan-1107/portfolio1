import React, { useState, useEffect } from "react";
import { Github, Linkedin, Mail, Phone, Code2, MapPin, ArrowUpRight, GraduationCap } from "lucide-react";

const LINKS = {
  github: "https://github.com/dharanidharan-1107",
  linkedin: "https://www.linkedin.com/in/dharani-dharan-s-00827932b",
  leetcode: "https://leetcode.com/u/_Dharanidharan_/",
  mail: "mailto:rajansundar726@gmail.com",
  phone: "tel:+919994372493",
};

const NAV = ["Work", "Design", "Skills", "Experience", "Contact"];

function Crosshair({ className = "" }) {
  return (
    <svg viewBox="0 0 24 24" className={className} width="18" height="18">
      <line x1="12" y1="0" x2="12" y2="24" stroke="currentColor" strokeWidth="1" />
      <line x1="0" y1="12" x2="24" y2="12" stroke="currentColor" strokeWidth="1" />
      <circle cx="12" cy="12" r="3" fill="none" stroke="currentColor" strokeWidth="1" />
    </svg>
  );
}

function Callout({ label, style }) {
  return (
    <div className="hidden md:flex items-center gap-2 absolute select-none" style={style}>
      <span
        className="text-[11px] tracking-wide uppercase"
        style={{ fontFamily: "'Space Mono', monospace", color: "#E8A23D" }}
      >
        {label}
      </span>
      <svg width="40" height="10" viewBox="0 0 40 10">
        <line x1="0" y1="5" x2="34" y2="5" stroke="#E8A23D" strokeWidth="1" strokeDasharray="3 3" />
        <circle cx="37" cy="5" r="2" fill="#E8A23D" />
      </svg>
    </div>
  );
}

function SectionHead({ index, title }) {
  return (
    <div className="flex items-baseline gap-4 mb-10">
      <span
        className="text-sm"
        style={{ fontFamily: "'Space Mono', monospace", color: "#4FBDBA" }}
      >
        SHEET {index}
      </span>
      <div className="h-px flex-1" style={{ background: "rgba(16,19,25,0.12)" }} />
      <h2
        className="text-2xl md:text-3xl font-bold"
        style={{ fontFamily: "'Archivo', sans-serif", color: "#101319" }}
      >
        {title}
      </h2>
    </div>
  );
}

function Chip({ children }) {
  return (
    <span
      className="text-[11px] px-2.5 py-1 rounded border"
      style={{
        fontFamily: "'Space Mono', monospace",
        borderColor: "rgba(16,19,25,0.18)",
        color: "#3A4048",
      }}
    >
      {children}
    </span>
  );
}

export default function Portfolio() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const fontLinks = (
    <style>{`
      @import url('https://fonts.googleapis.com/css2?family=Archivo:wght@500;700;800&family=Source+Sans+3:wght@400;500;600&family=Space+Mono:wght@400;700&display=swap');
    `}</style>
  );

  const gridBg = {
    backgroundColor: "#0B1E3D",
    backgroundImage:
      "linear-gradient(rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.06) 1px, transparent 1px)",
    backgroundSize: "34px 34px",
  };

  return (
    <div style={{ fontFamily: "'Source Sans 3', sans-serif", background: "#F5F2EA", color: "#101319" }}>
      {fontLinks}

      {/* NAV */}
      <nav
        className={`sticky top-0 z-50 transition-all ${scrolled ? "backdrop-blur border-b" : ""}`}
        style={{
          background: scrolled ? "rgba(245,242,234,0.9)" : "transparent",
          borderColor: "rgba(16,19,25,0.1)",
        }}
      >
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <span className="font-bold text-[15px]" style={{ fontFamily: "'Archivo', sans-serif" }}>
            Dharani Dharan S
          </span>
          <div className="hidden md:flex gap-7 text-sm">
            {NAV.map((n) => (
              <a
                key={n}
                href={`#${n.toLowerCase()}`}
                className="hover:opacity-100 transition-opacity"
                style={{ color: "#5B6168", fontFamily: "'Space Mono', monospace", fontSize: 13 }}
              >
                {n}
              </a>
            ))}
          </div>
          <div className="flex gap-3">
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <Github size={18} />
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <Linkedin size={18} />
            </a>
            <a href={LINKS.mail} aria-label="Email">
              <Mail size={18} />
            </a>
          </div>
        </div>
      </nav>

      {/* HERO */}
      <header className="relative overflow-hidden" style={gridBg}>
        {/* corner crosshairs */}
        <div className="absolute top-4 left-4 text-white/40"><Crosshair /></div>
        <div className="absolute top-4 right-4 text-white/40"><Crosshair /></div>
        <div className="absolute bottom-4 left-4 text-white/40"><Crosshair /></div>
        <div className="absolute bottom-4 right-4 text-white/40"><Crosshair /></div>

        <div className="max-w-5xl mx-auto px-6 py-28 md:py-36 relative">
          <div
            className="inline-flex items-center gap-2 mb-8 text-[12px] px-3 py-1 rounded-full border"
            style={{ fontFamily: "'Space Mono', monospace", color: "#4FBDBA", borderColor: "rgba(79,189,186,0.4)" }}
          >
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: "#4FBDBA" }} />
            REV. 2026 &middot; OPEN TO INTERNSHIPS &amp; PLACEMENTS
          </div>

          <h1
            className="text-[42px] md:text-[68px] leading-[1.03] font-extrabold text-white max-w-3xl"
            style={{ fontFamily: "'Archivo', sans-serif" }}
          >
            Drafting software.
            <br />
            Engineering the <span style={{ color: "#E8A23D" }}>interface.</span>
          </h1>

          <p className="mt-7 max-w-xl text-white/70 text-[17px] leading-relaxed">
            4th-year Information Technology student, V.S.B. Engineering College. I work the blueprint
            stage of a product &mdash; where Java logic, front-end code, and visual design get drawn
            up before they ship.
          </p>

          <div className="mt-10 flex flex-wrap gap-4">
            <a
              href="#work"
              className="px-6 py-3 rounded font-semibold text-sm"
              style={{ fontFamily: "'Space Mono', monospace", background: "#E8A23D", color: "#0B1E3D" }}
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="px-6 py-3 rounded font-semibold text-sm border text-white"
              style={{ fontFamily: "'Space Mono', monospace", borderColor: "rgba(255,255,255,0.3)" }}
            >
              Contact Me
            </a>
          </div>

          {/* blueprint callouts pointing to identity */}
          <Callout label="Java · ML" style={{ top: "18%", right: "6%" }} />
          <Callout label="UI / UX" style={{ bottom: "10%", right: "14%" }} />
        </div>
      </header>

      {/* EXPERIENCE */}
      <section id="experience" className="max-w-5xl mx-auto px-6 py-20">
        <SectionHead index="01" title="Experience & Education" />
        <div className="border-l pl-8 space-y-10" style={{ borderColor: "rgba(16,19,25,0.15)" }}>
          <div className="relative">
            <span
              className="absolute -left-[38px] top-1 w-3 h-3 rounded-full border-2"
              style={{ background: "#F5F2EA", borderColor: "#4FBDBA" }}
            />
            <span className="text-[12px]" style={{ fontFamily: "'Space Mono', monospace", color: "#E8A23D" }}>
              JUN 2025 &ndash; JUL 2025
            </span>
            <h3 className="text-lg font-bold mt-1" style={{ fontFamily: "'Archivo', sans-serif" }}>
              Web Development Intern
            </h3>
            <p className="text-sm text-[#5B6168] mb-2">Astonish Infotech, Trichy</p>
            <ul className="list-disc list-inside text-[15px] text-[#3A4048] space-y-1">
              <li>Built responsive UI elements and dynamic layouts with HTML5 and CSS3.</li>
              <li>Mapped technical requirements to functional front-end components.</li>
            </ul>
          </div>

          <div className="relative">
            <span
              className="absolute -left-[38px] top-1 w-3 h-3 rounded-full border-2"
              style={{ background: "#F5F2EA", borderColor: "#4FBDBA" }}
            />
            <span className="text-[12px]" style={{ fontFamily: "'Space Mono', monospace", color: "#E8A23D" }}>
              2023 &ndash; 2027
            </span>
            <h3 className="text-lg font-bold mt-1 flex items-center gap-2" style={{ fontFamily: "'Archivo', sans-serif" }}>
              <GraduationCap size={18} /> B.Tech, Information Technology
            </h3>
            <p className="text-sm text-[#5B6168]">V.S.B. Engineering College, Karur &mdash; CGPA 8.13</p>
          </div>

          <div className="relative">
            <span
              className="absolute -left-[38px] top-1 w-3 h-3 rounded-full border-2"
              style={{ background: "#F5F2EA", borderColor: "#4FBDBA" }}
            />
            <span className="text-[12px]" style={{ fontFamily: "'Space Mono', monospace", color: "#E8A23D" }}>
              MAR 2023
            </span>
            <h3 className="text-lg font-bold mt-1" style={{ fontFamily: "'Archivo', sans-serif" }}>
              Higher Secondary Certificate &mdash; 83%
            </h3>
            <p className="text-sm text-[#5B6168]">St. Theresa&apos;s Matric Hr. Sec. School, Karur</p>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section id="work" className="max-w-5xl mx-auto px-6 py-20">
        <SectionHead index="02" title="Projects" />
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-lg border p-7 bg-white" style={{ borderColor: "rgba(16,19,25,0.12)" }}>
            <span className="text-[11px] uppercase tracking-wide" style={{ fontFamily: "'Space Mono', monospace", color: "#4FBDBA" }}>
              Machine Learning
            </span>
            <h3 className="text-xl font-bold mt-2 mb-3" style={{ fontFamily: "'Archivo', sans-serif" }}>
              Traffic Accident Analysis AI
            </h3>
            <p className="text-[15px] text-[#3A4048] mb-2">
              AI-powered system processing regional transit safety data to surface risk factors.
            </p>
            <p className="text-[15px] text-[#3A4048]">
              Pattern-identification algorithms locate high-density accident hotspots and generate
              predictive visualizations for road safety and infrastructure planning.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              <Chip>Python</Chip>
              <Chip>Machine Learning</Chip>
              <Chip>Data Analysis</Chip>
            </div>
          </div>

          <div className="rounded-lg border p-7 bg-white" style={{ borderColor: "rgba(16,19,25,0.12)" }}>
            <span className="text-[11px] uppercase tracking-wide" style={{ fontFamily: "'Space Mono', monospace", color: "#4FBDBA" }}>
              Big Data &middot; AI
            </span>
            <h3 className="text-xl font-bold mt-2 mb-3" style={{ fontFamily: "'Archivo', sans-serif" }}>
              Library GEN AI
            </h3>
            <p className="text-[15px] text-[#3A4048] mb-2">
              Combines Big Data concepts with generative frameworks to simplify academic literature research.
            </p>
            <p className="text-[15px] text-[#3A4048]">
              Smart semantic search and rapid document summarization for efficient library book management.
            </p>
            <div className="flex flex-wrap gap-2 mt-5">
              <Chip>Big Data</Chip>
              <Chip>AI</Chip>
              <Chip>Database Mgmt</Chip>
            </div>
          </div>
        </div>
      </section>

      {/* DESIGN */}
      <section id="design" className="max-w-5xl mx-auto px-6 py-20">
        <SectionHead index="03" title="Design Portfolio" />
        <div className="grid md:grid-cols-2 gap-6">
          <div className="rounded-lg overflow-hidden border bg-white" style={{ borderColor: "rgba(16,19,25,0.12)" }}>
            <div className="h-28 flex items-center justify-center" style={{ background: "linear-gradient(135deg,#0B1E3D,#4FBDBA)" }}>
              <span className="text-white font-bold" style={{ fontFamily: "'Archivo', sans-serif" }}>UI / UX</span>
            </div>
            <div className="p-6">
              <h3 className="font-bold mb-2" style={{ fontFamily: "'Archivo', sans-serif" }}>UI/UX Design Showcase</h3>
              <p className="text-[14px] text-[#5B6168]">
                High-fidelity wireframes, responsive interfaces, and user flows built for accessibility
                and performance.
              </p>
            </div>
          </div>
          <div className="rounded-lg overflow-hidden border bg-white" style={{ borderColor: "rgba(16,19,25,0.12)" }}>
            <div className="h-28 flex items-center justify-center" style={{ background: "linear-gradient(135deg,#E8A23D,#0B1E3D)" }}>
              <span className="text-white font-bold" style={{ fontFamily: "'Archivo', sans-serif" }}>GRAPHIC</span>
            </div>
            <div className="p-6">
              <h3 className="font-bold mb-2" style={{ fontFamily: "'Archivo', sans-serif" }}>Graphic Design Portfolio</h3>
              <p className="text-[14px] text-[#5B6168]">
                Posters, corporate banners, and branding materials using layout composition,
                typographic hierarchy, and color theory.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="max-w-5xl mx-auto px-6 py-20">
        <SectionHead index="04" title="Skills" />
        <div className="grid md:grid-cols-2 gap-8">
          {[
            ["Programming", ["Java"]],
            ["Web Technologies", ["HTML", "CSS"]],
            ["Design & Multimedia", ["UI/UX Design", "Graphic Design", "Wireframing", "Visual Identity"]],
            ["Frameworks & Concepts", ["Data Science", "Machine Learning Foundations"]],
            ["Developer Tools", ["Git", "GitHub"]],
            ["Languages", ["English"]],
          ].map(([label, items]) => (
            <div key={label}>
              <div className="text-[12px] mb-3" style={{ fontFamily: "'Space Mono', monospace", color: "#5B6168" }}>
                {label.toUpperCase()}
              </div>
              <div className="flex flex-wrap gap-2">
                {items.map((it) => (
                  <Chip key={it}>{it}</Chip>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CERTS */}
      <section className="max-w-5xl mx-auto px-6 py-20">
        <SectionHead index="05" title="Certifications" />
        <div className="divide-y" style={{ borderColor: "rgba(16,19,25,0.12)" }}>
          {[
            ["Programming in Java — Elite Certificate", "NPTEL"],
            ["Data Science for Engineers — Elite Certificate", "NPTEL"],
            ["Introduction to Machine Learning — Course Certification", "NPTEL"],
            ["Python Foundation Certification", "Infosys Springboard"],
          ].map(([name, issuer]) => (
            <div key={name} className="flex justify-between items-center py-4">
              <span className="text-[15px]">{name}</span>
              <span className="text-[12px]" style={{ fontFamily: "'Space Mono', monospace", color: "#4FBDBA" }}>
                {issuer}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* CONTACT */}
      <footer id="contact" className="relative" style={gridBg}>
        <div className="max-w-5xl mx-auto px-6 py-24">
          <h2 className="text-3xl md:text-4xl font-extrabold text-white mb-4" style={{ fontFamily: "'Archivo', sans-serif" }}>
            Let&apos;s build something.
          </h2>
          <p className="text-white/70 max-w-md mb-10">
            Open to internships and placement roles in software development, UI/UX, and design.
          </p>

          <div className="flex flex-wrap gap-4 mb-14">
            <a href={LINKS.mail} className="flex items-center gap-2 px-5 py-2.5 rounded border text-white text-sm" style={{ borderColor: "rgba(255,255,255,0.3)", fontFamily: "'Space Mono', monospace" }}>
              <Mail size={16} /> Email
            </a>
            <a href={LINKS.phone} className="flex items-center gap-2 px-5 py-2.5 rounded border text-white text-sm" style={{ borderColor: "rgba(255,255,255,0.3)", fontFamily: "'Space Mono', monospace" }}>
              <Phone size={16} /> Call
            </a>
            <a href={LINKS.github} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded border text-white text-sm" style={{ borderColor: "rgba(255,255,255,0.3)", fontFamily: "'Space Mono', monospace" }}>
              <Github size={16} /> GitHub <ArrowUpRight size={14} />
            </a>
            <a href={LINKS.linkedin} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded border text-white text-sm" style={{ borderColor: "rgba(255,255,255,0.3)", fontFamily: "'Space Mono', monospace" }}>
              <Linkedin size={16} /> LinkedIn <ArrowUpRight size={14} />
            </a>
            <a href={LINKS.leetcode} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-5 py-2.5 rounded border text-white text-sm" style={{ borderColor: "rgba(255,255,255,0.3)", fontFamily: "'Space Mono', monospace" }}>
              <Code2 size={16} /> LeetCode <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="flex flex-wrap justify-between items-center text-[12px] text-white/50" style={{ fontFamily: "'Space Mono', monospace" }}>
            <span className="flex items-center gap-1"><MapPin size={13} /> Karur, Tamil Nadu, India</span>
            <span>© 2026 Dharani Dharan S</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
