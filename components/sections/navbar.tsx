"use client";

import * as React from "react";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

type NavigationItem = { label: string; href: string };

export function Navbar({ navigation }: { navigation: readonly NavigationItem[] }) {
  const [scrolled, setScrolled] = React.useState(false);
  const [open, setOpen] = React.useState(false);
  function backToTop() {
    setOpen(false);
    window.scrollTo({
      top: 0,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth",
    });
  }
  React.useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cn("sticky top-0 z-40 border-b border-transparent transition-all duration-300", scrolled && "border-white/10 bg-[#10110e]/90 backdrop-blur-md")}>
      <div className="section-shell flex h-16 items-center justify-between">
        <button type="button" onClick={backToTop} className="flex cursor-pointer items-center gap-3" aria-label="Back to top">
          <span className="flex size-8 items-center justify-center bg-primary font-mono text-xs font-bold text-[#10110e]">AB</span>
          <span className="hidden font-mono text-[.68rem] tracking-[.16em] uppercase sm:block">PORTFOLIO</span>
        </button>
        <nav className="hidden items-center gap-7 min-[1100px]:flex" aria-label="Primary navigation">
          {navigation.map((item, index) => <a key={item.href} href={item.href} className="nav-link"><span className="mr-1 text-primary/60">0{index + 1}</span>{item.label}</a>)}
        </nav>
        <a href="#contact" className="hidden items-center gap-2 text-xs font-bold uppercase tracking-wider sm:flex">LET&apos;S TALK <ArrowUpRight className="size-4 text-primary" /></a>
        <button onClick={() => setOpen(v => !v)} className="grid size-10 place-items-center border border-white/20 min-[1100px]:hidden" aria-label="Toggle navigation" aria-expanded={open}>{open ? <X className="size-4" /> : <Menu className="size-4" />}</button>
      </div>
      {open ? <nav className="section-shell grid border-t border-white/10 bg-[#10110e] py-4 min-[1100px]:hidden">{navigation.map(item => <a key={item.href} href={item.href} onClick={() => setOpen(false)} className="border-b border-white/10 py-3 text-sm text-[#c4c4bb]">{item.label}</a>)}</nav> : null}
    </header>
  );
}
