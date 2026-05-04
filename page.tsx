// app/page.tsx
"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { Github, Linkedin, Mail, ExternalLink, Code2, Database, Bot } from "lucide-react";
import ProjectCard from "@/components/ProjectCard";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15, delayChildren: 0.2 },
  },
};

export default function Home() {
  return (
    <main className="min-h-screen bg-neutral-950 text-neutral-100 selection:bg-emerald-500/30">
      {/* Hero Section */}
      <section className="relative flex min-h-[90vh] flex-col items-center justify-center px-6 pt-20">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={staggerContainer}
          className="flex flex-col items-center text-center"
        >
          {/* Profile Photo */}
          <motion.div
            variants={fadeInUp}
            className="relative mb-8 h-32 w-32 overflow-hidden rounded-full ring-2 ring-emerald-500/20 ring-offset-4 ring-offset-neutral-950"
          >
            <Image
              src="/profile.jpg"
              alt="Yasir - Full Stack Developer"
              fill
              className="object-cover"
              priority
              sizes="128px"
            />
          </motion.div>

          {/* Name */}
          <motion.h1
            variants={fadeInUp}
            className="mb-4 text-5xl font-bold tracking-tight sm:text-7xl"
          >
            Yasir
          </motion.h1>

          {/* Sub-headline */}
          <motion.p
            variants={fadeInUp}
            className="max-w-2xl text-lg text-neutral-400 sm:text-xl"
          >
            Building <span className="font-semibold text-emerald-400">Therekk</span> — 
            crafting high-performance digital experiences with modern web technologies.
          </motion.p>

          {/* CTA */}
          <motion.div variants={fadeInUp} className="mt-8 flex gap-4">
            <a
              href="#projects"
              className="rounded-full bg-emerald-500 px-6 py-3 text-sm font-medium text-neutral-950 transition-colors hover:bg-emerald-400"
            >
              View Projects
            </a>
            <a
              href="#contact"
              className="rounded-full border border-neutral-700 px-6 py-3 text-sm font-medium transition-colors hover:border-neutral-500 hover:bg-neutral-900"
            >
              Get in Touch
            </a>
          </motion.div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.5, duration: 0.8, repeat: Infinity, repeatType: "reverse" }}
          className="absolute bottom-10"
        >
          <div className="h-10 w-6 rounded-full border-2 border-neutral-700 p-1">
            <div className="h-2 w-full rounded-full bg-emerald-500" />
          </div>
        </motion.div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="px-6 py-24">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={staggerContainer}
          className="mx-auto max-w-4xl"
        >
          <motion.h2
            variants={fadeInUp}
            className="mb-12 text-center text-3xl font-bold sm:text-4xl"
          >
            Featured Work
          </motion.h2>

          {/* Therekk Project Card */}
          <motion.div variants={fadeInUp}>
            <ProjectCard
              title="Therekk"
              description="A robust platform leveraging real-time databases and automated messaging systems to streamline workflows and enhance user engagement."
              tags={[
                { name: "Next.js", icon: <Code2 className="h-4 w-4" /> },
                { name: "Supabase", icon: <Database className="h-4 w-4" /> },
                { name: "Telegram API", icon: <Bot className="h-4 w-4" /> },
              ]}
              link="https://therekk.com"
            />
          </motion.div>
        </motion.div>
      </section>

      {/* Contact / Footer Section */}
      <footer id="contact" className="border-t border-neutral-800 px-6 py-16">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
          variants={staggerContainer}
          className="mx-auto max-w-4xl text-center"
        >
          <motion.h2
            variants={fadeInUp}
            className="mb-4 text-2xl font-bold sm:text-3xl"
          >
            Let's Connect
          </motion.h2>
          
          <motion.p variants={fadeInUp} className="mb-8 text-neutral-400">
            Open to collaborations and new opportunities.
          </motion.p>

          <motion.div
            variants={fadeInUp}
            className="flex items-center justify-center gap-6"
          >
            <a
              href="https://github.com/yasir"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full border border-neutral-800 px-5 py-2.5 transition-all hover:border-emerald-500/50 hover:bg-emerald-500/10"
            >
              <Github className="h-5 w-5 text-neutral-400 group-hover:text-emerald-400" />
              <span className="text-sm font-medium">GitHub</span>
            </a>

            <a
              href="https://linkedin.com/in/yasir"
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-2 rounded-full border border-neutral-800 px-5 py-2.5 transition-all hover:border-emerald-500/50 hover:bg-emerald-500/10"
            >
              <Linkedin className="h-5 w-5 text-neutral-400 group-hover:text-emerald-400" />
              <span className="text-sm font-medium">LinkedIn</span>
            </a>

            <a
              href="mailto:yasir@therekk.com"
              className="group flex items-center gap-2 rounded-full border border-neutral-800 px-5 py-2.5 transition-all hover:border-emerald-500/50 hover:bg-emerald-500/10"
            >
              <Mail className="h-5 w-5 text-neutral-400 group-hover:text-emerald-400" />
              <span className="text-sm font-medium">Email</span>
            </a>
          </motion.div>

          <motion.p
            variants={fadeInUp}
            className="mt-12 text-sm text-neutral-600"
          >
            © {new Date().getFullYear()} Yasir. All rights reserved.
          </motion.p>
        </motion.div>
      </footer>
    </main>
  );
}
