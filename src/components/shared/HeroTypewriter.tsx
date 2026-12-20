"use client";

import { useEffect, useState } from "react";

const lines = [
  ["Experience", "the", "best", "of"],
  ["Kalipano", "Hotel"]
];
const words = lines.flat();
const typingSpeedMs = 68;
const wordPauseMs = 2000;

type TypewriterState = {
  activeWord: number;
  completedWords: number;
  currentText: string;
  finished: boolean;
};

export default function HeroTypewriter() {
  const [state, setState] = useState<TypewriterState>({
    activeWord: 0,
    completedWords: 0,
    currentText: "",
    finished: false
  });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setState({
        activeWord: words.length,
        completedWords: words.length,
        currentText: "",
        finished: true
      });
      return;
    }

    let activeWord = 0;
    let character = 0;
    let timeoutId: ReturnType<typeof window.setTimeout>;

    const typeCharacter = () => {
      const currentWord = words[activeWord];

      if (character < currentWord.length) {
        character += 1;
        setState({
          activeWord,
          completedWords: activeWord,
          currentText: currentWord.slice(0, character),
          finished: false
        });
        timeoutId = window.setTimeout(typeCharacter, 68);
        return;
      }

      setState({
        activeWord,
        completedWords: activeWord + 1,
        currentText: currentWord,
        finished: false
      });

      timeoutId = window.setTimeout(() => {
        if (activeWord === words.length - 1) {
          setState({
            activeWord: words.length,
            completedWords: words.length,
            currentText: "",
            finished: true
          });
          return;
        }

        activeWord += 1;
        character = 0;
        setState({
          activeWord,
          completedWords: activeWord,
          currentText: "",
          finished: false
        });
        typeCharacter();
      }, 2000);
    };

    typeCharacter();
    return () => window.clearTimeout(timeoutId);
  }, []);

  let wordOffset = 0;

  return (
    <h1 className="hero-title--brand" aria-label="Experience the best of Kalipano Hotel">
      {lines.map((line, lineIndex) => {
        const lineOffset = wordOffset;
        wordOffset += line.length;

        return (
          <span
            className={lineIndex === 0 ? "hero-type-line hero-type-line--intro" : "hero-type-line hero-type-line--brand"}
            key={lineIndex}
            aria-hidden="true"
          >
            {line.map((word, wordIndex) => {
              const globalIndex = lineOffset + wordIndex;
              const text = globalIndex < state.completedWords
                ? word
                : globalIndex === state.activeWord
                  ? state.currentText
                  : "";
              const showCursor = globalIndex === state.activeWord && !state.finished;

              return (
                <span className="hero-type-word" key={word}>
                  {lineIndex === 1 ? <em>{text}</em> : text}
                  {showCursor ? <span className="hero-typewriter-cursor" /> : null}
                  {wordIndex < line.length - 1 ? " " : ""}
                </span>
              );
            })}
          </span>
        );
      })}
    </h1>
  );
}
