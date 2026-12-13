import type { CSSProperties } from "react";

const PANELS = [
  { className: "progressive-blur_panel is-1" },
  { className: "progressive-blur_panel is-2" },
  { className: "progressive-blur_panel is-3" },
  { className: "progressive-blur_panel is-4" },
  { className: "progressive-blur_panel is-5" },
  { className: "progressive-blur_panel is-6" },
  { className: "progressive-blur_panel is-7" },
  { className: "progressive-blur_panel is-8" },
  { className: "progressive-blur_panel is-9" },
  { className: "progressive-blur_panel is-10" },
] as const;

export function ProgressiveBlur() {
  return (
    <div
      className="progressive-blur_wrap"
      style={{ "--blur": "3rem", "--ratio": 1.9 } as CSSProperties}
      aria-hidden
    >
      {PANELS.map((panel, index) => (
        <div key={index} className={panel.className} />
      ))}
    </div>
  );
}