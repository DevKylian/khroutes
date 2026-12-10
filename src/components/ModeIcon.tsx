import type { Mode } from "@/data/legs";

/** 24px single-stroke icons, one per mode, drawn in currentColor (never multicolour). */
const paths: Record<Mode, React.ReactNode> = {
  bus: (
    <>
      <path d="M5 17.5V6a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 19 6v11.5Z" />
      <path d="M5 12h14M5 8h14M8 17.5V20M16 17.5V20M8 15h.01M16 15h.01" />
    </>
  ),
  van: (
    <>
      <path d="M2.5 16.5V8.5a2 2 0 0 1 2-2h10.5l4.5 4.5h.5a1.5 1.5 0 0 1 1.5 1.5v4h-1.5" />
      <path d="M2.5 11h18M9 6.5V11M15 6.5V11M9.5 16.5h5" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="17" cy="17" r="2" />
    </>
  ),
  train: (
    <>
      <rect x="6" y="3" width="12" height="13.5" rx="3" />
      <path d="M6 10h12M10 6.5h4M9 13.5h.01M15 13.5h.01M8.5 16.5 6.5 21M15.5 16.5l2 4.5M7.5 19h9" />
    </>
  ),
  ferry: (
    <>
      <path d="M3.5 13.5h17l-2 4H5.5Z" />
      <path d="M6.5 13.5V10h10l1 3.5M9 10V7h5v3" />
      <path d="M2 21c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.6-1 3.3-1 1.7 1 3.3 1 1.7-1 3.4-1 1.6 1 3.3 1" />
    </>
  ),
  flight: (
    <path d="M10.5 20.5 12 15l-5.5.5-1.5 2h-1.5L5 14 3.5 10.5H5l1.5 2L12 13 10.5 7.5h2l4 5.5 3.5-.3a1.6 1.6 0 0 1 0 3.2l-3.5-.3-4 5.4h-2Z" />
  ),
  // tuk-tuk / taxi: a short road transfer
  transfer: (
    <>
      <path d="M4 16.5V9.5L7 6h7.5v10.5M14.5 9.5h3l2.5 4v3h-1.5M4 9.5h10.5M9.5 16.5h3" />
      <circle cx="7" cy="17" r="2" />
      <circle cx="16.5" cy="17" r="2" />
    </>
  ),
};

export function ModeIcon({ mode, size = 20, className }: { mode: Mode; size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      {paths[mode]}
    </svg>
  );
}

export function Arrow({ size = 16, className }: { size?: number; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className={className}>
      <path d="M4 12h15M13 6l6 6-6 6" />
    </svg>
  );
}
