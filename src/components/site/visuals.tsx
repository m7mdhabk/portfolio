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
      style={{ direction: "ltr" }}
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
            style={{ animationDelay: `${(2 - i) * 0.6}s` }}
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

/** Abstract interface sketch used until real project screenshots are supplied. */
export function ProjectPreview({
  variant,
  label,
  className,
}: {
  variant: number;
  label: string;
  className?: string;
}) {
  const v = variant % 3;
  return (
    <svg
      viewBox="0 0 640 400"
      role="img"
      aria-label={label}
      style={{ direction: "ltr" }}
      className={cn("h-auto w-full", className)}
      fill="none"
    >
      <rect width="640" height="400" className="fill-surface" />
      <g className="stroke-grid" strokeWidth="1">
        {Array.from({ length: 13 }, (_, i) => (
          <path key={`v${i}`} d={`M${(i + 1) * 46} 0v400`} />
        ))}
        {Array.from({ length: 8 }, (_, i) => (
          <path key={`h${i}`} d={`M0 ${(i + 1) * 46}h640`} />
        ))}
      </g>
      <rect
        x="64"
        y="52"
        width="512"
        height="316"
        rx="8"
        className="fill-card stroke-border-strong"
      />
      <path d="M64 84h512" className="stroke-border" />
      <circle cx="84" cy="68" r="3.5" className="fill-border-strong" />
      <circle cx="98" cy="68" r="3.5" className="fill-border-strong" />
      <circle cx="112" cy="68" r="3.5" className="fill-border-strong" />
      <rect x="240" y="62" width="160" height="12" rx="6" className="fill-muted" />
      {v === 0 && (
        <g>
          <rect x="88" y="108" width="120" height="236" rx="4" className="fill-muted" />
          <rect x="228" y="108" width="324" height="72" rx="4" className="fill-primary/15" />
          <rect x="244" y="128" width="140" height="10" rx="5" className="fill-primary" />
          <rect x="244" y="148" width="220" height="8" rx="4" className="fill-border-strong" />
          <rect x="228" y="196" width="154" height="148" rx="4" className="fill-muted" />
          <rect x="398" y="196" width="154" height="148" rx="4" className="fill-muted" />
        </g>
      )}
      {v === 1 && (
        <g>
          <rect x="88" y="108" width="200" height="12" rx="6" className="fill-primary" />
          <rect x="88" y="132" width="300" height="8" rx="4" className="fill-border-strong" />
          <path
            d="M88 320 150 270l56 28 70-76 62 40 70-88 56 44 0 102H88z"
            className="fill-primary/12"
          />
          <path
            d="M88 320 150 270l56 28 70-76 62 40 70-88 56 44"
            className="stroke-primary"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M88 344h464" className="stroke-border-strong" />
        </g>
      )}
      {v === 2 && (
        <g>
          {[0, 1, 2, 3].map((row) => (
            <g key={row}>
              <rect
                x="88"
                y={108 + row * 60}
                width="464"
                height="46"
                rx="4"
                className={row === 1 ? "fill-primary/15" : "fill-muted"}
              />
              <rect
                x="104"
                y={126 + row * 60}
                width={row === 1 ? 180 : 140}
                height="10"
                rx="5"
                className={row === 1 ? "fill-primary" : "fill-border-strong"}
              />
              <rect
                x="484"
                y={123 + row * 60}
                width="52"
                height="16"
                rx="8"
                className="fill-border-strong"
              />
            </g>
          ))}
        </g>
      )}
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
