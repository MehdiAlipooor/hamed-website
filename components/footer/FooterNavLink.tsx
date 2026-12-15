type FooterNavLinkProps = {
  href: string;
  label: string;
};

/** Nordå-style split-letter hover (vertical slide) */
export function FooterNavLink({ href, label }: FooterNavLinkProps) {
  return (
    <a
      href={href}
      aria-label={label}
      className="group block w-fit py-0.5 text-2xl font-medium tracking-tight text-ink-on-dark md:text-[1.75rem] md:leading-tight"
    >
      {label.split("").map((char, index) => (
        <span
          key={`${char}-${index}`}
          className="relative inline-block h-[1.12em] overflow-hidden align-top"
        >
          <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:-translate-y-1/2">
            <span className="block">{char === " " ? "\u00A0" : char}</span>
            <span className="block" aria-hidden>
              {char === " " ? "\u00A0" : char}
            </span>
          </span>
        </span>
      ))}
    </a>
  );
}