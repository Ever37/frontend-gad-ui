"use client";

import { Brain } from "lucide-react";
import { useEffect, useState } from "react";

const keywords = [
  "Final Project",
  "Diploma in Artificial Intelligence",
  "Natural Language Processing",
  "Machine Learning",
  "Content Generation",
  "Large Language Models",
];

interface Particle {
  left: string;
  top: string;
  animation: string;
  animationDelay: string;
}

export function NeuralLoading() {
  const [currentKeywordIndex, setCurrentKeywordIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    // Generate particles only on the client-side to avoid hydration mismatch
    setParticles(
      Array.from({ length: 50 }, () => ({
        left: `${Math.random() * 100}%`,
        top: `${Math.random() * 100}%`,
        animation: `pulse ${2 + Math.random() * 3}s infinite`,
        animationDelay: `${Math.random() * 2}s`,
      }))
    );

    // Animate progress
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          return 100;
        }
        return prev + 1;
      });
    }, 30);

    // Rotate keywords
    const keywordInterval = setInterval(() => {
      setCurrentKeywordIndex((prev) => (prev + 1) % keywords.length);
    }, 2000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(keywordInterval);
    };
  }, []);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-gradient-to-br from-[#0a1929] via-[#0d2847] to-[#1a365d]">
      {/* Particles background */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle, i) => (
          <div
            key={i}
            className="absolute h-1 w-1 rounded-full bg-cyan-400/30"
            style={particle}
          />
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center gap-12 px-4">
        {/* Neural Brain Visualization */}
        <div className="relative">
          {/* Central brain icon */}
          <div className="relative z-10">
            <Brain
              className="h-32 w-32 text-cyan-400 animate-pulse"
              strokeWidth={1}
            />
          </div>

          {/* Animated neural connections */}
          <svg
            className="absolute inset-0 h-64 w-64 -translate-x-16 -translate-y-16"
            viewBox="0 0 256 256"
          >
            <defs>
              <linearGradient
                id="gradient1"
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#06b6d4" stopOpacity="1" />
                <stop offset="100%" stopColor="#3b82f6" stopOpacity="0.5" />
              </linearGradient>
            </defs>

            {/* Neural network lines */}
            {[
              { x1: 128, y1: 64, x2: 180, y2: 100, delay: 0 },
              { x1: 128, y1: 64, x2: 76, y2: 100, delay: 0.2 },
              { x1: 180, y1: 100, x2: 200, y2: 150, delay: 0.4 },
              { x1: 76, y1: 100, x2: 56, y2: 150, delay: 0.6 },
              { x1: 128, y1: 192, x2: 180, y2: 156, delay: 0.8 },
              { x1: 128, y1: 192, x2: 76, y2: 156, delay: 1 },
              { x1: 200, y1: 150, x2: 180, y2: 156, delay: 1.2 },
              { x1: 56, y1: 150, x2: 76, y2: 156, delay: 1.4 },
              { x1: 128, y1: 64, x2: 128, y2: 192, delay: 1.6 },
              { x1: 180, y1: 100, x2: 76, y2: 156, delay: 1.8 },
              { x1: 76, y1: 100, x2: 180, y2: 156, delay: 2 },
            ].map((line, i) => (
              <line
                key={i}
                x1={line.x1}
                y1={line.y1}
                x2={line.x2}
                y2={line.y2}
                stroke="url(#gradient1)"
                strokeWidth="2"
                opacity="0"
                style={{
                  animation: `fadeInOut 2s infinite`,
                  animationDelay: `${line.delay}s`,
                }}
              />
            ))}

            {/* Neural nodes */}
            {[
              { cx: 128, cy: 64 },
              { cx: 180, cy: 100 },
              { cx: 76, cy: 100 },
              { cx: 200, cy: 150 },
              { cx: 56, cy: 150 },
              { cx: 180, cy: 156 },
              { cx: 76, cy: 156 },
              { cx: 128, cy: 192 },
            ].map((node, i) => (
              <circle
                key={i}
                cx={node.cx}
                cy={node.cy}
                r="4"
                fill="#06b6d4"
                opacity="0"
                style={{
                  animation: `fadeInOut 2s infinite`,
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </svg>
        </div>

        {/* Loading text and keywords */}
        <div className="text-center space-y-4">
          <h2 className="text-3xl font-bold text-cyan-400 animate-pulse">
            Inicializando Sistema IA
          </h2>
          <div className="h-8">
            <p
              className="text-lg text-cyan-300/80 transition-all duration-500 animate-in fade-in"
              key={currentKeywordIndex}
            >
              {keywords[currentKeywordIndex]}
            </p>
          </div>

          {/* Progress bar */}
          <div className="mt-8 w-80 max-w-full">
            <div className="h-1 w-full bg-cyan-950/50 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 transition-all duration-300 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>
            <p className="mt-2 text-sm text-cyan-400/60">{progress}%</p>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fadeInOut {
          0%,
          100% {
            opacity: 0;
          }
          50% {
            opacity: 1;
          }
        }

        @keyframes pulse {
          0%,
          100% {
            opacity: 0.3;
          }
          50% {
            opacity: 1;
          }
        }
      `}</style>
    </div>
  );
}
