import type { TipIconKey } from "@/data/questions";

/** Icons of the tip cards on question pages: same 24px single stroke as ModeIcon. */
const paths: Record<TipIconKey, React.ReactNode> = {
  phone: (
    <>
      <rect x="7" y="2.5" width="10" height="19" rx="2.5" />
      <path d="M10.5 5.5h3M12 18.5h.01" />
    </>
  ),
  fare: (
    <>
      <rect x="2.5" y="6" width="19" height="12" rx="2" />
      <circle cx="12" cy="12" r="2.8" />
      <path d="M6 12h.01M18 12h.01" />
    </>
  ),
  ticket: (
    <>
      <path d="M3 9.5V7a1.5 1.5 0 0 1 1.5-1.5h15A1.5 1.5 0 0 1 21 7v2.5a2.5 2.5 0 0 0 0 5V17a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 17v-2.5a2.5 2.5 0 0 0 0-5Z" />
      <path d="M14.5 5.5V8M14.5 10.8v2.4M14.5 16v2.5" />
    </>
  ),
  night: <path d="M20 14.5A8.5 8.5 0 0 1 9.5 4a8.5 8.5 0 1 0 10.5 10.5Z" />,
  bus: (
    <>
      <path d="M5 17.5V6a2.5 2.5 0 0 1 2.5-2.5h9A2.5 2.5 0 0 1 19 6v11.5Z" />
      <path d="M5 12h14M5 8h14M8 17.5V20M16 17.5V20M8 15h.01M16 15h.01" />
    </>
  ),
  boat: (
    <>
      <path d="M3.5 13.5h17l-2 4H5.5Z" />
      <path d="M6.5 13.5V10h10l1 3.5M9 10V7h5v3" />
      <path d="M2 21c1.7 0 1.7-1 3.3-1s1.7 1 3.4 1 1.6-1 3.3-1 1.7 1 3.3 1 1.7-1 3.4-1 1.6 1 3.3 1" />
    </>
  ),
  motorbike: (
    <>
      <circle cx="5.5" cy="16.5" r="3" />
      <circle cx="18.5" cy="16.5" r="3" />
      <path d="M8.5 16.5h4l3-6H8l-2.5 3M15.5 10.5 14 6.5h-2.5M15.5 10.5l3 6" />
    </>
  ),
  shield: (
    <>
      <path d="M12 3 4.5 6v5.5c0 4.5 3.1 7.9 7.5 9.5 4.4-1.6 7.5-5 7.5-9.5V6Z" />
      <path d="m8.8 12 2.3 2.3 4.2-4.6" />
    </>
  ),
  health: <path d="M9.5 3.5h5v6h6v5h-6v6h-5v-6h-6v-5h6Z" />,
};

export function TipIcon({ icon, size = 22 }: { icon: TipIconKey; size?: number }) {
  return (
    <svg viewBox="0 0 24 24" width={size} height={size} fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths[icon]}
    </svg>
  );
}
