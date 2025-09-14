"use client";
import React from "react";

import { motion } from "framer-motion";

import { Github, Linkedin, Mail, Phone, Globe, ExternalLink, Server, Shield, Database, Code2 } from "lucide-react";

// ----------------------------
// Helper UI atoms (Tailwind)
// ----------------------------
const Container = ({ children }) => (
  <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>
);

const Section = ({ id, title, subtitle, children }) => (
  <section id={id} className="scroll-mt-24 py-16 sm:py-20">
    <Container>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.5 }}
        className="mb-8"
      >
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">{title}</h2>
        {subtitle && <p className="mt-2 text-muted-foreground text-sm sm:text-base text-gray-600">{subtitle}</p>}
      </motion.div>
      {children}
    </Container>
  </section>
);

const Card = ({ children }) => (
  <div className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-md dark:border-gray-800 dark:bg-zinc-900">
    {children}
  </div>
);

const Badge = ({ children }) => (
  <span className="inline-flex items-center rounded-full border border-gray-200 bg-gray-50 px-3 py-1 text-xs font-medium text-gray-700 dark:border-zinc-700 dark:bg-zinc-800 dark:text-zinc-200">
    {children}
  </span>
);

const Pill = ({ children }) => (
  <span className="rounded-full bg-black/5 px-3 py-1 text-xs dark:bg-white/10">{children}</span>
);

// ----------------------------
// Navbar
// ----------------------------
const Nav = () => {
  const items = [
    { href: "#home", label: "Home" },
    { href: "#about", label: "About" },
    { href: "#projects", label: "Projects" },
    { href: "#skills", label: "Skills" },
    { href: "#contact", label: "Contact" },
  ];

  return (
    <div className="sticky top-0 z-50 w-full border-b border-gray-200 bg-white/70 backdrop-blur-md dark:border-zinc-800 dark:bg-zinc-950/70">
      <Container>
        <div className="flex h-16 items-center justify-between gap-4">
          <a href="#home" className="font-semibold tracking-tight">Zabha</a>
          <nav className="hidden gap-2 sm:flex">
            {items.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-full px-4 py-2 text-sm text-gray-700 transition hover:bg-gray-100 hover:text-gray-900 dark:text-zinc-200 dark:hover:bg-zinc-800"
              >
                {item.label}
              </a>
            ))}
          </nav>
          <div className="flex items-center gap-2">
            <a href="https://github.com/zabha5" target="_blank" rel="noreferrer" className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-zinc-800">
              <Github className="h-5 w-5" />
            </a>
            <a href="https://linkedin.com/in/YourProfile" target="_blank" rel="noreferrer" className="rounded-full p-2 hover:bg-gray-100 dark:hover:bg-zinc-800">
              <Linkedin className="h-5 w-5" />
            </a>
          </div>
        </div>
      </Container>
    </div>
  );
};

// ----------------------------
// Header / Home
// ----------------------------
const Header = () => (
  <header id="home" className="relative overflow-hidden">
    <div className="pointer-events-none absolute inset-0 -z-10">
      <div className="absolute -left-1/2 top-[-10%] h-[40rem] w-[120rem] rotate-12 bg-gradient-to-r from-indigo-500/10 via-sky-400/10 to-emerald-400/10 blur-3xl" />
    </div>
    <Container>
      <div className="flex min-h-[64vh] flex-col items-start justify-center py-16 sm:py-24">
        <motion.h1
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-3xl sm:text-5xl font-extrabold tracking-tight"
        >
          Hi, I’m <span className="bg-gradient-to-r from-indigo-600 via-sky-500 to-emerald-500 bg-clip-text text-transparent">Zabha</span> 👋
        </motion.h1>
        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mt-4 max-w-2xl text-base leading-relaxed text-gray-600 dark:text-zinc-300"
        >
          I’m a passionate learner in <strong>Software Development</strong> and <strong>IT/Cybersecurity</strong>.
          I love building practical systems and exploring network security labs.
          Currently, I’m working on <strong>WatchEarner</strong> and <strong>school management systems</strong>.
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="mt-6 flex flex-wrap items-center gap-3"
        >
          <a href="#projects" className="rounded-2xl bg-black px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 dark:bg-white dark:text-black">
            View Projects
          </a>
          <a href="#contact" className="rounded-2xl border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-800 transition hover:bg-gray-100 dark:border-zinc-700 dark:text-zinc-100 dark:hover:bg-zinc-800">
            Contact Me
          </a>
          <div className="flex items-center gap-2">
            <Pill>Next.js</Pill>
            <Pill>Node.js</Pill>
            <Pill>MongoDB</Pill>
          </div>
        </motion.div>
      </div>
    </Container>
  </header>
);

