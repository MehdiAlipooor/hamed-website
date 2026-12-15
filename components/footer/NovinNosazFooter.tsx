"use client";

import {
  type FormEvent,
  type ReactNode,
  type SVGProps,
  useCallback,
} from "react";
import { FooterNavLink } from "./FooterNavLink";

const sitemapColA = [
  { href: "/", label: "Home Page" },
  { href: "#projects", label: "Projects" },
  { href: "#services", label: "Services" },
  { href: "#about", label: "About Us" },
  { href: "#careers", label: "Careers" },
  { href: "#news", label: "News" },
] as const;

const sitemapColB = [
  { href: "#contact", label: "Contact" },
  { href: "#privacy", label: "Privacy Policy" },
  { href: "#consultation", label: "Get Consultation" },
] as const;

function WaveLogo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width="32"
      height="28"
      viewBox="0 0 32 28"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
      {...props}
    >
      <path
        d="M2 8c4-6 8-6 12 0s8 6 12 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M2 18c4-6 8-6 12 0s8 6 12 0"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}

function SocialIcon({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className="text-ink-on-dark/90 transition-opacity hover:opacity-70"
    >
      {children}
    </a>
  );
}

export function NovinNosazFooter() {
  const onNewsletterSubmit = useCallback((e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
  }, []);

  const scrollToTop = useCallback(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const year = new Date().getFullYear();

  return (
    <footer
      className="relative w-full bg-surface-dark text-ink-on-dark"
      aria-labelledby="footer-newsletter-heading"
    >
      <div className="px-[5vw] pt-16 pb-10 md:pt-20 md:pb-14">
        <h2
          id="footer-newsletter-heading"
          className="max-w-md text-base font-normal leading-snug text-ink-on-dark md:text-lg"
        >
          Sign up for our newsletter to receive updates and content
        </h2>

        <form
          onSubmit={onNewsletterSubmit}
          className="mt-10 max-w-3xl"
          noValidate
        >
          <div className="flex items-end gap-4 border-b border-white/25 pb-3">
            <label className="sr-only" htmlFor="footer-email">
              Email address
            </label>
            <input
              id="footer-email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder="Your email here"
              className="min-w-0 flex-1 bg-transparent text-2xl font-light text-ink-on-dark placeholder:text-ink-muted/80 outline-none md:text-4xl md:font-normal"
            />
            <button
              type="submit"
              className="shrink-0 pb-1 text-2xl text-ink-on-dark transition-opacity hover:opacity-70 md:text-3xl"
              aria-label="Subscribe"
            >
              →
            </button>
          </div>
        </form>

        <p className="mt-5 max-w-xl text-xs leading-relaxed text-ink-muted">
          By signing up to receive emails from Novin Nosaz, you agree to our{" "}
          <a
            href="#privacy"
            className="text-ink-muted underline decoration-white/20 underline-offset-2 transition-colors hover:text-ink-on-dark"
          >
            Privacy Policy
          </a>
          . We treat your info responsibly. Unsubscribe anytime.
        </p>
      </div>

      <div className="relative overflow-hidden px-[5vw] pb-28 md:pb-32">
        <div
          className="pointer-events-none absolute inset-x-[5vw] bottom-16 select-none font-display leading-[0.82] tracking-wide text-ink-on-dark/[0.07] md:bottom-12"
          aria-hidden
        >
          <span className="block whitespace-nowrap text-[clamp(4.5rem,22vw,13rem)]">
            Novin Nosaz
          </span>
        </div>

        <div className="relative z-10 flex flex-col gap-12 pb-8 md:flex-row md:gap-24 lg:gap-32">
          <div>
            <p className="mb-8 text-xs font-medium tracking-[0.12em] text-ink-muted uppercase">
              / Sitemap
            </p>
            <ul className="flex flex-col gap-1">
              {sitemapColA.map((item) => (
                <li key={item.label}>
                  <FooterNavLink href={item.href} label={item.label} />
                </li>
              ))}
            </ul>
          </div>
          <div className="md:pt-9">
            <ul className="flex flex-col gap-1">
              {sitemapColB.map((item) => (
                <li key={item.label}>
                  <FooterNavLink href={item.href} label={item.label} />
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="relative z-10 mt-16 flex flex-col gap-8 md:mt-20 md:flex-row md:items-center md:justify-between">
          <div className="flex flex-wrap items-center gap-8">
            <a
              href="/"
              className="text-ink-on-dark transition-opacity hover:opacity-80"
              aria-label="Novin Nosaz home"
            >
              <WaveLogo />
            </a>
            <div className="flex items-center gap-5">
              <SocialIcon href="https://facebook.com/" label="Facebook">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="https://x.com/" label="X">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </SocialIcon>
              <SocialIcon href="https://instagram.com/" label="Instagram">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
                  <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.254-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
                </svg>
              </SocialIcon>
            </div>
          </div>

          <button
            type="button"
            onClick={scrollToTop}
            className="group flex w-fit items-center gap-2 text-xs font-medium tracking-[0.2em] text-ink-on-dark uppercase"
          >
            <span
              className="transition-transform duration-300 group-hover:-translate-y-0.5"
              aria-hidden
            >
              ↑
            </span>
            Back to top
          </button>
        </div>
      </div>

      <div className="px-[5vw] pb-10">
        <p className="text-[11px] tracking-[0.08em] text-ink-muted uppercase">
          Copyright {year} Novin Nosaz. All rights reserved.
        </p>
      </div>
    </footer>
  );
}