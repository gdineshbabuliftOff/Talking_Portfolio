"use client";

import type { ComponentProps, ReactNode } from "react";
import { scrollToSection } from "@/lib/scroll";
import { Magnetic } from "./Magnetic";

type Variant = "primary" | "ghost";

const styles: Record<Variant, string> = {
  primary:
    "bg-snow text-void hover:bg-cyan focus-visible:bg-cyan shadow-[0_0_0_1px_rgb(245_247_250/0.1),0_20px_60px_-20px_rgb(79_140_255/0.6)]",
  ghost: "border border-line text-snow hover:border-snow/40 hover:bg-snow/5",
};

const base =
  "group relative inline-flex items-center gap-3 overflow-hidden rounded-full px-6 py-3.5 text-sm font-medium tracking-tight transition-colors duration-300 md:px-7 md:py-4";

type LinkProps = Omit<ComponentProps<"a">, "className"> & {
  variant?: Variant;
  icon?: ReactNode;
  /** Section id: scrolls smoothly instead of a hard jump. */
  section?: string;
  magnetic?: boolean;
};

export function ButtonLink({ variant = "primary", icon, section, magnetic = true, children, onClick, href, ...rest }: LinkProps) {
  const link = (
    <a
      href={section ? `#${section}` : href}
      className={`${base} ${styles[variant]}`}
      data-cursor="hover"
      onClick={(e) => {
        onClick?.(e);
        if (section && !e.defaultPrevented) {
          e.preventDefault();
          scrollToSection(section);
        }
      }}
      {...rest}
    >
      <span>{children}</span>
      {icon ? (
        <span className="transition-transform duration-500 ease-[var(--ease-out-expo)] group-hover:translate-x-1" aria-hidden="true">
          {icon}
        </span>
      ) : null}
    </a>
  );
  return magnetic ? <Magnetic>{link}</Magnetic> : link;
}
