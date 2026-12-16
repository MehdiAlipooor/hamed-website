type FooterNavLinkProps = {
  href: string;
  label: string;
};

/** Vertical slide hover — whole label (per-character breaks Persian joining) */
export function FooterNavLink({ href, label }: FooterNavLinkProps) {
  return (
    <a
      href={href}
      className="group block w-fit py-0.5 text-2xl font-medium text-ink-on-dark md:text-[1.75rem] md:leading-tight"
    >
      <span className="relative inline-block h-[1.12em] overflow-hidden align-top">
        <span className="flex flex-col transition-transform duration-500 ease-[cubic-bezier(0.33,1,0.68,1)] group-hover:-translate-y-1/2">
          <span className="block">{label}</span>
          <span className="block" aria-hidden>
            {label}
          </span>
        </span>
      </span>
    </a>
  );
}