"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { navItems, profile } from "@/data/profile";
import { useActiveSection } from "@/hooks/useActiveSection";
import { getLenis, scrollToSection } from "@/lib/scroll";

const ids = navItems.map((n) => n.id);

export function Navbar() {
  const active = useActiveSection(ids);
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const firstLinkRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Lock scroll and handle Escape while the overlay is open.
  useEffect(() => {
    if (!open) return;
    const lenis = getLenis();
    lenis?.stop();
    document.body.style.overflow = "hidden";
    firstLinkRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      lenis?.start();
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    setOpen(false);
    // Let the overlay unlock scrolling before moving.
    requestAnimationFrame(() => scrollToSection(id));
  };

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,backdrop-filter] duration-500 ${
          scrolled || open ? "border-b border-line bg-void/75 backdrop-blur-xl" : "border-b border-transparent"
        }`}
      >
        <nav aria-label="Primary" className="container-x flex h-16 items-center justify-between md:h-20">
          <a href="#home" onClick={go("home")} className="group flex items-center gap-3" aria-label={`${profile.name}, back to top`}>
            <span className="grid size-9 place-items-center rounded-full border border-line font-mono text-[0.7rem] tracking-wider transition-colors group-hover:border-cyan">
              GD
            </span>
            <span className="hidden text-sm font-medium tracking-tight sm:inline">
              {profile.name}
              <span className="ml-2 font-mono text-[0.68rem] text-dim">/ {profile.title}</span>
            </span>
          </a>

          <ul className="hidden items-center gap-1 lg:flex">
            {navItems.map((item) => {
              const isActive = active === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    aria-current={isActive ? "true" : undefined}
                    className={`relative rounded-full px-4 py-2 text-[0.82rem] transition-colors ${
                      isActive ? "text-snow" : "text-mist hover:text-snow"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="nav-pill"
                        className="absolute inset-0 -z-10 rounded-full bg-snow/[0.07] ring-1 ring-line"
                        transition={{ type: "spring", stiffness: 380, damping: 34 }}
                      />
                    ) : null}
                    {item.label}
                  </a>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-3">
            <a
              href={`mailto:${profile.email}`}
              className="hidden rounded-full border border-line px-4 py-2 text-[0.82rem] text-snow transition-colors hover:border-cyan hover:text-cyan md:inline-flex"
            >
              Available for work
              <span className="relative ml-2 mt-[0.4rem] inline-flex size-1.5">
                <span className="absolute inset-0 rounded-full bg-cyan animate-pulse-ring" />
                <span className="relative size-1.5 rounded-full bg-cyan" />
              </span>
            </a>
            <button
              ref={toggleRef}
              type="button"
              onClick={() => setOpen((o) => !o)}
              aria-expanded={open}
              aria-controls="menu-overlay"
              className="flex h-10 items-center gap-3 rounded-full border border-line px-4 text-[0.78rem] font-medium lg:hidden"
            >
              <span>{open ? "Close" : "Menu"}</span>
              <span aria-hidden="true" className="relative block h-2.5 w-4">
                <span className={`absolute left-0 h-px w-4 bg-snow transition-transform duration-300 ${open ? "top-1 rotate-45" : "top-0"}`} />
                <span className={`absolute left-0 h-px w-4 bg-snow transition-transform duration-300 ${open ? "top-1 -rotate-45" : "top-2"}`} />
              </span>
            </button>
          </div>
        </nav>
      </header>

      <AnimatePresence>
        {open ? (
          <motion.div
            id="menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="fixed inset-0 z-40 flex flex-col bg-void/95 pt-24 backdrop-blur-2xl lg:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.7, ease: [0.76, 0, 0.24, 1] }}
          >
            <ul className="container-x flex flex-1 flex-col justify-center gap-1">
              {navItems.map((item, i) => (
                <li key={item.id} className="overflow-hidden">
                  <motion.a
                    ref={i === 0 ? firstLinkRef : undefined}
                    href={`#${item.id}`}
                    onClick={go(item.id)}
                    aria-current={active === item.id ? "true" : undefined}
                    className="flex items-baseline gap-4 py-1.5 text-[clamp(2.4rem,11vw,4.5rem)] display"
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    exit={{ y: "100%" }}
                    transition={{ duration: 0.7, delay: 0.15 + i * 0.05, ease: [0.16, 1, 0.3, 1] }}
                  >
                    <span className="font-mono text-xs tracking-normal text-cyan">0{i + 1}</span>
                    <span className={active === item.id ? "text-snow" : "text-snow/60"}>{item.label}</span>
                  </motion.a>
                </li>
              ))}
            </ul>
            <div className="container-x flex flex-wrap gap-x-6 gap-y-2 border-t border-line py-6 text-sm text-mist">
              <a href={`mailto:${profile.email}`}>{profile.email}</a>
              <a href={profile.github} target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
