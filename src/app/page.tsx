"use client";

import { Mail, ExternalLink, Code2, Palette, Globe, Cpu, Code, User, Send, Terminal, Download } from "lucide-react";
import Image from "next/image";
import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-100px" },
  transition: { duration: 0.6, ease: "easeOut" }
};

const staggerContainer = {
  initial: {},
  whileInView: { transition: { staggerChildren: 0.1 } },
  viewport: { once: true, margin: "-100px" }
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.9 },
  whileInView: { opacity: 1, scale: 1 },
  viewport: { once: true, margin: "-50px" },
  transition: { duration: 0.5, ease: "easeOut" }
};

export default function Home() {
  const projects = [
    {
      title: "Nirvee Visa & Immigration",
      description: "A professional immigration consultancy website built with Astro. Features include visa assessment tools, document checklists, and appointment booking for seamless client onboarding.",
      tags: ["Astro", "JavaScript", "Tailwind CSS"],
      link: "https://www.nirveevisa.com/",
      image: "/immigration.png"
    },
    {
      title: "Digital Marketing Website",
      description: "Award-winning digital marketing agency. Strategic digital marketing that drives real results, helping ambitious brands scale their online presence.",
      tags: ["React", "TypeScript", "Tailwind CSS"],
      link: "https://dasandco.lovable.app/",
      image: "/digital.png"
    },
    {
      title: "Online Food Ordering",
      description: "Authentic European cuisine with a modern twist. A web-based platform for restaurant menu browsing, table reservations, and online ordering.",
      tags: ["React.js", "Node.js", "MongoDB"],
      link: "https://thehoreo.vercel.app/home",
      image: "/onlinefood.png"
    },
    {
      title: "Construction Site",
      description: "Pioneers in innovative construction solutions, delivering excellence in every project. Building with strength, building with trust.",
      tags: ["React.js", "Node.js", "MongoDB"],
      link: "https://solidcore-lake.vercel.app/",
      image: "/construction.png"
    }
  ];

  const skills = [
    { name: "Frontend", icon: Code2, items: ["HTML", "CSS", "JavaScript", "React.js", "Next.js"] },
    { name: "Backend", icon: Cpu, items: ["Node.js", "Express", "Java", "Python", "SQL"] },
    { name: "Tools", icon: Terminal, items: ["Git", "VS Code", "Figma", "Eclipse", "Jira"] },
    { name: "DevOps", icon: Globe, items: ["Docker", "AWS", "CI/CD", "Vercel", "Azure"] }
  ];

  const experiences = [
    {
      title: "Payment Processing Associate (IT Support)",
      company: "AB startsand",
      period: "2026 January - 2026 Feb",
      description: "Processed digital payments with high accuracy. Provided basic IT support and resolved system issues. Monitored transactions and handled processing errors. Maintained data accuracy, security, and proper records."
    },
    {
      title: "Intern Software Engineer",
      company: "Amerck",
      period: "2025 April - 2025 November",
      description: "Experienced in web development with strong skills in QA testing and staging deployments. I also bring solid business analysis expertise and confident client-handling abilities."
    },
    {
      title: "Freelance Designer",
      company: "Self-Employed",
      period: "2025 - present",
      description: "Worked with diverse clients to create unique brand identities and websites. Managed projects from concept to deployment."
    }
  ];

  const education = {
    degree: "BSC(Hons) Degree",
    school: "SLIIT - Sri Lankan Institute of Information Technology",
    period: "2022 - present",
    description: "Specialized in Information Technology."
  };

  return (
    <div className="flex flex-col flex-1 relative">
      {/* Animated gradient background */}
      <div className="fixed inset-0 -z-10">
        <div className="absolute inset-0 bg-background" />
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-accent/20 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '4s' }} />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent/15 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '6s', animationDelay: '1s' }} />
          <div className="absolute top-1/2 left-1/2 w-72 h-72 bg-accent/10 rounded-full blur-3xl animate-pulse" style={{ animationDuration: '5s', animationDelay: '2s' }} />
        </div>
      </div>
      <div className="relative z-10">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-card">
        <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <span className="text-background font-bold text-sm">//</span>
            </div>
            <span className="font-semibold text-lg">Portfolio</span>
          </div>
          <div className="hidden md:flex items-center gap-8">
            <a href="#about" className="text-foreground/70 hover:text-accent transition-colors">About</a>
            <a href="#projects" className="text-foreground/70 hover:text-accent transition-colors">Projects</a>
            <a href="#skills" className="text-foreground/70 hover:text-accent transition-colors">Skills</a>
            <a href="#resume" className="text-foreground/70 hover:text-accent transition-colors">Resume</a>
            <a href="#contact" className="text-foreground/70 hover:text-accent transition-colors">Contact</a>
          </div>
          <a href="#contact" className="px-4 py-2 bg-accent text-background font-medium rounded-lg hover:bg-accent-dark transition-colors">
            Let&apos;s Talk
          </a>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center pt-20">
        <motion.div className="max-w-6xl mx-auto px-6 py-20 text-center" {...fadeInUp}>
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full mb-8">
            <span className="w-2 h-2 bg-accent rounded-full animate-pulse"></span>
            <span className="text-sm text-foreground/80">Available for work</span>
          </div>
          <h1 className="text-5xl md:text-7xl font-bold mb-6 leading-tight">
            Building <span className="text-accent">digital</span> experiences
            <br /> that matter
          </h1>
          <p className="text-xl text-foreground/70 max-w-2xl mx-auto mb-10">
            Full-stack developer and designer crafting beautiful, performant web applications
            with modern technologies and thoughtful user experiences.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="#projects" className="px-8 py-4 bg-accent text-background font-semibold rounded-lg hover:bg-accent-dark transition-colors">
              View Projects
            </a>
            <a href="#contact" className="px-8 py-4 border border-card-hover text-foreground font-semibold rounded-lg hover:bg-card transition-colors">
              Get in Touch
            </a>
          </div>
          <div className="flex items-center justify-center gap-6 mt-12">
            <a href="#" className="text-foreground/50 hover:text-accent transition-colors">
              <Code size={24} />
            </a>
            <a href="#" className="text-foreground/50 hover:text-accent transition-colors">
              <Send size={24} />
            </a>
            <a href="#" className="text-foreground/50 hover:text-accent transition-colors">
              <Mail size={24} />
            </a>
          </div>
        </motion.div>
      </section>

      {/* About Section */}
      <section id="about" className="py-24 bg-card/30">
        <motion.div className="max-w-6xl mx-auto px-6" {...fadeInUp}>
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div {...fadeInUp}>
              <h2 className="text-accent font-semibold mb-2 flex items-center gap-2">
                <span className="text-2xl">👋</span> Hello, I&apos;m Jawa<span className="animate-pulse text-accent">|</span>
              </h2>
              <p className="text-xl md:text-2xl text-foreground/70 mb-6 italic">
                &quot;Where imagination meets Dev + AI to create immersive digital worlds.&quot;
              </p>
              <p className="text-foreground/70 mb-6 leading-relaxed">
                A passionate creative professional dedicated to crafting unique digital solutions. My journey began with a curiosity for how things work, leading me to master the art of web development and design.
              </p>
              <p className="text-foreground/70 mb-8 leading-relaxed">
                I specialize in building clean, responsive, and user-friendly websites. I am constantly learning new technologies to stay ahead of the curve and deliver the best possible results for my clients.
              </p>
             
            </motion.div>
            <motion.div className="relative" {...fadeInUp} transition={{ delay: 0.2 }}>
              <div className="aspect-square bg-card rounded-2xl p-8 flex items-center justify-center">
                <div className="w-32 h-32 bg-accent/20 rounded-full flex items-center justify-center">
                  <div className="w-24 h-24 bg-accent/40 rounded-full flex items-center justify-center">
                    <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center">
                      <span className="text-2xl font-bold text-background">JD</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-accent font-semibold mb-2">Projects</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Featured Work</h3>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              A selection of projects that showcase my skills and passion for building great products.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <div key={index} className="group bg-card rounded-xl p-6 hover:bg-card-hover transition-all duration-300 border border-transparent hover:border-accent/20">
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="block relative h-48 rounded-lg mb-6 overflow-hidden">
                  <Image
                    src={project.image}
                    alt={project.title}
                    fill
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </a>
                <h4 className="text-xl font-semibold mb-2">{project.title}</h4>
                <p className="text-foreground/60 mb-4 text-sm">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag, tagIndex) => (
                    <span key={tagIndex} className="px-3 py-1 bg-background/50 text-xs rounded-full text-accent font-medium border border-accent/30">
                      {tag}
                    </span>
                  ))}
                </div>
                <a href={project.link} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 text-accent hover:text-accent-dark transition-colors text-sm font-medium">
                  View Project <ExternalLink size={16} />
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-24 bg-card/30">
        <div className="max-w-6xl mx-auto px-6">
          <div className="text-center mb-16">
            <h2 className="text-accent font-semibold mb-2">Skills</h2>
            <h3 className="text-3xl md:text-4xl font-bold mb-4">Tech Stack</h3>
            <p className="text-foreground/70 max-w-2xl mx-auto">
              Technologies and tools I use to bring ideas to life.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skill, index) => (
              <div key={index} className="bg-card rounded-xl p-6 hover:bg-card-hover transition-all duration-300 group">
                <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center mb-4 group-hover:bg-accent/20 transition-colors">
                  <skill.icon className="text-accent" size={24} />
                </div>
                <h4 className="text-lg font-semibold mb-3">{skill.name}</h4>
                <ul className="space-y-2">
                  {skill.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="text-foreground/60 text-sm">{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section id="resume" className="py-24">
        <motion.div className="max-w-6xl mx-auto px-6" {...fadeInUp}>
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wider">RESUME</h2>
              <div className="w-24 h-1 bg-accent mt-3"></div>
            </div>
            <a href="/JudeJawakker_CV.pdf" download className="inline-flex items-center gap-2 px-6 py-3 bg-accent text-background font-semibold rounded hover:bg-accent-dark transition-colors">
              <Download size={20} />
              Download PDF
            </a>
          </div>
          <motion.div className="relative pl-8 border-l-2 border-card-hover space-y-12" {...staggerContainer}>
            {experiences.map((exp, index) => (
              <motion.div key={index} {...fadeInUp} className="relative">
                <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-accent"></div>
                <h4 className="text-xl font-semibold mb-1">{exp.title}</h4>
                <p className="text-accent text-sm font-medium mb-2">{exp.company} | {exp.period}</p>
                <p className="text-foreground/70">{exp.description}</p>
              </motion.div>
            ))}
            <motion.div {...fadeInUp} className="relative">
              <div className="absolute -left-[41px] top-1 w-5 h-5 rounded-full bg-card-hover border-2 border-accent"></div>
              <h4 className="text-xl font-semibold mb-1">{education.degree}</h4>
              <p className="text-accent text-sm font-medium mb-2">{education.school} | {education.period}</p>
              <p className="text-foreground/70">{education.description}</p>
            </motion.div>
          </motion.div>
        </motion.div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24">
        <motion.div className="max-w-2xl mx-auto px-6" {...fadeInUp}>
          <div className="text-center mb-12">
            <h2 className="text-4xl md:text-5xl font-bold uppercase tracking-wider">Get In Touch</h2>
            <div className="w-24 h-1 bg-accent mt-3 mx-auto"></div>
            <p className="text-foreground/70 mt-6 max-w-xl mx-auto">
              Have a project in mind or just want to say hi? I&apos;d love to hear from you.
            </p>
          </div>
          <form className="space-y-6">
            <div>
              <input
                type="text"
                placeholder="Your Name"
                className="w-full px-6 py-4 bg-black border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Your Email"
                className="w-full px-6 py-4 bg-black border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent transition-colors"
              />
            </div>
            <div>
              <textarea
                placeholder="Your Message"
                rows={5}
                className="w-full px-6 py-4 bg-black border border-white/20 text-foreground placeholder-foreground/50 focus:outline-none focus:border-accent transition-colors resize-none"
              />
            </div>
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="px-12 py-4 bg-accent text-background font-bold uppercase tracking-wider hover:bg-accent-dark transition-colors shadow-[0_0_20px_rgba(74,222,128,0.3)] hover:shadow-[0_0_30px_rgba(74,222,128,0.5)]"
            >
              Send Message
            </motion.button>
          </form>
        </motion.div>
      </section>

      {/* Footer */}
      <footer className="py-8 border-t border-card">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-accent rounded-md flex items-center justify-center">
              <span className="text-background font-bold text-xs">//</span>
            </div>
            <span className="font-semibold">Portfolio</span>
          </div>
          <p className="text-foreground/50 text-sm">
            2026 All rights reserved. Built with Next.js & Tailwind CSS.
          </p>
        </div>
      </footer>
      </div>
    </div>
  );
}
