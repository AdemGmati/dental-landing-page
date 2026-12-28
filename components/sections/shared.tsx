import type { ReactNode } from "react";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-[calc(100%-2.5rem)] max-w-[1280px] md:w-[calc(100%-5rem)] xl:w-[calc(100%-7rem)] ${className}`}>{children}</div>;
}

export function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`mb-5 flex items-center gap-2.5 text-[10px] font-bold uppercase tracking-[.18em] sm:text-xs ${light ? "text-white/85" : "text-[#252525]"}`}><span className="h-px w-6 bg-current" />{children}</p>;
}

export function ArrowIcon({ className = "h-4 w-4" }: { className?: string }) {
  return <svg className={className} viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M5 12h14M13 5l7 7-7 7" stroke="currentColor" strokeWidth="1.7" /></svg>;
}

export function SectionMeta({ eyebrow, index }: { eyebrow: string; index: string }) {
  return <div className="flex items-center justify-between gap-4"><Eyebrow>{eyebrow}</Eyebrow><p className="text-[9px] tracking-[.16em] text-[#555] sm:text-[11px]">{index}</p></div>;
}
