"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Terminal, ChevronRight } from "lucide-react";

interface Command {
  input: string;
  output: string | string[];
  delay?: number;
}

const commands: Record<string, Command> = {
  help: {
    input: "help",
    output: [
      "Available commands:",
      "  help      - Show this help message",
      "  about     - Show about information",
      "  skills    - Display skills",
      "  projects  - List projects",
      "  contact   - Get contact info",
      "  clear     - Clear terminal",
    ],
  },
  about: {
    input: "about",
    output: [
      "Luthfi - Software Developer",
      "",
      "Passionate developer crafting innovative solutions with cutting-edge technology.",
      "Specialized in web development, mobile apps, AI, machine learning, and data science.",
      "",
      "📍 Location: Indonesia",
      "🎓 Education: Telkom University",
      "💼 Currently: ML Engineer Intern @ DBS Foundation",
    ],
  },
  skills: {
    input: "skills",
    output: [
      "Technical Skills:",
      "",
      "Frontend:  React, Next.js, TypeScript, Tailwind CSS",
      "Backend:   Node.js, Laravel, PHP, Python",
      "ML/AI:     TensorFlow, Scikit-learn, NLP",
      "Database:  PostgreSQL, MySQL, MongoDB",
      "Tools:     Git, Docker, AWS",
    ],
  },
  projects: {
    input: "projects",
    output: [
      "Featured Projects:",
      "",
      "1. Career Management & Job Tracker SaaS",
      "   → https://trakerja.web.id",
      "",
      "2. Influencer Recommendation Engine",
      "   → AI-powered recommendation system",
      "",
      "3. Mental Health Analysis Model",
      "   → Deep learning with TensorFlow",
      "",
      "Type 'projects --full' for more details",
    ],
  },
  contact: {
    input: "contact",
    output: [
      "Get in touch:",
      "",
      "📧 Email: luthfafipro@gmail.com",
      "💼 LinkedIn: /in/luthfi",
      "🐙 GitHub: /mocitaz",
      "",
      "Type 'contact --social' for social media links",
    ],
  },
  clear: {
    input: "clear",
    output: [],
  },
};

export default function InteractiveTerminal() {
  const [commandHistory, setCommandHistory] = useState<
    Array<{ input: string; output: string | string[] }>
  >([]);
  const [currentInput, setCurrentInput] = useState("");
  const [isFocused, setIsFocused] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);
  const terminalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isFocused && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isFocused]);

  useEffect(() => {
    if (terminalRef.current) {
      terminalRef.current.scrollTop = terminalRef.current.scrollHeight;
    }
  }, [commandHistory]);

  const executeCommand = (cmd: string) => {
    const trimmedCmd = cmd.trim().toLowerCase();
    const cmdKey = trimmedCmd.split(" ")[0];

    if (commands[cmdKey]) {
      const command = commands[cmdKey];
      if (cmdKey === "clear") {
        setCommandHistory([]);
      } else {
        setCommandHistory((prev) => [
          ...prev,
          { input: cmd, output: command.output },
        ]);
      }
    } else if (trimmedCmd) {
      setCommandHistory((prev) => [
        ...prev,
        {
          input: cmd,
          output: `Command not found: ${cmdKey}. Type 'help' for available commands.`,
        },
      ]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (currentInput.trim()) {
      executeCommand(currentInput);
      setCurrentInput("");
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") {
      handleSubmit(e);
    }
  };

  return (
    <div
      className="glass-dark rounded-xl overflow-hidden shadow-2xl"
      onClick={() => setIsFocused(true)}
    >
      {/* Terminal Header */}
      <div className="bg-dark-200 px-4 py-2 flex items-center space-x-2 border-b border-white/10">
        <div className="flex space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
        </div>
        <Terminal className="w-4 h-4 text-gray-400 ml-4" />
        <span className="font-mono text-xs text-gray-400 ml-2">
          interactive-terminal
        </span>
      </div>

      {/* Terminal Body */}
      <div
        ref={terminalRef}
        className="p-6 font-mono text-left h-96 overflow-y-auto custom-scrollbar"
      >
        <div className="text-primary-400 mb-4">
          <span className="text-cyan-400">luthfi@portfolio</span>
          <span className="text-gray-500">:</span>
          <span className="text-yellow-400">~</span>
          <span className="text-primary-400">$</span>{" "}
          <span className="text-green-400">Welcome! Type &apos;help&apos; to get started.</span>
        </div>

        <AnimatePresence>
          {commandHistory.map((cmd, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mb-4"
            >
              <div className="text-primary-400 mb-1">
                <span className="text-cyan-400">luthfi@portfolio</span>
                <span className="text-gray-500">:</span>
                <span className="text-yellow-400">~</span>
                <span className="text-primary-400">$</span>{" "}
                <span className="text-gray-300">{cmd.input}</span>
              </div>
              {Array.isArray(cmd.output) ? (
                <div className="text-gray-300 ml-4">
                  {cmd.output.map((line, i) => (
                    <div key={i} className="whitespace-pre-wrap">
                      {line}
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-gray-300 ml-4">{cmd.output}</div>
              )}
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Input Line */}
        <form onSubmit={handleSubmit} className="flex items-center mt-4">
          <div className="text-primary-400">
            <span className="text-cyan-400">luthfi@portfolio</span>
            <span className="text-gray-500">:</span>
            <span className="text-yellow-400">~</span>
            <span className="text-primary-400">$</span>
          </div>
          <input
            ref={inputRef}
            type="text"
            value={currentInput}
            onChange={(e) => setCurrentInput(e.target.value)}
            onKeyDown={handleKeyDown}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            className="flex-1 ml-2 bg-transparent text-gray-300 focus:outline-none font-mono"
            placeholder={isFocused ? "" : "Type 'help' for commands..."}
          />
          {isFocused && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: [0, 1, 0] }}
              transition={{ repeat: Infinity, duration: 1 }}
              className="w-2 h-4 bg-primary-400 ml-2"
            />
          )}
        </form>
      </div>
    </div>
  );
}

