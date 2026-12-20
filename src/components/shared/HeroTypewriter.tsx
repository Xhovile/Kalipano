"use client";

import { useEffect, useState } from "react";

const chunks = [
  { text: "Experience", line: 0, accent: false },
  { text: "the best of", line: 0, accent: false },
  { text: "Kalipano", line: 1, accent: true },
  { text: "Hotel", line: 1, accent: true }
];

const typingSpeedMs = 68;
const pauseAfterChunkMs = 2000;

type TypewriterState = {
  activeChunk: number;
  completedChunks: number;
  currentText: string;
  finished: boolean;
};

export default function HeroTypewriter() {
  const [state, setState] = useState<TypewriterState>({
    activeChunk: 0,
    completedChunks: 0,
    currentText: "",
    finished: false
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState({
        activeChunk: chunks.length,
        completedChunks: chunks.length,
        currentText: "",
        finished: true
      });
      return;
    }

    let activeChunk = 0;
    let character = 0;
    let timeoutId = 0;

    const typeCharacter = () => {
      const currentChunk = chunks[activeChunk];

      if (character < currentChunk.text.length) {
        character += 1;
        setState({
          activeChunk,
          completedChunks: activeChunk,
          currentText: currentChunk.text.slice(0, character),
          finished: false
        });
        timeoutId = window.setTimeout(typeCharacter, typingSpeedMs);
        return;
      }

      setState({
        activeChunk,
        completedChunks: activeChunk + 1,
        currentText: currentChunk.text,
        finished: false
      });

      timeoutId = window.setTimeout(() => {
        if (activeChunk === chunks.length - 1) {
          setState({
            activeChunk: chunks.length,
            completedChunks: chunks.length,
            currentText: "",
            finished: true
          });
          return;
        }

        activeChunk += 1;
        character = 0;
        setState({
          activeChunk,
          completedChunks: activeChunk,
          currentText: "",
          finished: false
        });
        typeCharacter();
      }, pauseAfterChunkMs);
    };

    typeCharacter();
    return () => window.clearTimeout(timeoutId);
  }, []);

  return (
    <h1 className="hero-title--brand" aria-label="Experience the best of Kalipano Hotel">
      {[0, 1].map((line) => (
        <span
          className={line === 0 ? "hero-type-line hero-type-line--intro" : "hero-type-line hero-type-line--brand"}
          key={line}
          aria-hidden="true"
        >
          {chunks.map((chunk, index) => {
            if (chunk.line !== line) return null;

            const text = index < state.completedChunks
              ? chunk.text
              : index === state.activeChunk
                ? state.currentText
                : "";
            const showCursor = index === state.activeChunk && !state.finished;

            return (
              <span className="hero-type-word" key={chunk.text}>
                {chunk.accent ? <em>{text}</em> : text}
                {showCursor ? <span className="hero-typewriter-cursor" /> : null}
                {index < chunks.length - 1 && chunks[index + 1]?.line === line ? " " : ""}
              </span>
            );
          })}
        </span>
      ))}
    </h1>
  );
}
