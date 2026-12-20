import { useEffect, useRef, useState, type CSSProperties } from "react";
import { motion, useReducedMotion } from "motion/react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";
import TerminalTitleSweep from "@/components/kit/TerminalTitleSweep";
import { TrendingUp, Calendar, ShieldCheck } from "lucide-react";
import Media from "@/components/kit/Media";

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
  traderPhoto?: string;
};

const pad = (n: number) => String(n).padStart(2, "0");

const box = {
  left: "var(--scan-x, -200vw)",
  top: "var(--scan-y, 0px)",
  width: "var(--scan-w, 0px)",
  height: "var(--scan-h, 0px)",
  opacity: "var(--scan-o, 0)",
} as CSSProperties;

const TRADER_PHOTO = "https://storage.googleapis.com/webild/users/user_3Nke5rZaTSvjAyBqPLQJCG0OYYV/uploaded-1797797820960-6xb10p6m.jpg";

const ProcessParticleGate = ({
  label = "How it works",
  title = "One system from start to finish",
  description,
  items = [],
  scanLabel = "Trading Account Window",
  scanMeta = "Account Growth",
  ariaLabel,
  className,
  traderPhoto = TRADER_PHOTO,
}: ProcessParticleGateProps) => {
  const reduce = useReducedMotion();
  const total = items.length;
  const sectionRef = useRef<HTMLElement>(null);

  const [day, setDay] = useState(1);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      if (!sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      const totalScrollable = rect.height - window.innerHeight;
      if (totalScrollable <= 0) return;

      const currentScroll = Math.max(0, Math.min(-rect.top, totalScrollable));
      const p = Math.max(0, Math.min(1, currentScroll / totalScrollable));

      const currentDay = Math.min(30, Math.max(1, Math.floor(1 + p * 29)));

      setProgress(p);
      setDay(currentDay);
    };

    const onScroll = () => {
      animationFrameId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  const currentBalance = Math.round(100000 + progress * 27533);
  const currentProfitPercent = (progress * 27.53).toFixed(2);
  const formattedBalance = `$${currentBalance.toLocaleString("en-US")}`;

  return (
    <section ref={sectionRef} data-particle="scan" aria-label={ariaLabel ?? title} className={cn("relative z-[1] overflow-clip py-[var(--section-space)] text-deep-foreground", className)}>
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

        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left Pinned Scroll Trading Performance Window */}
          <div className="lg:sticky lg:top-[6rem] lg:col-span-6 flex flex-col gap-4">
            <div className="relative rounded-[var(--radius-card)] border border-[var(--accent)]/30 bg-card/95 p-5 shadow-[0_20px_60px_rgba(0,0,0,0.8)] backdrop-blur-xl">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-border pb-3.5">
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="h-3 w-3 rounded-full bg-red-500/80 inline-block" />
                    <span className="h-3 w-3 rounded-full bg-yellow-500/80 inline-block" />
                    <span className="h-3 w-3 rounded-full bg-green-500/80 inline-block" />
                  </div>
                  <span className="ml-2 font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
                    GOLDENFELLER / LIVE TRADING WINDOW
                  </span>
                </div>
                <div className="flex items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2.5 py-1 font-mono text-[11px] font-semibold text-[var(--accent)]">
                  <Calendar className="h-3.5 w-3.5" />
                  Day {day} / 30
                </div>
              </div>

              {/* Trader Identity Card Bar */}
              <div className="mt-4 flex items-center justify-between rounded-xl border border-border bg-muted/50 p-3">
                <div className="flex items-center gap-3">
                  <div className="relative h-12 w-12 overflow-hidden rounded-full border border-[var(--accent)] shadow-md shrink-0">
                    <Media
                      src={traderPhoto}
                      alt="Illia - Lead Quantitative Trader"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <p className="font-[family-name:var(--font-heading)] text-sm font-bold text-foreground">
                        Illia
                      </p>
                      <ShieldCheck className="h-3.5 w-3.5 text-[var(--accent)]" />
                    </div>
                    <p className="font-mono text-[11px] text-muted-foreground">
                      Lead Quantitative Trader & Founder
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <span className="rounded-full bg-[var(--accent)]/20 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-[var(--accent)] uppercase border border-[var(--accent)]/30">
                    XAUUSD Gold Model
                  </span>
                </div>
              </div>

              {/* Main Performance Ticker */}
              <div className="mt-5 grid grid-cols-2 gap-4 rounded-xl border border-border bg-muted/40 p-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Account Balance
                  </p>
                  <p className="font-mono text-xl font-extrabold tracking-tight text-foreground mt-1">
                    {formattedBalance}
                  </p>
                </div>
                <div className="text-right">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                    Profit Growth
                  </p>
                  <p className="flex items-center justify-end gap-1 font-mono text-xl font-bold text-[var(--accent)] mt-1">
                    <TrendingUp className="h-4 w-4" />
                    +{currentProfitPercent}%
                  </p>
                </div>
              </div>

              {/* Scroll Progress Chart Visual */}
              <div className="mt-4 rounded-xl border border-border bg-muted/40 p-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Day 1 ($100,000)
                  </span>
                  <span className="font-mono text-[11px] font-semibold text-[var(--accent)]">
                    Day {day} • {formattedBalance}
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    Day 30 ($127,533)
                  </span>
                </div>

                {/* SVG Curve Line */}
                <div className="relative h-20 w-full overflow-hidden rounded-lg bg-background p-2 border border-border/60">
                  <svg className="h-full w-full" viewBox="0 0 100 60" preserveAspectRatio="none">
                    <defs>
                      <linearGradient id="goldGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.4" />
                        <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.0" />
                      </linearGradient>
                    </defs>
                    <path
                      d="M 0 50 Q 25 45, 50 30 T 100 10 L 100 60 L 0 60 Z"
                      fill="url(#goldGradient)"
                    />
                    <path
                      d="M 0 50 Q 25 45, 50 30 T 100 10"
                      fill="none"
                      stroke="var(--accent)"
                      strokeWidth="3"
                    />
                    {/* Dynamic Point Indicator */}
                    <circle
                      cx={Math.max(4, Math.min(96, progress * 96))}
                      cy={50 - progress * 40}
                      r="4"
                      fill="var(--accent)"
                      className="shadow-[0_0_12px_var(--accent)]"
                    />
                  </svg>
                </div>

                {/* Progress bar */}
                <div className="mt-3 h-2 w-full overflow-hidden rounded-full bg-border">
                  <div
                    className="h-full bg-[var(--accent)] transition-all duration-150 ease-out shadow-[0_0_10px_var(--accent)]"
                    style={{ width: `${Math.max(3, progress * 100)}%` }}
                  />
                </div>
              </div>

              {/* Split info banner */}
              <div className="mt-4 flex items-center justify-between rounded-lg border border-[var(--accent)]/20 bg-[var(--accent)]/5 px-3.5 py-2.5">
                <span className="font-mono text-[11px] font-semibold uppercase text-foreground">
                  Investor Profit Share
                </span>
                <span className="font-mono text-[11px] font-bold text-[var(--accent)]">
                  56% Investor / 44% Trader Split
                </span>
              </div>
            </div>
          </div>

          {/* Right Process Steps List */}
          <ol className="flex flex-col gap-[15svh] py-[5svh] lg:col-span-6">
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
      </div>
    </section>
  );
};

export default ProcessParticleGate;

