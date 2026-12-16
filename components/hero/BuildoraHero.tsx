"use client";

import Image from "next/image";
import { useRef } from "react";
import { AnimatedIntro } from "@/components/intro/AnimatedIntro";
import { ContactCtaSection } from "@/components/contact/ContactCtaSection";
import { NovinNosazFooter } from "@/components/footer/NovinNosazFooter";
import { QomProjectsMapSection } from "@/components/projects/QomProjectsMapSection";
import { ProjectProcessSection } from "@/components/services/ProjectProcessSection";
import { themeColors } from "@/lib/theme";
import heroImage from "@/sources/hero.jpg";
import { useHeroScroll } from "./useHeroScroll";

const navLinks = [
  { label: "پروژه‌ها", href: "#projects" },
  { label: "خدمات", href: "#services" },
  { label: "درباره ما", href: "#about" },
  { label: "همکاری", href: "#careers" },
  { label: "اخبار", href: "#news" },
  { label: "تماس", href: "#contact" },
] as const;

const backgroundImage = `url("${heroImage.src}")`;

const { surfaceLight } = themeColors;
const sl = { r: 242, g: 244, b: 247 };

/** Tall, soft fade at top of content — blends hero into surface-light (pixel stops) */
const contentGradient = `linear-gradient(
  to bottom,
  rgba(${sl.r}, ${sl.g}, ${sl.b}, 0) 0px,
  rgba(${sl.r}, ${sl.g}, ${sl.b}, 0.12) 72px,
  rgba(${sl.r}, ${sl.g}, ${sl.b}, 0.28) 144px,
  rgba(${sl.r}, ${sl.g}, ${sl.b}, 0.48) 216px,
  rgba(${sl.r}, ${sl.g}, ${sl.b}, 0.68) 288px,
  rgba(${sl.r}, ${sl.g}, ${sl.b}, 0.84) 360px,
  rgba(${sl.r}, ${sl.g}, ${sl.b}, 0.94) 432px,
  ${surfaceLight} 520px,
  ${surfaceLight} 100%
)`;

export function BuildoraHero() {
  const heroRef = useRef<HTMLElement>(null);
  useHeroScroll(heroRef);

  return (
    <>
      <div className="relative z-20 overflow-hidden bg-surface-dark px-4 py-4 md:px-8 md:py-8">
        <div
          aria-hidden
          className="pointer-events-none absolute -inset-4 scale-105 bg-cover bg-center bg-no-repeat"
          style={{ backgroundImage, filter: "blur(12px)" }}
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0"
          style={{ backgroundColor: "var(--overlay-hero)" }}
        />

        <section
          ref={heroRef}
          data-hero
          aria-labelledby="hero-heading"
          className="relative mx-auto flex min-h-[calc(100vh-2rem)] max-w-[1600px] flex-col overflow-hidden rounded-[2.5rem] md:min-h-[calc(100vh-4rem)]"
        >
          <div
            data-hero-img
            aria-hidden
            className="absolute inset-0 bg-cover bg-center bg-no-repeat will-change-transform"
            style={{ backgroundImage }}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/25 to-black/10" />

          <nav
            data-hero-fade
            className="relative z-10 flex flex-col gap-6 px-6 pt-8 md:flex-row md:items-center md:justify-between md:gap-8 md:px-10 md:pt-10 lg:px-12"
          >
            <a
              href="/"
              className="inline-block shrink-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
            >
              <Image
                src="/logo.png"
                alt="نوینو"
                width={320}
                height={320}
                sizes="(min-width: 1024px) 176px, (min-width: 768px) 144px, 112px"
                className="h-28 w-auto sm:h-32 md:h-36 lg:h-44"
                priority
              />
            </a>
            <ul className="flex flex-wrap gap-x-5 gap-y-2 text-[11px] font-medium text-white/90 md:gap-x-8 md:text-xs">
              {navLinks.map(({ label, href }) => (
                <li key={href}>
                  <a
                    href={href}
                    className="transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div
            data-hero-fade
            className="relative z-10 mt-auto grid gap-10 px-6 pb-10 pt-16 md:px-10 md:pb-12 lg:grid-cols-2 lg:items-end lg:gap-12 lg:px-12 lg:pb-14"
          >
            <h1
              id="hero-heading"
              className="font-display max-w-2xl text-[2.5rem] leading-[1.15] text-white sm:text-5xl md:text-6xl lg:text-[3.5rem]"
            >
              نوینو: کیفیت در ساخت، اعتماد در ماندگاری
            </h1>

            <div className="flex max-w-md flex-col gap-8 lg:ms-auto lg:pb-2">
              <p className="text-sm leading-relaxed text-white/85 md:text-base">
                ما فراتر از ساخت بنا، اعتماد می‌سازیم. با تمرکز بر کیفیت و
                مهارت، پروژه‌ها را هر بار به‌موقع تحویل می‌دهیم.
              </p>
              <a
                href="#contact"
                className="group inline-flex items-center gap-4 text-sm font-medium text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-hero-accent" />
                <span className="border-b border-white/40 pb-1 transition-colors group-hover:border-hero-accent">
                  دریافت مشاوره
                </span>
              </a>
            </div>
          </div>
        </section>
      </div>

      <section
        aria-label="محتوای صفحه"
        className="relative z-10 w-full max-w-none pt-24 md:pt-32"
        style={{
          backgroundColor: surfaceLight,
          backgroundImage: contentGradient,
        }}
      >
        <AnimatedIntro />
      </section>
      <ProjectProcessSection />
      <QomProjectsMapSection />
      <ContactCtaSection />
      <NovinNosazFooter />
    </>
  );
}