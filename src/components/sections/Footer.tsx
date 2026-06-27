import { ArrowUpRight } from "@phosphor-icons/react/dist/ssr";

export function Footer() {
  return (
    <footer
      id="footer"
      className="border-t border-white/5 bg-background px-6 py-14 md:px-10 md:py-16"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-10">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div className="flex flex-col gap-3">
            <div className="flex items-center gap-2.5 font-mono text-[11px] font-semibold uppercase tracking-[0.32em] text-foreground">
              <span
                aria-hidden
                className="inline-block h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_rgba(212,162,47,0.9)]"
              />
              Zarifjon A&apos;zamov
            </div>
            <p className="max-w-[38ch] font-sans text-sm leading-relaxed text-zinc-400">
              Full-Stack Developer &mdash; React, Next.js, Node.js.
              Yangi loyihalar va hamkorlik uchun bog&apos;laning.
            </p>
            <a
              href="mailto:devazamov0@gmail.com"
              className="font-mono text-[13px] text-accent transition-colors hover:text-foreground"
            >
              devazamov0@gmail.com
            </a>
            <a
              href="tel:+998950328088"
              className="font-mono text-[13px] text-zinc-400 transition-colors hover:text-foreground"
            >
              +998 95 032 80 88
            </a>
          </div>

          <nav className="grid grid-cols-2 gap-x-10 gap-y-3 md:grid-cols-3">
            {[
              ["GitHub", "https://github.com/devazamov"],
              ["Telegram", "https://t.me/devazamov"],
              ["Instagram", "https://instagram.com/devazamov"],
              ["YouTube", "https://youtube.com/@devazamov"],
              ["Email", "mailto:devazamov0@gmail.com"],
              ["Phone", "tel:+998950328088"],
            ].map(([name, href]) => (
              <a
                key={name}
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="group flex flex-col gap-1"
              >
                <span className="font-sans text-[13px] font-medium text-foreground transition-colors group-hover:text-accent">
                  {name}
                  <ArrowUpRight
                    size={11}
                    weight="bold"
                    className="ml-1 inline-block align-baseline opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-500">
                  Connect
                </span>
              </a>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2 border-t border-white/5 pt-6 font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-500 md:flex-row md:items-center md:justify-between">
          <span>Jizzax, O&apos;zbekiston &nbsp;&middot;&nbsp; Full-Stack Developer</span>
          <span>Available for work</span>
        </div>
      </div>
    </footer>
  );
}
