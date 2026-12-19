"use client";

import { motion } from "framer-motion";
import { Wrench, Cpu, Database, TerminalSquare, Bot } from "lucide-react";

type SkillLevel =
  | "Basic"
  | "Intermediate"
  | "Knowledgeable"
  | "Proficient"
  | "Highly Experienced";

type SkillItem = {
  name: string;
  color: string;
  width: number;
};

type SkillCategory = {
  title: string;
  subtitle?: string;
  icon: typeof Database;
  skills: SkillItem[];
};

function getSkillLevel(width: number): SkillLevel {
  if (width <= 20) return "Basic";
  if (width <= 40) return "Intermediate";
  if (width <= 60) return "Knowledgeable";
  if (width <= 80) return "Proficient";
  return "Highly Experienced";
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    title: "Database Administration",
    icon: Database,
    skills: [
      { name: "MySQL", color: "#00758f", width: 49 },
      { name: "Relational Design", color: "#f89820", width: 26 },
      { name: "SQL Querying", color: "#e44d26", width: 47 },
    ],
  },
  {
    title: "Linux & Systems",
    icon: TerminalSquare,
    skills: [
      { name: "Ubuntu Linux", color: "#E95420", width: 57 },
      { name: "Command Line (CLI)", color: "#38bdf8", width: 76 },
    ],
  },
  {
    title: "Computer Hardware",
    subtitle: "2 full system units built & set up",
    icon: Cpu,
    skills: [
      { name: "PC Assembly", color: "#a78bfa", width: 95 },
      { name: "Hardware Troubleshooting", color: "#c084fc", width: 69 },
    ],
  },
  {
    title: "AI & Emerging Tech",
    icon: Bot,
    skills: [
      { name: "Prompt Engineering", color: "#10b981", width: 96 },
      { name: "AI-Assisted Dev", color: "#8b5cf6", width: 87 },
      { name: "AI Workflows", color: "#3b82f6", width: 84 },
    ],
  },
  {
    title: "Tools & Productivity",
    icon: Wrench,
    skills: [
      { name: "Git & GitHub", color: "#F05032", width: 98 },
      { name: "Microsoft Office", color: "#2B579A", width: 64 },
    ],
  },
];

const badgeColors: Record<SkillLevel, string> = {
  Basic: "bg-[var(--color-text-muted)]/15 text-[var(--color-text-secondary)]",
  Intermediate: "bg-[var(--color-accent-tertiary)]/15 text-[var(--color-accent-tertiary)]",
  Knowledgeable: "bg-[var(--color-accent-primary)]/15 text-[var(--color-accent-primary)]",
  Proficient: "bg-[var(--color-accent-secondary)]/15 text-[var(--color-accent-secondary)]",
  "Highly Experienced": "bg-gradient-primary text-white",
};

export default function Skills() {
  const containerVariants: import("framer-motion").Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } },
  };

  const itemVariants: import("framer-motion").Variants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
  };

  return (
    <section id="skills" className="pt-6 pb-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="text-center mb-16">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--color-accent-primary)] text-sm uppercase tracking-wider mb-4">
              <Wrench size={16} />
              <span>Skills</span>
            </motion.div>
            <motion.h2 variants={itemVariants} className="font-heading font-bold text-4xl md:text-5xl">
              Core <span className="text-gradient-primary">Competencies</span>
            </motion.h2>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {SKILL_CATEGORIES.map((category) => (
              <motion.div
                key={category.title}
                variants={itemVariants}
                className="bg-[var(--color-bg-primary)] border border-[var(--color-glass-border)] rounded-2xl p-8"
              >
                <div className="flex items-start gap-3 mb-6 text-[var(--color-text-primary)]">
                  <category.icon size={24} className="text-[var(--color-accent-primary)] mt-0.5 shrink-0" />
                  <div>
                    <h3 className="font-heading font-bold text-xl">{category.title}</h3>
                    {category.subtitle && (
                      <p className="text-xs font-mono text-[var(--color-text-muted)] mt-1">
                        {category.subtitle}
                      </p>
                    )}
                  </div>
                </div>

                <div className="space-y-6">
                  {category.skills.map((skill) => {
                    const level = getSkillLevel(skill.width);
                    return (
                      <div key={skill.name} className="flex flex-col gap-2">
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 font-medium min-w-0">
                            <span
                              className="w-3 h-3 rounded-full block shrink-0"
                              style={{ backgroundColor: skill.color }}
                            />
                            <span className="truncate">{skill.name}</span>
                          </div>
                          <span
                            className={`text-xs px-2.5 py-1 rounded-full font-medium whitespace-nowrap shrink-0 ${badgeColors[level]}`}
                          >
                            {level}
                          </span>
                        </div>
                        <div className="flex items-center gap-2">
                          <div className="h-1.5 flex-1 bg-[var(--color-bg-surface-hover)] rounded-full overflow-hidden">
                            <motion.div
                              className="h-full bg-gradient-primary rounded-full"
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.width}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: "easeOut", delay: 0.2 }}
                            />
                          </div>
                          <span className="text-[11px] font-mono text-[var(--color-text-muted)] w-8 text-right shrink-0">
                            {skill.width}%
                          </span>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
