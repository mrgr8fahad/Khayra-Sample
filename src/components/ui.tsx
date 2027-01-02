import Image from "next/image";
import Link from "next/link";
import logo1x from "@/assets/khayra-technologies-logo-1x.webp";
import logo2x from "@/assets/khayra-technologies-logo-2x.webp";

export function ArrowRight({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

// Khayra Technologies wordmark, sized from public/logo/khayra-technologies-logo.png.
// Ready-made files in both densities: smaller than next/image output and cached long-term.
const LOGO_RATIO = 1018 / 281;

export function Logo({ height = 48 }: { height?: number }) {
  return (
    <Link href="/" aria-label="Khayra Technologies home" style={{ display: "inline-flex" }}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={logo1x.src}
        srcSet={`${logo1x.src} 1x, ${logo2x.src} 2x`}
        alt="Khayra Technologies"
        width={Math.round(height * LOGO_RATIO)}
        height={height}
      />
    </Link>
  );
}

/** Lilac rounded square holding one of the pack's line icons. */
export function IconBadge({
  src,
  size = 48,
  className,
}: {
  src: string;
  size?: number;
  className?: string;
}) {
  return (
    <span
      className={className}
      style={{
        display: "inline-grid",
        placeItems: "center",
        flexShrink: 0,
        width: size,
        height: size,
        borderRadius: Math.round(size * 0.28),
        background: "var(--khayra-lilac)",
      }}
    >
      <Image src={src} alt="" width={size * 0.5} height={size * 0.5} unoptimized />
    </span>
  );
}
