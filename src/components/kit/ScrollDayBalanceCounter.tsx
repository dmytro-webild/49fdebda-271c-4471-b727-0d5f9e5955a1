import { useEffect, useState } from "react";
import { TrendingUp, Calendar } from "lucide-react";

export default function ScrollDayBalanceCounter() {
  const [day, setDay] = useState(1);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let animationFrameId: number;

    const handleScroll = () => {
      const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (scrollHeight <= 0) return;
      
      const currentScroll = Math.max(0, Math.min(window.scrollY, scrollHeight));
      const p = currentScroll / scrollHeight;
      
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
  const profitPercent = (progress * 27.53).toFixed(2);

  return (
    <div className="fixed bottom-5 right-5 z-40 w-[280px] rounded-[calc(var(--radius-card)*0.85)] border border-[var(--border)] bg-[var(--card)]/90 p-4 text-[var(--foreground)] shadow-[0_12px_40px_rgba(0,0,0,0.5)] backdrop-blur-xl transition-all duration-300 hover:border-[var(--accent)]/50 sm:bottom-6 sm:right-6">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--border)]/70 pb-2.5">
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--accent)] opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--accent)]" />
          </span>
          <span className="font-mono text-[length:var(--text-label)] font-semibold uppercase tracking-[var(--label-tracking)] text-[var(--muted-foreground)]">
            Account Growth
          </span>
        </div>
        <span className="flex items-center gap-1 rounded-full bg-[var(--accent)]/15 px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent)] border border-[var(--accent)]/20">
          <Calendar className="h-3 w-3" />
          Day {day} / 30
        </span>
      </div>

      <div className="mt-3 flex items-baseline justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[var(--label-tracking)] text-[var(--muted-foreground)]">
            Balance: ${currentBalance.toLocaleString("en-US")}
          </p>
          <p className="[font-family:var(--font-heading)] text-lg font-bold tracking-tight text-[var(--foreground)] mt-0.5">
            Active Growth
          </p>
        </div>
        <div className="text-right">
          <p className="flex items-center justify-end gap-0.5 font-mono text-[11px] font-semibold text-[var(--accent)]">
            <TrendingUp className="h-3 w-3" />
            +{profitPercent}%
          </p>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-3 h-1.5 w-full overflow-hidden rounded-full bg-[var(--border)]/80">
        <div
          className="h-full bg-[var(--accent)] transition-all duration-75 ease-out shadow-[0_0_8px_var(--accent)]"
          style={{ width: `${Math.max(3, progress * 100)}%` }}
        />
      </div>
    </div>
  );
}
