import type { CSSProperties } from "react";

export type PosterScheme =
  | "bone"
  | "cream"
  | "ink"
  | "olive"
  | "midnight"
  | "brick"
  | "sand"
  | "forest"
  | "tan";

const SCHEMES: Record<
  PosterScheme,
  { bg: string; fg: string; accent: string }
> = {
  bone: { bg: "#f4f0e7", fg: "#171511", accent: "#b14e26" },
  cream: { bg: "#ecdfc4", fg: "#2a1d10", accent: "#7a3e15" },
  ink: { bg: "#0f0f0f", fg: "#f4f0e7", accent: "#d6c9b4" },
  olive: { bg: "#4d4d2c", fg: "#efeadc", accent: "#dec47a" },
  midnight: { bg: "#0e1a30", fg: "#e7ddc7", accent: "#d6a85c" },
  brick: { bg: "#7a2e2e", fg: "#f4e9d3", accent: "#e8c597" },
  sand: { bg: "#d6c9b4", fg: "#2a2418", accent: "#7a2e2e" },
  forest: { bg: "#1f3a2e", fg: "#edd9b0", accent: "#d8a45d" },
  tan: { bg: "#b09572", fg: "#1a140a", accent: "#3a2410" },
};

export type PosterProps = {
  scheme: PosterScheme;
  /** Use "|" to split into lines. */
  slogan: string;
  topLeft?: string;
  topRight?: string;
  bottomLeft?: string;
  bottomRight?: string;
  /** When set, renders an oversized number with slogan as small caption underneath. */
  bigNumber?: string;
  /** Visual variant. */
  variant?: "solid" | "outline" | "rule";
  className?: string;
  /** When true, hides top/bottom marks (used for tiny ring cards). */
  bare?: boolean;
};

export default function Poster({
  scheme,
  slogan,
  topLeft,
  topRight,
  bottomLeft,
  bottomRight,
  bigNumber,
  variant = "solid",
  className = "",
  bare = false,
}: PosterProps) {
  const s = SCHEMES[scheme];
  const lines = slogan.split("|").map((l) => l.trim()).filter(Boolean);
  const longest = Math.max(...lines.map((l) => l.length), 1);
  // ~0.55em per character at this weight; we want lines to fill ~80% of width
  const baseFs = Math.min(80 / longest / 0.55, 26);
  const fsVar = `${baseFs.toFixed(2)}cqw`;
  // shrink line-height further when many lines
  const lineHeight = lines.length >= 3 ? 0.96 : 0.92;

  const showTop = !bare && (topLeft || topRight);
  const showBottom = !bare && (bottomLeft || bottomRight);

  return (
    <div
      className={`poster relative w-full h-full overflow-hidden select-none ${className}`}
      style={
        {
          background: s.bg,
          color: s.fg,
          fontFamily:
            "var(--font-display-latin), var(--font-tc), system-ui, sans-serif",
          containerType: "inline-size",
        } as CSSProperties
      }
    >
      {showTop && (
        <div
          className="absolute flex justify-between items-center"
          style={{
            top: "5cqw",
            left: "6cqw",
            right: "6cqw",
            fontSize: "3.2cqw",
            letterSpacing: "0.16em",
            fontWeight: 600,
            textTransform: "uppercase",
            paddingBottom: "2.5cqw",
            borderBottom: `1px solid ${s.fg}33`,
          }}
        >
          <span>{topLeft ?? "PROOF."}</span>
          <span style={{ color: s.accent }}>{topRight}</span>
        </div>
      )}

      {variant === "rule" && !bigNumber && (
        <>
          <div
            className="absolute"
            style={{
              top: "32%",
              left: 0,
              right: 0,
              height: "1px",
              background: `${s.fg}22`,
            }}
          />
          <div
            className="absolute"
            style={{
              bottom: "32%",
              left: 0,
              right: 0,
              height: "1px",
              background: `${s.fg}22`,
            }}
          />
        </>
      )}

      {bigNumber ? (
        <div className="absolute inset-0 grid place-items-center">
          <div className="text-center" style={{ padding: "5cqw" }}>
            <div
              style={{
                fontSize: bigNumber.length <= 2 ? "62cqw" : "44cqw",
                fontWeight: 800,
                lineHeight: 0.85,
                letterSpacing: "-0.04em",
                color: variant === "outline" ? "transparent" : s.fg,
                WebkitTextStroke:
                  variant === "outline" ? `0.6cqw ${s.fg}` : undefined,
              }}
            >
              {bigNumber}
            </div>
            {slogan && (
              <div
                style={{
                  fontSize: "4.8cqw",
                  letterSpacing: "0.22em",
                  fontWeight: 600,
                  textTransform: "uppercase",
                  marginTop: "5cqw",
                  color: s.accent,
                }}
              >
                {slogan}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div
          className="absolute inset-0 grid place-items-center"
          style={{ padding: "8cqw" }}
        >
          <div className="text-center w-full">
            {lines.map((line, i) => (
              <div
                key={i}
                style={{
                  fontSize: fsVar,
                  fontWeight: 800,
                  lineHeight,
                  letterSpacing: "-0.025em",
                  textTransform: "uppercase",
                  whiteSpace: "nowrap",
                  color: variant === "outline" ? "transparent" : s.fg,
                  WebkitTextStroke:
                    variant === "outline" ? `0.5cqw ${s.fg}` : undefined,
                }}
              >
                {line}
              </div>
            ))}
          </div>
        </div>
      )}

      {showBottom && (
        <div
          className="absolute flex justify-between items-center"
          style={{
            bottom: "5cqw",
            left: "6cqw",
            right: "6cqw",
            fontSize: "3.2cqw",
            letterSpacing: "0.16em",
            fontWeight: 600,
            textTransform: "uppercase",
          }}
        >
          <span style={{ color: s.accent }}>{bottomLeft}</span>
          <span>{bottomRight}</span>
        </div>
      )}
    </div>
  );
}