// ----------------------------
// About
// ----------------------------
const About = () => (
  <Section
    id="about"
    title="About Me"
    subtitle="My journey, focus, and goals"
  >
    <div className="grid gap-6 md:grid-cols-4">
      <Card>
        <div className="p-6 md:col-span-3">
          <p className="text-sm leading-relaxed text-gray-700 dark:text-zinc-300">
            I’m an aspiring software developer and IT enthusiast from Rwanda. I started my journey in high school studying software development and I’ve continued to grow by building real projects and experimenting with security labs.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-zinc-300">
            Right now, I’m focusing on mastering <strong>Software Development</strong> (Next.js, Node.js, MongoDB) while preparing for an IT degree at university, where I’ll dive deeper into networking, cybersecurity, and system administration.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-gray-700 dark:text-zinc-300">
            My goal is to combine both skills to build secure and scalable applications.
          </p>
        </div>
      </Card>
      <div className="md:col-span-2 grid gap-4">
        <Card>
          <div className="flex items-start gap-3 p-5">
            <div className="rounded-xl bg-indigo-50 p-2 dark:bg-indigo-900/20">
              <Code2 className="h-5 w-5 text-indigo-600" />
            </div>
            <div>
              <h4 className="font-semibold">Builder</h4>
              <p className="mt-1 text-sm text-gray-600 dark:text-zinc-400">WatchEarner, school systems, and hands-on demos.</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-start gap-3 p-5">
            <div className="rounded-xl bg-emerald-50 p-2 dark:bg-emerald-900/20">
              <Shield className="h-5 w-5 text-emerald-600" />
            </div>
            <div>
              <h4 className="font-semibold">Security Curious</h4>
              <p className="mt-1 text-sm text-gray-600 dark:text-zinc-400">pfSense labs, Nmap, Gobuster, and monitoring with Splunk.</p>
            </div>
          </div>
        </Card>
        <Card>
          <div className="flex items-start gap-3 p-5">
            <div className="rounded-xl bg-sky-50 p-2 dark:bg-sky-900/20">
              <Server className="h-5 w-5 text-sky-600" />
            </div>
            <div>
              <h4 className="font-semibold">Systems Mindset</h4>
              <p className="mt-1 text-sm text-gray-600 dark:text-zinc-400">Linux, networking basics, and cloud-first deployments.</p>
            </div>
          </div>
        </Card>
      </div>
    </div>
  </Section>
);

// ----------------------------
// Projects
// ----------------------------
const Projects = () => (
  <Section id="projects" title="Projects" subtitle="A few things I’m building and learning with">
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {/* Project 1 */}
      <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.4 }}>
        <Card>
          <div className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">WatchEarner (MVP)</h3>
              <Badge>Next.js • Node • MongoDB</Badge>
            </div>
            <p className="mt-2 text-sm text-gray-600 dark:text-zinc-400">
              Platform where users watch short videos to earn rewards. Includes user dashboard, referrals, and payments.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="#" className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4">
                <ExternalLink className="h-4 w-4" /> Live Demo
              </a>
              <a href="#" className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Project 2 */}
      <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
        <Card>
          <div className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">School Mgmt & Permission</h3>
              <Badge>Laravel • PostgreSQL</Badge>
            </div>
            <p className="mt-2 text-sm text-gray-600 dark:text-zinc-400">
              App for managing student permissions, visits, and records with role-based access.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="#" className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Project 3 */}
      <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
        <Card>
          <div className="p-5">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold">Network Security Lab</h3>
              <Badge>pfSense • Splunk</Badge>
            </div>
            <p className="mt-2 text-sm text-gray-600 dark:text-zinc-400">
              Home lab using pfSense, Security Onion, and Splunk. Includes pentesting notes (Nmap, Gobuster) and detections.
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href="#" className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4">
                <Globe className="h-4 w-4" /> Write-up
              </a>
              <a href="#" className="inline-flex items-center gap-1 text-sm font-medium underline underline-offset-4">
                <Github className="h-4 w-4" /> GitHub
              </a>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  </Section>
);

