// components/ProjectCard.tsx
"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface Tag {
  name: string;
  icon: React.ReactNode;
}

interface ProjectCardProps {
  title: string;
  description: string;
  tags: Tag[];
  link: string;
}

export default function ProjectCard({
  title,
  description,
  tags,
  link,
}: ProjectCardProps) {
  return (
    <motion.a
      href={link}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ y: -4 }}
      transition={{ duration: 0.2 }}
      className="group relative block overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-8 backdrop-blur-xl transition-colors hover:border-emerald-500/30 hover:bg-white/10"
    >
      {/* Ambient Glow Effect */}
      <div className="absolute -right-20 -top-20 h-40 w-40 rounded-full bg-emerald-500/10 blur-3xl transition-all group-hover:bg-emerald-500/20" />
      
      <div className="relative z-10">
        {/* Header */}
        <div className="mb-6 flex items-start justify-between">
          <div>
            <h3 className="mb-2 text-2xl font-bold text-white group-hover:text-emerald-400 transition-colors">
              {title}
            </h3>
            <p className="max-w-lg text-neutral-400 leading-relaxed">
              {description}
            </p>
          </div>
          <div className="rounded-full border border-white/10 bg-white/5 p-2 transition-colors group-hover:border-emerald-500/30 group-hover:bg-emerald-500/10">
            <ExternalLink className="h-5 w-5 text-neutral-400 group-hover:text-emerald-400" />
          </div>
        </div>

        {/* Tech Stack Tags */}
        <div className="flex flex-wrap gap-3">
          {tags.map((tag) => (
            <span
              key={tag.name}
              className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-sm text-neutral-300 backdrop-blur-sm"
            >
              {tag.icon}
              {tag.name}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom Gradient Line */}
      <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-emerald-500/50 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
    </motion.a>
  );
}
