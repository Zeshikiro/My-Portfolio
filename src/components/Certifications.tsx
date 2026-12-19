"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";
import Image from "next/image";
import { Award, ChevronDown, Code, HeartHandshake, Shield, Building2, Calendar, ZoomIn, X, type LucideIcon } from "lucide-react";

type Cert = {
  id: string;
  title: string;
  org: string;
  date: string;
  desc: string;
  image: string;
};

type CertCategory = {
  id: string;
  title: string;
  icon: LucideIcon;
  certs: Cert[];
};

const CERT_CATEGORIES: CertCategory[] = [
  {
    id: "technical",
    title: "Technical & Programming",
    icon: Code,
    certs: [
      {
        id: "sololearn-sql-intermediate",
        title: "SQL Intermediate",
        org: "Sololearn",
        date: "October 5, 2026",
        desc: "Successfully completed the course by demonstrating theoretical and practical understanding of SQL Intermediate.",
        image: "/Photos/sql_intermediate.jpg",
      },
      {
        id: "sololearn-data-analytics-ai",
        title: "Data Analytics with AI",
        org: "Sololearn",
        date: "September 21, 2026",
        desc: "Successfully completed the course by demonstrating theoretical and practical understanding of Data Analytics with AI.",
        image: "/Photos/data analytics with ai.jpg",
      },
      {
        id: "sololearn-sql",
        title: "Introduction to SQL",
        org: "Sololearn",
        date: "October 5, 2024",
        desc: "Successfully completed the course by demonstrating theoretical and practical understanding of Introduction to SQL.",
        image: "/Photos/sololearn-sql.png",
      },
      {
        id: "sololearn-java",
        title: "Introduction to Java",
        org: "Sololearn",
        date: "September 25, 2024",
        desc: "Successfully completed the course by demonstrating theoretical and practical understanding of Introduction to Java.",
        image: "/Photos/sololearn-java.png",
      },
      {
        id: "google-workspace",
        title: "Google Workspace",
        org: "DICT Pampanga",
        date: "August 11, 2026",
        desc: "Successfully participated in the three-hour ICT Skills Training on Google Workspace conducted by the ICT Literacy and Competency Development Bureau.",
        image: "/Photos/Google-WorkSpace.jpeg",
      },
      {
        id: "game-dev",
        title: "Press Start: Game Development",
        org: "DICT",
        date: "2026",
        desc: "Participated in the Press Start: Game Development course covering fundamental concepts of game design and development.",
        image: "/Photos/Press_Start_GameDevelopment.jpeg",
      },
      {
        id: "psite",
        title: "IRCITE Participation Award",
        org: "PSITE",
        date: "2026",
        desc: "Awarded for active participation in the International Research Conference on Information Technology Education (IRCITE).",
        image: "/Photos/PSITE_ITMarketing.png",
      },
    ],
  },
  {
    id: "leadership",
    title: "Leadership & Civic Engagement",
    icon: HeartHandshake,
    certs: [
      {
        id: "kkdt",
        title: "Kabataan Kontra Droga at Terorismo (KKDT)",
        org: "PNP Angeles City Mobile Force Company",
        date: "May 9, 2023",
        desc: "Participated in the KKDT civic leadership program promoting a drug-free and peaceful society, demonstrating dedication to community service and youth advocacy.",
        image: "/Photos/(kkdt)Leadership Cert.png",
      },
    ],
  },
  {
    id: "military",
    title: "Military Training & ROTC",
    icon: Shield,
    certs: [
      {
        id: "basic-rotc",
        title: "Basic ROTC Certificate of Graduation",
        org: "ROTC",
        date: "2024",
        desc: "Completed the basic ROTC cadet training.",
        image: "/Photos/basic_cadet.png",
      },
      {
        id: "rotc",
        title: "Advanced ROTC",
        org: "ROTC",
        date: "2025",
        desc: "Participated in Advanced ROTC.",
        image: "/Photos/ROTC cert.png",
      },
      {
        id: "rsct",
        title: "RSCT",
        org: "ROTC",
        date: "2025",
        desc: "Regional Summer Camp Training.",
        image: "/Photos/rsct-arapt.png",
      }
    ],
  },
];

