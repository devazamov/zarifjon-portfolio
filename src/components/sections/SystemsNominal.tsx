"use client";

import Image from "next/image";
import { ArrowUpRight } from "@phosphor-icons/react";
import { EyebrowBadge } from "@/components/ui/EyebrowBadge";
import { HudFrame } from "@/components/ui/HudFrame";
import { AnimatedItem, AnimatedSection } from "@/components/ui/AnimatedSection";

const telemetry = [
  { label: "Tajriba", value: "1.5 yil", note: "Middle Full-Stack Developer" },
  { label: "Asosiy Stack", value: "React / Next", note: "Node.js, TypeScript" },
  { label: "Yo'nalish", value: "Full-Stack", note: "Frontend + Backend" },
  { label: "Javob Vaqti", value: "< 24 soat", note: "Yangi loyihalar uchun" },
];

export function SystemsNominal() {
  return (
    <section
      id="systems"
      className="relative border-t border-white/5 bg-background px-6 pb-28 pt-24 md:px-10 md:pb-40 md:pt-32"
    >
      <div className="mx-auto flex max-w-[1400px] flex-col gap-16 md:grid md:grid-cols-[5fr_4fr] md:gap-20">
        <AnimatedSection className="flex flex-col gap-8">
          <AnimatedItem>
            <EyebrowBadge>SYSTEMS // NOMINAL</EyebrowBadge>
          </AnimatedItem>

          <AnimatedItem>
            <div className="relative aspect-[4/5] w-full max-w-[360px] overflow-hidden rounded-2xl border border-white/10 md:hidden">
              <Image
                src="/portrait/zarifjon.png"
                alt="Zarifjon A'zamov"
                fill
                className="object-cover"
                sizes="360px"
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 60%, rgba(10,10,11,0.7) 100%)",
                }}
              />
              <div className="pointer-events-none absolute left-3 top-3 text-accent">
                <HudFrame corner="tl" size={20} />
              </div>
              <div className="pointer-events-none absolute right-3 top-3 text-accent">
                <HudFrame corner="tr" size={20} />
              </div>
              <div className="pointer-events-none absolute bottom-3 left-3 text-accent">
                <HudFrame corner="bl" size={20} />
              </div>
              <div className="pointer-events-none absolute bottom-3 right-3 text-accent">
                <HudFrame corner="br" size={20} />
              </div>
            </div>
          </AnimatedItem>

          <AnimatedItem>
            <h2 className="max-w-[18ch] font-sans text-4xl font-semibold leading-[0.98] tracking-tighter text-foreground md:text-6xl">
              &ldquo;Va men&hellip; davom&hellip;{" "}
              <span className="text-accent">etaman.</span>&rdquo;
            </h2>
          </AnimatedItem>
          <AnimatedItem>
            <p className="max-w-[48ch] font-sans text-base leading-relaxed text-zinc-400 md:text-lg">
              React, Next.js va Node.js bilan zamonaviy veb-ilovalar quraman.
              Har bir loyiha — kelajakdagi katta g&apos;oyaning bir bosqichi.
              Quyida joriy stack va ishlash ko&apos;rsatkichlari.
            </p>
          </AnimatedItem>
          <AnimatedItem>
            <a
              href="#footer"
              className="group inline-flex items-center gap-2 self-start rounded-full border border-white/15 bg-white/[0.04] px-5 py-2.5 font-mono text-[11px] font-medium uppercase tracking-[0.22em] text-foreground backdrop-blur-md transition-all duration-200 hover:bg-white/[0.08] active:translate-y-[1px]"
            >
              Bog&apos;lanish
              <ArrowUpRight
                size={14}
                weight="bold"
                className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </a>
          </AnimatedItem>
        </AnimatedSection>

        <AnimatedSection className="flex flex-col gap-8 md:mt-3">
          <AnimatedItem>
            <div className="relative hidden aspect-[4/5] w-full overflow-hidden rounded-2xl border border-white/10 md:block">
              <Image
                src="/portrait/zarifjon.png"
                alt="Zarifjon A'zamov"
                fill
                className="object-cover"
                sizes="(min-width: 768px) 40vw, 360px"
                priority
              />
              <div
                className="pointer-events-none absolute inset-0"
                style={{
                  background:
                    "linear-gradient(180deg, transparent 55%, rgba(10,10,11,0.75) 100%)",
                }}
              />
              <div className="pointer-events-none absolute left-4 top-4 text-accent">
                <HudFrame corner="tl" size={24} />
              </div>
              <div className="pointer-events-none absolute right-4 top-4 text-accent">
                <HudFrame corner="tr" size={24} />
              </div>
              <div className="pointer-events-none absolute bottom-4 left-4 text-accent">
                <HudFrame corner="bl" size={24} />
              </div>
              <div className="pointer-events-none absolute bottom-4 right-4 text-accent">
                <HudFrame corner="br" size={24} />
              </div>
              <div className="pointer-events-none absolute bottom-5 left-5 flex items-center gap-2">
                <span className="inline-block h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_10px_rgba(212,162,47,0.85)]" />
                <span className="font-mono text-[10px] uppercase tracking-[0.28em] text-zinc-300">
                  Zarifjon A&apos;zamov
                </span>
              </div>
            </div>
          </AnimatedItem>

          <div className="flex flex-col divide-y divide-white/8 border-t border-white/8 font-mono">
            {telemetry.map((row) => (
              <AnimatedItem key={row.label}>
                <div className="flex items-baseline justify-between gap-6 py-5">
                  <div className="flex flex-col gap-1">
                    <span className="text-[10px] uppercase tracking-[0.28em] text-zinc-500">
                      {row.label}
                    </span>
                    <span className="font-sans text-[13px] text-zinc-400">
                      {row.note}
                    </span>
                  </div>
                  <span className="text-2xl font-semibold tracking-tight text-foreground md:text-3xl">
                    {row.value}
                  </span>
                </div>
              </AnimatedItem>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}
