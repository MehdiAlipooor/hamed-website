"use client";

import { useMemo, useRef } from "react";
import { useScrollWordReveal } from "./useScrollWordReveal";

export const INTRO_COPY =
  "با طراحی دقیق، گفت‌وگوی شفاف و نگاه خلاق، چالش‌های پیچیده را به راه‌حل‌های زیبا و قابل‌اجرا تبدیل می‌کنیم. در نوین‌ساز، در زمینه سازه و ساخت‌وساز در قم و سراسر کشور، از مسکونی و تجاری تا بازسازی و پروژه‌های عمومی کار می‌کنیم.";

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
    <div ref={sectionRef} className="animated-intro w-full" aria-label="معرفی">
      <div className="content mx-auto max-w-[1100px] px-6 md:px-10">
        <p className="heading homepage-intro__intro m-0 max-w-[36em] py-[2.75em] text-[1.65rem] leading-[1.75] md:text-[2rem] md:leading-[1.65]">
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