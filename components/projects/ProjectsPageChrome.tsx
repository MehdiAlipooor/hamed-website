import Image from "next/image";
import Link from "next/link";

export function ProjectsPageChrome({
  backHref = "/",
  backLabel = "صفحه اصلی",
}: {
  backHref?: string;
  backLabel?: string;
}) {
  return (
    <header className="projects-chrome border-b border-ink/8 bg-surface-light">
      <div className="projects-page-shell flex items-center justify-between gap-6 py-5 md:py-6">
        <Link
          href="/"
          className="hero-logo-glass inline-block shrink-0 rounded-2xl p-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-hero-accent sm:p-2.5"
        >
          <Image
            src="/logo.png"
            alt="نوینو"
            width={320}
            height={320}
            sizes="(min-width: 1024px) 160px, (min-width: 768px) 132px, 112px"
            className="h-[5.5rem] w-auto sm:h-24 md:h-28 lg:h-32"
            priority
          />
        </Link>
        <nav className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-medium text-ink-muted md:text-sm">
          <Link
            href="/projects"
            className="transition-colors hover:text-ink focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-hero-accent"
          >
            پروژه‌ها
          </Link>
          <Link
            href={backHref}
            className="text-ink transition-opacity hover:opacity-70 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-hero-accent"
          >
            {backLabel}
          </Link>
        </nav>
      </div>
    </header>
  );
}