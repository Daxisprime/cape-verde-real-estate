import type { ReactNode } from "react";

export const ZAPP_URL = "https://www.zappcv.com";

export type Agent = { name: string; whatsapp: string };

export type AssetProps = { agent: Agent; qrSrc: string | null };

const QR_PATH =
  "M0 0h7v1h-7zM8 0h1v1h-1zM11 0h1v1h-1zM13 0h1v1h-1zM18 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM10 1h1v1h-1zM13 1h2v1h-2zM16 1h1v1h-1zM18 1h1v1h-1zM24 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h4v1h-4zM13 2h2v1h-2zM16 2h1v1h-1zM18 2h1v1h-1zM20 2h3v1h-3zM24 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM10 3h4v1h-4zM18 3h1v1h-1zM20 3h3v1h-3zM24 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h3v1h-3zM14 4h1v1h-1zM18 4h1v1h-1zM20 4h3v1h-3zM24 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM11 5h4v1h-4zM18 5h1v1h-1zM24 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h7v1h-7zM12 7h1v1h-1zM0 8h1v1h-1zM2 8h1v1h-1zM6 8h2v1h-2zM9 8h1v1h-1zM11 8h2v1h-2zM15 8h1v1h-1zM19 8h1v1h-1zM22 8h1v1h-1zM24 8h1v1h-1zM0 9h1v1h-1zM2 9h4v1h-4zM8 9h1v1h-1zM10 9h3v1h-3zM15 9h5v1h-5zM21 9h1v1h-1zM23 9h2v1h-2zM0 10h1v1h-1zM3 10h2v1h-2zM6 10h2v1h-2zM10 10h2v1h-2zM14 10h3v1h-3zM18 10h1v1h-1zM21 10h2v1h-2zM24 10h1v1h-1zM0 11h1v1h-1zM2 11h1v1h-1zM4 11h2v1h-2zM7 11h2v1h-2zM10 11h3v1h-3zM14 11h1v1h-1zM17 11h3v1h-3zM21 11h1v1h-1zM0 12h3v1h-3zM6 12h1v1h-1zM8 12h2v1h-2zM15 12h1v1h-1zM18 12h1v1h-1zM24 12h1v1h-1zM1 13h5v1h-5zM8 13h1v1h-1zM10 13h1v1h-1zM13 13h1v1h-1zM15 13h5v1h-5zM23 13h2v1h-2zM0 14h3v1h-3zM6 14h2v1h-2zM9 14h1v1h-1zM11 14h1v1h-1zM15 14h1v1h-1zM18 14h1v1h-1zM21 14h2v1h-2zM24 14h1v1h-1zM3 15h2v1h-2zM7 15h2v1h-2zM14 15h1v1h-1zM17 15h5v1h-5zM0 16h2v1h-2zM4 16h3v1h-3zM8 16h2v1h-2zM11 16h2v1h-2zM15 16h6v1h-6zM23 16h1v1h-1zM8 17h2v1h-2zM12 17h2v1h-2zM16 17h1v1h-1zM20 17h1v1h-1zM24 17h1v1h-1zM0 18h7v1h-7zM8 18h1v1h-1zM10 18h1v1h-1zM12 18h2v1h-2zM16 18h1v1h-1zM18 18h1v1h-1zM20 18h1v1h-1zM24 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM11 19h2v1h-2zM14 19h3v1h-3zM20 19h1v1h-1zM24 19h1v1h-1zM0 20h1v1h-1zM2 20h3v1h-3zM6 20h1v1h-1zM10 20h1v1h-1zM13 20h8v1h-8zM24 20h1v1h-1zM0 21h1v1h-1zM2 21h3v1h-3zM6 21h1v1h-1zM9 21h1v1h-1zM13 21h1v1h-1zM16 21h1v1h-1zM20 21h1v1h-1zM22 21h2v1h-2zM0 22h1v1h-1zM2 22h3v1h-3zM6 22h1v1h-1zM8 22h2v1h-2zM11 22h1v1h-1zM15 22h1v1h-1zM17 22h1v1h-1zM19 22h3v1h-3zM23 22h2v1h-2zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM13 23h1v1h-1zM15 23h6v1h-6zM0 24h7v1h-7zM8 24h1v1h-1zM11 24h3v1h-3zM16 24h2v1h-2zM21 24h1v1h-1zM24 24h1v1h-1z";

