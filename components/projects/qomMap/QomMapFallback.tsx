export function QomMapFallback() {
  return (
    <div
      className="flex h-full min-h-[min(100vh,56rem)] w-full items-center justify-center bg-surface-light px-6 text-center"
      role="img"
      aria-label="نقشه پروژه‌های قم — پیش‌نمایش ثابت"
    >
      <p className="max-w-md text-sm leading-relaxed text-ink-muted">
        نمایش سه‌بعدی نقشه در این مرورگر در دسترس نیست. لیست پروژه‌ها را در{" "}
        <a href="/projects" className="text-ink underline decoration-hero-accent/60">
          صفحه پروژه‌ها
        </a>{" "}
        ببینید یا صفحه را یک‌بار بازنشانی کنید.
      </p>
    </div>
  );
}