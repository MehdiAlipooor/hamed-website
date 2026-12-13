"use client";

import { useMemo, useRef } from "react";
import { useScrollWordReveal } from "./useScrollWordReveal";

export const INTRO_COPY =
  "Through thoughtful design, clear communication and lateral thinking, we turn complex challenges into elegant, buildable solutions. Specialists in structural engineering in Sydney, we work across a diverse range of industries from residential to commercial, remedial, government, and art.";

function splitIntroParts(text: string) {
  return text.split(/(\s+)/);
}

export function AnimatedIntro() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const parts = useMemo(() => splitIntroParts(INTRO_COPY), []);

  const wordCount = useMemo(
    () => parts.filter((part) => part.trim() !== "").length,
    [parts],
  );

  const activeCount = useScrollWordReveal(sectionRef, wordCount);

  let wordIndex = 0;

  return (
    <div ref={sectionRef} className="animated-intro w-full" aria-label="Introduction">
      <div className="content mx-auto max-w-[1100px] px-6 md:px-10">
        <p className="heading homepage-intro__intro m-0 max-w-[32.95em] py-[2.75em] text-[2.1rem] leading-[1.2]">
          {parts.map((part, index) => {
            if (part.trim() === "") {
              return <span key={`space-${index}`}>{part}</span>;
            }

            const currentWordIndex = wordIndex;
            wordIndex += 1;

            return (
              <span
                key={`word-${index}`}
                className={
                  currentWordIndex < activeCount ? "word active" : "word"
                }
              >
                {part}
              </span>
            );
          })}
        </p>
      </div>
    </div>
  );
}