export function QrCode({ src, size }: { src: string | null; size: string }) {
  if (src) {
    return (
      <img
        src={src}
        alt="QR code"
        style={{ width: size, height: size, imageRendering: "pixelated" }}
        className="block bg-white object-contain"
      />
    );
  }
  return (
    <svg
      viewBox="-3 -3 31 31"
      style={{ width: size, height: size }}
      className="block bg-white"
      shapeRendering="crispEdges"
      role="img"
      aria-label={`QR code para ${ZAPP_URL}`}
    >
      <rect x="-3" y="-3" width="31" height="31" fill="#FFFFFF" />
      <path d={QR_PATH} fill="#0F172A" />
    </svg>
  );
}

type Tone = "light" | "dark";

export function ZappMark({
  size,
  tone,
  dot = "#16A34A",
}: {
  size: string;
  tone: Tone;
  dot?: string;
}) {
  return (
    <span
      className="inline-flex items-baseline font-bold leading-none"
      style={{ fontSize: size, letterSpacing: "-0.04em", color: tone === "dark" ? "#FFFFFF" : "#0F172A" }}
    >
      Zapp
      <span
        aria-hidden
        className="inline-block rounded-full"
        style={{ width: "0.2em", height: "0.2em", background: dot, marginLeft: "0.06em" }}
      />
    </span>
  );
}

export function ProCvMark({ size, tone }: { size: string; tone: Tone }) {
  const color = tone === "dark" ? "#FFFFFF" : "#2563EB";
  return (
    <span
      className="inline-flex items-center font-bold leading-none"
      style={{ fontSize: size, letterSpacing: "-0.025em", color }}
    >
      pro
      <span
        aria-hidden
        className="inline-block rounded-full"
        style={{ width: "0.24em", height: "0.24em", background: "#DC2626", margin: "0 0.05em", transform: "translateY(0.06em)" }}
      />
      cv
    </span>
  );
}

const ICONS = {
  whatsapp: (
    <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
  ),
  globe: (
    <>
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z" />
    </>
  ),
  link: (
    <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71" />
  ),
  target: (
    <>
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="6" />
      <circle cx="12" cy="12" r="2" />
    </>
  ),
  eye: (
    <>
      <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
      <circle cx="12" cy="12" r="3" />
    </>
  ),
  shield: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10zM9 12l2 2 4-4" />,
  check: <path d="M20 6L9 17l-5-5" />,
  upload: <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M17 8l-5-5-5 5M12 3v12" />,
  printer: <path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2M6 14h12v8H6z" />,
};

export function Icon({
  name,
  size,
  color = "currentColor",
  strokeWidth = 2,
}: {
  name: keyof typeof ICONS;
  size: string;
  color?: string;
  strokeWidth?: number;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      style={{ width: size, height: size, flexShrink: 0 }}
      fill="none"
      stroke={color}
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden
    >
      {ICONS[name]}
    </svg>
  );
}

const PAGE_SIZES = {
  card: { w: "85mm", h: "55mm" },
  a5: { w: "148mm", h: "210mm" },
  a4: { w: "210mm", h: "297mm" },
} as const;

export function Sheet({
  page,
  label,
  className = "",
  children,
}: {
  page: keyof typeof PAGE_SIZES;
  label: string;
  className?: string;
  children: ReactNode;
}) {
  const { w, h } = PAGE_SIZES[page];
  return (
    <figure className="pk-figure flex flex-col items-start gap-2">
      <figcaption className="pk-noprint text-xs font-medium uppercase tracking-wider text-slate-500">
        {label} <span className="text-slate-400">· {w} × {h}</span>
      </figcaption>
      <div
        className={`pk-sheet pk-page-${page} relative overflow-hidden shadow-[0_1px_2px_rgba(15,23,42,0.06),0_8px_24px_rgba(15,23,42,0.10)] ${className}`}
        style={{ width: w, height: h }}
      >
        {children}
      </div>
    </figure>
  );
}
