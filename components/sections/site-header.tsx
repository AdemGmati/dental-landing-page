"use client";

import { useState } from "react";

const links = [
  ["The clinic", "#clinic"],
  ["Services", "#services"],
  ["Stories", "#stories"],
  ["Contact", "#contact"],
];

export function SiteHeader() {
  const [menuOpen, setMenuOpen] = useState(false);

  return <>
    <header className="flex h-20 shrink-0 items-center justify-between border-b border-white/25 sm:h-[105px]">
      <a className="font-serif text-[34px] font-bold italic tracking-[-3px] text-white sm:text-[38px]" href="#home" aria-label="Lumi Dental home">lumi<span className="text-[#9dd2df]">.</span></a>
      <nav className="hidden items-center gap-7 font-serif text-base font-bold italic lg:flex xl:gap-11 xl:text-lg" aria-label="Main navigation">
        {links.map(([label, href]) => <a className="hover:text-white/70" href={href} key={href}>{label}</a>)}
      </nav>
      <div className="flex items-center gap-2"><a className="rounded-full bg-[#477789] px-3.5 py-2.5 text-xs font-semibold sm:px-5 sm:text-sm" href="#contact">Book online</a><button className="grid h-11 w-11 place-items-center rounded-full hover:bg-white/10 lg:hidden" type="button" onClick={() => setMenuOpen(true)} aria-label="Open navigation menu" aria-expanded={menuOpen}><span className="flex w-5 flex-col gap-[5px]" aria-hidden="true"><span className="h-0.5 w-full rounded bg-white" /><span className="h-0.5 w-full rounded bg-white" /><span className="h-0.5 w-full rounded bg-white" /></span></button></div>
    </header>
    <div className={`fixed inset-0 z-40 bg-black/50 transition-opacity duration-300 lg:hidden ${menuOpen ? "visible opacity-100" : "invisible opacity-0"}`} onClick={() => setMenuOpen(false)} aria-hidden="true" />
    <nav className={`fixed inset-y-0 left-0 z-50 flex w-[min(82vw,360px)] flex-col bg-[#213e46] px-7 py-6 text-white shadow-2xl transition-transform duration-300 ease-out lg:hidden ${menuOpen ? "translate-x-0" : "-translate-x-full"}`} aria-label="Mobile navigation" aria-hidden={!menuOpen}>
      <div className="mb-12 flex items-center justify-between"><a className="font-serif text-3xl font-bold italic tracking-[-3px]" href="#home" onClick={() => setMenuOpen(false)}>lumi<span className="text-[#9dd2df]">.</span></a><button type="button" className="grid h-10 w-10 place-items-center rounded-full text-3xl font-light hover:bg-white/10" aria-label="Close navigation menu" onClick={() => setMenuOpen(false)}>×</button></div>
      <div className="flex flex-col">{links.map(([label, href], index) => <a className="flex items-center gap-4 border-b border-white/15 py-5 font-serif text-2xl font-bold italic" href={href} key={href} onClick={() => setMenuOpen(false)}><span className="font-sans text-xs font-normal not-italic tracking-widest text-[#9dd2df]">0{index + 1}</span>{label}</a>)}</div>
      <p className="mt-auto text-sm text-white/65">A little more you, every day.</p>
    </nav>
  </>;
}
