"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useState, useRef, useEffect, useCallback } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Terminal as TerminalIcon, X } from "lucide-react";
import { ALL_TABS, findTabByName } from "@/lib/tabs";

const hl = (s: string) => `<span class="text-[var(--color-accent-primary)]">${s}</span>`;
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

const COMMANDS: Record<string, string> = {
  help: `Available commands:
 - ${hl("ls")}: List all tabs
 - ${hl("cd &lt;tab&gt;")}: Open a tab (e.g. cd skills)
 - ${hl("select * from &lt;tab&gt;")}: Same thing, SQL style
 - ${hl("whoami")}: About me
 - ${hl("skills")}: My core competencies
 - ${hl("projects")}: View projects
 - ${hl("contact")}: Get email
 - ${hl("socials")}: View social links
 - ${hl("clear")}: Clear terminal`,
  whoami: `John Ryan Nicolas
IT Student & Developer
Lead Developer of STEP-UP AR App.`,
  skills:
    "Core Competencies: MySQL, Ubuntu Linux, CLI, Computer Hardware (2 system unit builds), Prompt Engineering, AI-Assisted Dev, Git.",
  projects: `Featured:
 - STEP-UP (AR Step Tracker)
 - Project Website
 - GitHub Open Source`,
  contact: "Email: johnryannicolas43@gmail.com",
  socials: `GitHub: github.com/Zeshikiro
LinkedIn: linkedin.com/in/john-ryan-nicolas-21b058332
Facebook: facebook.com/johnryan.nicolas.3
Instagram: instagram.com/zeshikiro
TikTok: tiktok.com/@zeshikiro`,
  ls: ALL_TABS.map((t) => hl(t.table)).join("  "),
};

type Line = { id: number; html: string };

export default function Terminal() {
  const router = useRouter();
  const pathname = usePathname();
  const isLounge = pathname === "/play";
  const [isOpen, setIsOpen] = useState(false);
  const [lines, setLines] = useState<Line[]>([
    { id: 0, html: "Welcome to JRN OS v1.0.0" },
    {
      id: 1,
      html: `Type <span class="text-[var(--color-accent-primary)]">help</span> to see available commands.`,
    },
  ]);
  const [input, setInput] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const nextId = useRef(2);

  const scrollToBottom = useCallback(() => {
    if (bodyRef.current) {
      bodyRef.current.scrollTop = bodyRef.current.scrollHeight;
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [lines, scrollToBottom]);

  useEffect(() => {
    if (!isOpen) return;
    const t = setTimeout(() => inputRef.current?.focus(), 150);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearTimeout(t);
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen]);

  const addLine = (html: string) => {
    setLines((prev) => [...prev, { id: nextId.current++, html }]);
  };

  const handleCommand = (e: React.KeyboardEvent) => {
    if (e.key !== "Enter") return;
    const raw = input.trim();
    const cmd = raw.toLowerCase().replace(/^['"]|['"]$/g, "").replace(/^\//, "");
    setInput("");

    // Echo the prompt
    addLine(
      `<span class="text-[var(--color-accent-secondary)]">guest@jrn-portfolio:~$</span> ${esc(raw)}`
    );

    if (!cmd) return;

    if (cmd === "clear") {
      setLines([]);
      return;
    }

    if (cmd.startsWith("cd ")) {
      const target = cmd.slice(3).trim();
      if (target === ".." || target === "~" || target === "/") {
        router.push("/");
        setIsOpen(false);
        return;
      }
      const tab = findTabByName(target);
      if (tab) {
        router.push(tab.href);
        setIsOpen(false);
        return;
      } else {
        addLine(`cd: no such file or directory: ${esc(target)}`);
        return;
      }
    }

    if (cmd.startsWith("select * from ")) {
      const target = cmd.slice(14).replace(/;/g, "").trim();
      const tab = findTabByName(target);
      if (tab) {
        router.push(tab.href);
        setIsOpen(false);
        return;
      } else {
        addLine(`ERROR 1146 (42S02): Table 'portfolio.${esc(target)}' doesn't exist`);
        return;
      }
    }

    const response = COMMANDS[cmd];
    if (response) {
      addLine(response);
    } else {
      addLine(
        `Command not found: ${esc(cmd)}. Type <span class="text-[var(--color-accent-primary)]">help</span> for available commands.`
      );
    }
  };

  return (
    <>
      {/* Floating toggle button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed right-4 sm:right-6 z-[100] w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-gradient-primary text-white flex items-center justify-center shadow-glow hover:scale-110 transition-transform ${
          isLounge ? "bottom-[6.5rem]" : "bottom-10 sm:bottom-11"
        }`}
        aria-label="Open Terminal"
      >
        <TerminalIcon size={22} />
      </button>

      {/* Terminal overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-[9999] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 30 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-2xl rounded-2xl overflow-hidden shadow-2xl border border-[var(--color-glass-border)]"
            >
              {/* Title bar */}
              <div className="flex items-center gap-3 px-4 py-3 bg-[var(--color-bg-surface-hover)] border-b border-[var(--color-glass-border)]">
                <div className="flex gap-2">
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-3 h-3 rounded-full bg-red-500 hover:bg-red-400 transition-colors"
                  />
                  <span className="w-3 h-3 rounded-full bg-yellow-500" />
                  <span className="w-3 h-3 rounded-full bg-green-500" />
                </div>
                <span className="flex-1 text-center text-xs text-[var(--color-text-muted)] font-mono">
                  guest@jrn-portfolio:~
                </span>
                <button
                  onClick={() => setIsOpen(false)}
                  aria-label="Close terminal"
                  className="text-[var(--color-text-muted)] hover:text-[var(--color-text-primary)] transition-colors"
                >
                  <X size={16} />
                </button>
              </div>

              {/* Terminal body */}
              <div
                ref={bodyRef}
                onClick={() => inputRef.current?.focus()}
                className="bg-[var(--color-bg-primary)] h-[min(400px,60dvh)] overflow-y-auto p-3 sm:p-5 font-mono text-xs sm:text-sm leading-relaxed cursor-text"
              >
                {lines.map((line) => (
                  <div
                    key={line.id}
                    className="text-[var(--color-text-secondary)] mb-1 whitespace-pre-wrap break-words"
                    dangerouslySetInnerHTML={{ __html: line.html }}
                  />
                ))}

                {/* Input line */}
                <div className="flex items-center gap-2">
                  <span className="text-[var(--color-accent-secondary)] whitespace-nowrap hidden sm:inline">
                    guest@jrn-portfolio:~$
                  </span>
                  <span className="text-[var(--color-accent-secondary)] whitespace-nowrap sm:hidden">
                    ~$
                  </span>
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={handleCommand}
                    className="flex-1 min-w-0 bg-transparent text-[var(--color-text-primary)] outline-none caret-[var(--color-accent-primary)] font-mono text-xs sm:text-sm"
                    spellCheck={false}
                    autoComplete="off"
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
