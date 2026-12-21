"use client";

import { useEffect, useState } from "react";

const chunks = [
  { text: "Experience", line: 0, accent: false },
  { text: "the best of", line: 0, accent: false },
  { text: "Kalipano Hotel", line: 1, accent: true }
];

const typingSpeedMs = 68;
const pauseAfterChunkMs = 2000;
const displayDurationMs = 15000;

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
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    let timeoutId = 0;
    let hideTimeoutId = 0;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState({
        activeChunk: chunks.length,
        completedChunks: chunks.length,
        currentText: "",
        finished: true
      });
      hideTimeoutId = window.setTimeout(() => {
        setIsVisible(false);
      }, displayDurationMs);

      return () => window.clearTimeout(hideTimeoutId);
    }

    let activeChunk = 0;
    let character = 0;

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

      if (activeChunk === chunks.length - 1) {
        hideTimeoutId = window.setTimeout(() => {
          setIsVisible(false);
        }, displayDurationMs);
      }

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
    return () => {
      window.clearTimeout(timeoutId);
      window.clearTimeout(hideTimeoutId);
    };
  }, []);

  return (
    <h1
      className={`hero-title--brand${isVisible ? "" : " is-hidden"}`}
      aria-label="Experience the best of Kalipano Hotel"
      aria-hidden={!isVisible}
    >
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
