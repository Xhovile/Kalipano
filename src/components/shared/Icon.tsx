export type IconName = "arrow" | "calendar" | "pin" | "bed" | "people" | "fish" | "boat" | "leaf" | "restaurant" | "meeting" | "check" | "menu" | "close";

export default function Icon({ name, size = 20 }: { name: IconName; size?: number }) {
  const common = { width:size, height:size, viewBox:"0 0 24 24", fill:"none", stroke:"currentColor", strokeWidth:1.7, strokeLinecap:"round" as const, strokeLinejoin:"round" as const, "aria-hidden":true as const };
  switch (name) {
    case "arrow": return <svg {...common}><path d="M4.5 12h14M13 5.5l6.5 6.5-6.5 6.5" /></svg>;
    case "calendar": return <svg {...common}><rect x="3.5" y="5" width="17" height="15.5" rx="2" /><path d="M7.5 3v4M16.5 3v4M3.5 9.5h17" /></svg>;
    case "pin": return <svg {...common}><path d="M19 10c0 5-7 11-7 11S5 15 5 10a7 7 0 1 1 14 0Z" /><circle cx="12" cy="10" r="2.2" /></svg>;
    case "bed": return <svg {...common}><path d="M3.5 18.5V7.5M20.5 18.5V11a2 2 0 0 0-2-2h-6v6h8M3.5 14h17M6 9h3a3 3 0 0 1 3 3v2H3.5M3.5 18.5v2M20.5 18.5v2" /></svg>;
    case "people": return <svg {...common}><circle cx="9" cy="8" r="3.2" /><path d="M3 20v-1.2a6 6 0 0 1 12 0V20M16 5.2a3.2 3.2 0 0 1 0 6.2M18 14.2a4.5 4.5 0 0 1 3 4.3V20" /></svg>;
    case "fish": return <svg {...common}><path d="M3 12c3.2-4.5 8.5-6 13-3l5-3v12l-5-3c-4.5 3-9.8 1.5-13-3Z" /><path d="M8 10.5h.01M3 12l-2-2M3 12l-2 2" /></svg>;
    case "boat": return <svg {...common}><path d="M3 14.5h18l-2.5 5h-13L3 14.5ZM6 14.5V7h12v7.5M9 7V4h6v3M3 21c1.5-1 2.5-1 4 0s2.5 1 4 0 2.5-1 4 0 2.5 1 4 0 2.5-1 4 0" /></svg>;
    case "leaf": return <svg {...common}><path d="M20.5 3.5C11 3.5 5 6.5 5 13c0 4 3 6.5 6.5 6.5 6.5 0 9-8 9-16Z" /><path d="M3 21c3-6 7-9 13-12" /></svg>;
    case "restaurant": return <svg {...common}><path d="M7 3v7M4.5 3v4a2.5 2.5 0 0 0 5 0V3M7 9.5V21M16 3c-2 2.5-2.5 5-2.5 8h5V3M16 11v10" /></svg>;
    case "meeting": return <svg {...common}><rect x="3" y="4" width="18" height="12" rx="1.5" /><path d="M8 20h8M12 16v4M7 9h10M7 12h6" /></svg>;
    case "check": return <svg {...common}><path d="m5 12.5 4.2 4.2L19.5 6.5" /></svg>;
    case "menu": return <svg {...common}><path d="M4 7h16M4 12h16M4 17h16" /></svg>;
    case "close": return <svg {...common}><path d="m6 6 12 12M18 6 6 18" /></svg>;
  }
}