export default function Certifications() {
  const [openCategory, setOpenCategory] = useState<string>("");
  const [selectedCert, setSelectedCert] = useState<Cert | null>(null);

  useEffect(() => {
    if (!selectedCert) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedCert(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [selectedCert]);

  const containerVariants: import("framer-motion").Variants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.15 } },
  };

  const itemVariants: import("framer-motion").Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" as const } },
  };

  return (
    <section id="certifications" className="pt-6 pb-16">
      <div className="container mx-auto px-6 max-w-6xl">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
        >
          <div className="text-center mb-16">
            <motion.div variants={itemVariants} className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full border border-[var(--color-accent-primary)] text-sm uppercase tracking-wider mb-4">
              <Award size={16} />
              <span>Certifications</span>
            </motion.div>
            <motion.h2 variants={itemVariants} className="font-heading font-bold text-4xl md:text-5xl">
              Certificates &amp; <span className="text-gradient-primary">Achievements</span>
            </motion.h2>
          </div>

          <div className="space-y-4 max-w-4xl mx-auto">
            {CERT_CATEGORIES.map((category) => {
              const isOpen = openCategory === category.id;
              
              return (
                <motion.div key={category.id} variants={itemVariants} className="rounded-2xl overflow-hidden border border-[var(--color-glass-border)] bg-[var(--color-bg-surface)]">
                  <button
                    onClick={() => setOpenCategory(isOpen ? "" : category.id)}
                    className="w-full flex items-center justify-between p-6 bg-[var(--color-glass-bg)] hover:bg-[var(--color-bg-surface-hover)] transition-colors text-left"
                  >
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-full bg-[var(--color-bg-surface-hover)] flex items-center justify-center text-[var(--color-accent-primary)]">
                        <category.icon size={20} />
                      </div>
                      <div>
                        <h3 className="font-heading font-bold text-lg md:text-xl text-[var(--color-text-primary)]">
                          {category.title}
                        </h3>
                        <span className="text-sm text-[var(--color-text-secondary)]">
                          {category.certs.length} Certificate{category.certs.length > 1 ? "s" : ""}
                        </span>
                      </div>
                    </div>
                    <motion.div
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.3 }}
                      className="text-[var(--color-text-secondary)]"
                    >
                      <ChevronDown size={24} />
                    </motion.div>
                  </button>

                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.4, ease: "easeInOut" }}
                        className="border-t border-[var(--color-glass-border)]"
                      >
                        <div className="p-6 md:p-8 grid md:grid-cols-2 gap-6">
                          {category.certs.map((cert) => (
                            <button
                              type="button"
                              key={cert.id}
                              onClick={() => setSelectedCert(cert)}
                              className="text-left bg-[var(--color-bg-primary)] rounded-xl overflow-hidden border border-[var(--color-glass-border)] hover:border-[var(--color-accent-primary)] transition-all duration-300 hover:-translate-y-1 hover:shadow-glow group cursor-pointer"
                            >
                              <div className="h-48 overflow-hidden bg-[var(--color-bg-surface-hover)] relative">
                                <Image
                                  src={cert.image}
                                  alt={cert.title}
                                  fill
                                  sizes="(min-width: 768px) 45vw, 100vw"
                                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                  <ZoomIn size={32} className="text-white" />
                                </div>
                              </div>
                              <div className="p-5">
                                <h4 className="font-heading font-bold text-lg mb-2">{cert.title}</h4>
                                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-[var(--color-text-secondary)] mb-3">
                                  <div className="flex items-center gap-1">
                                    <Building2 size={14} className="text-[var(--color-accent-primary)] shrink-0" />
                                    <span>{cert.org}</span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <Calendar size={14} className="text-[var(--color-accent-primary)] shrink-0" />
                                    <span>{cert.date}</span>
                                  </div>
                                </div>
                                <p className="text-sm text-[var(--color-text-muted)] line-clamp-2">
                                  {cert.desc}
                                </p>
                              </div>
                            </button>
                          ))}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-[9999] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 md:p-8"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-4xl w-full bg-[var(--color-bg-surface)] rounded-2xl overflow-hidden border border-[var(--color-glass-border)] shadow-2xl flex flex-col max-h-[90vh]"
            >
              <button
                type="button"
                aria-label="Close certificate"
                onClick={() => setSelectedCert(null)}
                className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 w-10 h-10 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-[var(--color-accent-primary)] transition-colors backdrop-blur-md"
              >
                <X size={20} />
              </button>

              <div className="relative w-full h-[50vh] sm:h-[60vh] bg-black overflow-hidden">
                <Image
                  src={selectedCert.image}
                  alt={selectedCert.title}
                  fill
                  sizes="(min-width: 1024px) 896px, 95vw"
                  className="object-contain p-3 sm:p-4"
                />
              </div>
              
              <div className="p-6 md:p-8 bg-[var(--color-bg-surface)]">
                <h3 className="font-heading font-bold text-2xl md:text-3xl mb-3">{selectedCert.title}</h3>
                <div className="flex flex-wrap items-center gap-4 text-[var(--color-text-secondary)] mb-4">
                  <div className="flex items-center gap-1.5">
                    <Building2 size={16} className="text-[var(--color-accent-primary)]" />
                    <span>{selectedCert.org}</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Calendar size={16} className="text-[var(--color-accent-primary)]" />
                    <span>{selectedCert.date}</span>
                  </div>
                </div>
                <p className="text-[var(--color-text-secondary)] leading-relaxed">
                  {selectedCert.desc}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
