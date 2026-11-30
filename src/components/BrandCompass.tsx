export function BrandCompass({ size = 43 }: { size?: number }) {
  return (
    <span className="brand-compass" style={{ width: size, height: size }} aria-hidden="true">
      <svg viewBox="0 0 48 48" fill="none">
        <circle cx="24" cy="24" r="20" />
        <circle cx="24" cy="24" r="15.5" />
        <path d="M24 5v38M5 24h38M24 9 28 24 24 39 20 24 24 9Zm0 15 10-10M24 24 14 34" />
        <circle cx="24" cy="24" r="2.2" />
        <path d="m24 1.8 1.5 4.5h-3L24 1.8ZM46.2 24l-4.5 1.5v-3l4.5 1.5ZM24 46.2l-1.5-4.5h3L24 46.2ZM1.8 24l4.5-1.5v3L1.8 24Z" />
      </svg>
    </span>
  );
}
