import type { CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";

const cn = (...inputs: ClassValue[]) => twMerge(clsx(inputs));

type Step = { title: string; description: string };

type ProcessParticleGateProps = {
  label?: string;
  title?: string;
  description?: string;
  items?: Step[];
  scanLabel?: string;
  scanMeta?: string;
  ariaLabel?: string;
  className?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

const box = {
  left: "var(--scan-x, -200vw)",
  top: "var(--scan-y, 0px)",
  width: "var(--scan-w, 0px)",
  height: "var(--scan-h, 0px)",
  opacity: "var(--scan-o, 0)",
} as CSSProperties;

const ProcessParticleGate = ({
  label = "How it works",
  title = "One system from start to finish",
  description,
  items = [],
  scanLabel = "Scan complete",
  scanMeta = "Step 2, 00:01:42",
  ariaLabel,
  className,
}: ProcessParticleGateProps) => {
  const reduce = useReducedMotion();
  const total = items.length;

  return (
    <section data-particle="scan" aria-label={ariaLabel ?? title} className={cn("relative z-[1] overflow-clip py-[var(--section-space)] text-deep-foreground", className)}>
      <div aria-hidden="true" style={box} className="pointer-events-none absolute">
        <div className="absolute left-0 top-0 size-[1.125rem] border-l-2 border-t-2 border-accent" />
        <div className="absolute right-0 top-0 size-[1.125rem] border-r-2 border-t-2 border-accent" />
        <div className="absolute bottom-0 left-0 size-[1.125rem] border-b-2 border-l-2 border-accent" />
        <div className="absolute bottom-0 right-0 size-[1.125rem] border-b-2 border-r-2 border-accent" />
        <div style={{ top: "calc(var(--scan-p, 0) * 100%)" }} className="absolute inset-x-[0.875rem] h-px bg-accent/60" />
        <div className="absolute bottom-full left-0 mb-[0.5rem] flex items-center gap-[0.5rem]">
          <div className="size-[0.375rem] shrink-0 rounded-full bg-accent" />
          <p className="whitespace-nowrap font-mono text-[length:var(--text-label)] font-semibold uppercase leading-none tracking-[var(--label-tracking)] text-accent">{scanLabel}</p>
        </div>
        <p className="absolute right-0 top-full mt-[0.5rem] whitespace-nowrap font-mono text-[length:var(--text-label)] font-semibold uppercase leading-none tracking-[var(--label-tracking)] text-[color-mix(in_srgb,var(--deep-foreground)_65%,var(--deep))]">
          {scanMeta}
        </p>
      </div>

      <div className="relative mx-auto w-[var(--container)]">
        <div className="mx-auto flex max-w-[56rem] flex-col items-center text-center">
          {label && <p className="text-[length:var(--text-body-lg)] leading-[1.3] text-[color-mix(in_srgb,var(--deep-foreground)_65%,var(--deep))]">{label}</p>}
          <TerminalTitleSweep
            text={title}
            from="color-mix(in srgb, var(--deep-foreground) 22%, var(--deep))"
            final="var(--deep-foreground)"
            className={cn("max-w-[16em] text-balance text-[length:var(--text-h1)] leading-[1] tracking-[var(--heading-tracking)] [font-family:var(--font-heading)] [font-weight:var(--heading-weight)] [overflow-wrap:anywhere]", label && "mt-[clamp(0.75rem,1.4vw,1.25rem)]")}
          />
          {description && (
            <p className="mt-[clamp(1.25rem,2.4vw,2rem)] max-w-[40rem] text-pretty text-[length:var(--text-body)] leading-[1.4] tracking-[0.02em] text-[color-mix(in_srgb,var(--deep-foreground)_65%,var(--deep))]">{description}</p>
          )}
        </div>

        <ol className="flex flex-col gap-[50svh] py-[30svh] lg:w-[min(32rem,44%)] lg:gap-[42svh]">
          {items.map((step, index) => (
            <motion.li
              key={`${index}-${step.title}`}
              initial={reduce ? false : { opacity: 0.28 }}
              whileInView={{ opacity: 1 }}
              viewport={{ margin: "-35% 0px -35% 0px" }}
              transition={{ duration: 0.6 }}
              className="flex flex-col border-t border-[color-mix(in_srgb,var(--deep-foreground)_20%,transparent)] pt-[1.25rem]"
            >
              <div className="flex items-center gap-[0.75rem]">
                <p aria-hidden="true" className="rounded-[0.25rem] bg-accent px-[0.4375rem] py-[0.3125rem] font-mono text-[length:var(--text-label)] font-semibold leading-none tracking-[0.08em] text-accent-foreground">{pad(index + 1)}</p>
                <p aria-hidden="true" className="font-mono text-[length:var(--text-label)] uppercase leading-none tracking-[var(--label-tracking)] text-[color-mix(in_srgb,var(--deep-foreground)_65%,var(--deep))]">/ {pad(total)}</p>
              </div>
              <h3 className="mt-[1rem] text-balance text-[length:var(--text-h3)] leading-[1.15] tracking-[-0.02em] [font-family:var(--font-heading)] [overflow-wrap:anywhere]">{step.title}</h3>
              <p className="mt-[0.75rem] max-w-[30rem] text-pretty text-[length:var(--text-body)] leading-[1.45] text-[color-mix(in_srgb,var(--deep-foreground)_72%,var(--deep))]">{step.description}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
};

export default ProcessParticleGate;