// ----------------------------
// Skills
// ----------------------------
const Skills = () => (
  <Section id="skills" title="Skills" subtitle="Languages, frameworks, databases, and tools">
    <Card>
      <div className="p-6">
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <h4 className="font-semibold">Languages</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge>JavaScript (ES6+)</Badge>
              <Badge>PHP</Badge>
              <Badge>Python (basics)</Badge>
              <Badge>SQL</Badge>
            </div>
          </div>
          <div>
            <h4 className="font-semibold">Frameworks</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge>Next.js</Badge>
              <Badge>Node.js + Express</Badge>
              <Badge>Tailwind CSS</Badge>
              <Badge>Laravel</Badge>
            </div>
          </div>
          <div>
            <h4 className="font-semibold">Databases</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge>MongoDB</Badge>
              <Badge>PostgreSQL</Badge>
              <Badge>MySQL</Badge>
            </div>
          </div>
          <div>
            <h4 className="font-semibold">Tools & Platforms</h4>
            <div className="mt-3 flex flex-wrap gap-2">
              <Badge>Git/GitHub</Badge>
              <Badge>pfSense</Badge>
              <Badge>Cisco PT</Badge>
              <Badge>TryHackMe</Badge>
              <Badge>Splunk</Badge>
              <Badge>Wireshark</Badge>
            </div>
          </div>
        </div>
      </div>
    </Card>
  </Section>
);

// ----------------------------
// Contact
// ----------------------------
const Contact = () => (
  <Section id="contact" title="Contact" subtitle="Let’s connect and build something great">
    <Card>
      <div className="p-6">
        <div className="grid gap-6 md:grid-cols-2">
          <div className="space-y-3">
            <a href="mailto:mbarushimanae77@gmail.com" className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:bg-gray-50 dark:border-zinc-800 dark:hover:bg-zinc-900">
              <Mail className="h-5 w-5" />
              <span>mbarushimanae77@gmail.com</span>
            </a>
            <div className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 dark:border-zinc-800">
              <Phone className="h-5 w-5" />
              <div className="space-y-0.5">
                <p>+250 739 051 419</p>
                <p>+250 795 227 114</p>
              </div>
            </div>
            <a href="https://github.com/YourUsername" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:bg-gray-50 dark:border-zinc-800 dark:hover:bg-zinc-900">
              <Github className="h-5 w-5" />
              <span>github.com/YourUsername</span>
            </a>
            <a href="https://linkedin.com/in/YourProfile" target="_blank" rel="noreferrer" className="flex items-center gap-3 rounded-xl border border-gray-200 p-4 transition hover:bg-gray-50 dark:border-zinc-800 dark:hover:bg-zinc-900">
              <Linkedin className="h-5 w-5" />
              <span>linkedin.com/in/YourProfile</span>
            </a>
          </div>
          <div>
            <form onSubmit={(e) => e.preventDefault()} className="space-y-3">
              <div>
                <label className="mb-1 block text-sm font-medium">Name</label>
                <input className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-black dark:border-zinc-700 dark:bg-zinc-900" placeholder="Your name" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Email</label>
                <input type="email" className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-black dark:border-zinc-700 dark:bg-zinc-900" placeholder="you@example.com" />
              </div>
              <div>
                <label className="mb-1 block text-sm font-medium">Message</label>
                <textarea rows={4} className="w-full rounded-xl border border-gray-300 bg-white px-3 py-2 text-sm outline-none transition focus:ring-2 focus:ring-black dark:border-zinc-700 dark:bg-zinc-900" placeholder="Say hello..." />
              </div>
              <button className="w-full rounded-2xl bg-black px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:opacity-90 dark:bg-white dark:text-black">
                Send
              </button>
              <p className="text-xs text-gray-500">(Demo only – wire this form to your email service or backend.)</p>
            </form>
          </div>
        </div>
      </div>
    </Card>
  </Section>
);

// ----------------------------
// Footer
// ----------------------------
const Footer = () => (
  <footer className="border-t border-gray-200 py-10 text-sm text-gray-600 dark:border-zinc-800 dark:text-zinc-400">
    <Container>
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p>© {new Date().getFullYear()} Zabha. All rights reserved.</p>
        <div className="flex flex-wrap items-center gap-3">
          <Badge>Rwanda</Badge>
          <Badge>Open to opportunities</Badge>
        </div>
      </div>
    </Container>
  </footer>
);

// ----------------------------
// Page (default export)
// ----------------------------
export default function Portfolio() {
  React.useEffect(() => {
    // Smooth scroll for in-page anchors
    const onClick = (e) => {
      const target = e.target.closest('a[href^="#"]');
      if (!target) return;
      const id = target.getAttribute('href');
      const el = document.querySelector(id);
      if (el) {
        e.preventDefault();
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        history.replaceState(null, '', id);
      }
    };
    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

  return (
    <div className="min-h-screen bg-white text-gray-900 antialiased dark:bg-zinc-950 dark:text-zinc-50">
      <Nav />
      <Header />
      <About />
      <Projects />
      <Skills />
      <Contact />
      <Footer />
    </div>
  );
}
