"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Copy, Check } from "lucide-react";

interface CodeSnippet {
  title: string;
  code: string;
  language: string;
}

const codeSnippets: CodeSnippet[] = [
  {
    title: "React Component",
    language: "typescript",
    code: `const Portfolio = () => {
  const [skills, setSkills] = useState([
    'React', 'Next.js', 'TypeScript'
  ]);
  
  return (
    <div className="portfolio">
      {skills.map(skill => (
        <Skill key={skill} name={skill} />
      ))}
    </div>
  );
};`,
  },
  {
    title: "Machine Learning Model",
    language: "python",
    code: `import tensorflow as tf
from tensorflow import keras

model = keras.Sequential([
    keras.layers.Dense(128, activation='relu'),
    keras.layers.Dropout(0.2),
    keras.layers.Dense(64, activation='relu'),
    keras.layers.Dense(1, activation='sigmoid')
])

model.compile(
    optimizer='adam',
    loss='binary_crossentropy',
    metrics=['accuracy']
)`,
  },
  {
    title: "API Endpoint",
    language: "javascript",
    code: `app.post('/api/projects', async (req, res) => {
  try {
    const project = await Project.create({
      title: req.body.title,
      description: req.body.description,
      technologies: req.body.tech
    });
    
    res.status(201).json(project);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});`,
  },
];

export default function AnimatedCode() {
  const [currentSnippet, setCurrentSnippet] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSnippet((prev) => (prev + 1) % codeSnippets.length);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const copyToClipboard = () => {
    navigator.clipboard.writeText(codeSnippets[currentSnippet].code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const highlightCode = (code: string, language: string) => {
    // Simple syntax highlighting (bisa diganti dengan library seperti Prism.js)
    const keywords = {
      typescript: ['const', 'let', 'var', 'return', 'useState', 'map'],
      python: ['import', 'from', 'def', 'class', 'return'],
      javascript: ['const', 'let', 'async', 'await', 'try', 'catch'],
    };

    const langKeywords = keywords[language as keyof typeof keywords] || [];
    let highlighted = code;

    langKeywords.forEach((keyword) => {
      const regex = new RegExp(`\\b${keyword}\\b`, 'g');
      highlighted = highlighted.replace(
        regex,
        `<span class="text-purple-400">${keyword}</span>`
      );
    });

    // Highlight strings
    highlighted = highlighted.replace(
      /(["'`])(?:(?=(\\?))\2.)*?\1/g,
      '<span class="text-green-400">$&</span>'
    );

    // Highlight numbers
    highlighted = highlighted.replace(
      /\b\d+\b/g,
      '<span class="text-orange-400">$&</span>'
    );

    return highlighted;
  };

  return (
    <div className="glass-dark rounded-xl overflow-hidden shadow-xl">
      <div className="bg-dark-200 px-4 py-3 flex items-center justify-between border-b border-white/10">
        <div className="flex items-center space-x-2">
          <div className="w-3 h-3 rounded-full bg-red-500" />
          <div className="w-3 h-3 rounded-full bg-yellow-500" />
          <div className="w-3 h-3 rounded-full bg-green-500" />
          <span className="font-mono text-xs text-gray-400 ml-4">
            {codeSnippets[currentSnippet].title}
          </span>
        </div>
        <motion.button
          onClick={copyToClipboard}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          className="text-gray-400 hover:text-primary-400 transition-colors"
        >
          {copied ? (
            <Check className="w-4 h-4 text-green-400" />
          ) : (
            <Copy className="w-4 h-4" />
          )}
        </motion.button>
      </div>

      <div className="p-6 bg-dark-300/50 font-mono text-sm overflow-x-auto">
        <AnimatePresence mode="wait">
          <motion.pre
            key={currentSnippet}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-gray-300"
            dangerouslySetInnerHTML={{
              __html: highlightCode(
                codeSnippets[currentSnippet].code,
                codeSnippets[currentSnippet].language
              ),
            }}
          />
        </AnimatePresence>
      </div>

      {/* Language Indicator */}
      <div className="bg-dark-200 px-4 py-2 flex items-center justify-between">
        <div className="flex space-x-2">
          {codeSnippets.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSnippet(index)}
              className={`w-2 h-2 rounded-full transition-all ${
                index === currentSnippet
                  ? "bg-primary-400 w-6"
                  : "bg-gray-600"
              }`}
            />
          ))}
        </div>
        <span className="font-mono text-xs text-gray-500">
          {codeSnippets[currentSnippet].language}
        </span>
      </div>
    </div>
  );
}

