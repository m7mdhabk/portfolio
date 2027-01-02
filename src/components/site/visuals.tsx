import { useEffect, useRef } from "react";
import type { ReactNode } from "react";

import { clsx as cn } from "clsx";

/** Fades content in the first time it scrolls into view. */
export function Reveal({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("in");
            observer.unobserve(entry.target);
          }
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={cn("reveal", className)}>
      {children}
    </div>
  );
}

const layers = [
  { y: 176, label: "UI", sub: "interface" },
  { y: 250, label: "API", sub: "server" },
  { y: 324, label: "DATA", sub: "storage" },
];

const SHIELD = "M240 34 418 92v168c0 108-74 186-178 228C136 446 62 368 62 260V92z";

/** The site's signature drawing: interface, server and data layers inside a shield. */
export function ShieldVisual({ label, className }: { label: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 480 520"
      role="img"
      aria-label={label}
      direction="ltr"
      className={cn("h-auto w-full", className)}
      fill="none"
    >
      {/* registration marks */}
      <g className="stroke-border-strong" strokeWidth="1">
        <path d="M8 24V8h16M472 24V8h-16M8 496v16h16M472 496v16h-16" />
        <path d="M240 0v14M240 506v14M0 260h14M466 260h14" />
      </g>
      <path d={SHIELD} className="fill-card/60 stroke-border-strong" strokeWidth="1" />
      <path
        d={SHIELD}
        className="trace stroke-primary"
        strokeWidth="1.5"
        strokeDasharray="220 480"
        strokeLinecap="round"
      />
      <path
        d="M240 62 392 112v148c0 92-62 160-152 198C150 420 88 352 88 260V112z"
        className="stroke-border"
        strokeWidth="1"
        strokeDasharray="2 6"
      />
      {[...layers].reverse().map((layer, i) => {
        const top = layer.label === "UI";
        return (
          <g
            key={layer.label}
            className="float-layer"
            data-layer={i}
          >
            <path
              d={`M240 ${layer.y - 44} 356 ${layer.y} 240 ${layer.y + 44} 124 ${layer.y}z`}
              className={cn(
                top ? "fill-primary/15 stroke-primary" : "fill-background/80 stroke-border-strong",
              )}
              strokeWidth={top ? 1.5 : 1}
              strokeLinejoin="round"
            />
            <path
              d={`M124 ${layer.y}v10l116 44 116-44v-10`}
              className={top ? "stroke-primary/60" : "stroke-border"}
              strokeWidth="1"
              strokeLinejoin="round"
            />
            <path
              d={`M356 ${layer.y}h62`}
              className="stroke-border-strong"
              strokeWidth="1"
              strokeDasharray="2 4"
            />
            <circle
              cx="356"
              cy={layer.y}
              r="2.5"
              className={top ? "fill-primary" : "fill-muted-foreground"}
            />
            <text
              x="426"
              y={layer.y - 2}
              className={cn("font-mono text-[11px]", top ? "fill-primary" : "fill-foreground")}
            >
              {layer.label}
            </text>
            <text x="426" y={layer.y + 12} className="fill-muted-foreground font-mono text-[9px]">
              {layer.sub}
            </text>
          </g>
        );
      })}
      <text x="24" y="40" className="fill-muted-foreground font-mono text-[9px]">
        FIG. 01
      </text>
      <text x="24" y="500" className="fill-muted-foreground font-mono text-[9px]">
        BUILD / PROTECT
      </text>
    </svg>
  );
}

export function PlaceholderTag({ children }: { children: ReactNode }) {
  return (
    <span className="label-mono inline-flex items-center rounded-sm border border-dashed border-border-strong px-1.5 py-0.5 text-muted-foreground">
      {children}
    </span>
  );
}
