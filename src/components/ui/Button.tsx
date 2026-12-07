import Link from "next/link";
import type { ComponentProps } from "react";

type Variant = "primary" | "ghost" | "outline";

const base =
  "group relative inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 font-heading text-sm font-semibold uppercase tracking-[0.14em] transition-[transform,background-color,border-color,box-shadow] duration-300 active:scale-[0.97] focus-visible:outline-offset-4";

const variants: Record<Variant, string> = {
  primary:
    "bg-electric text-white shadow-[0_0_0_0_rgb(47_107_255/0)] hover:bg-electric-glow hover:shadow-[0_0_36px_4px_rgb(47_107_255/0.45)]",
  ghost: "bg-white/5 text-soft backdrop-blur hover:bg-white/10",
  outline: "border border-white/25 text-soft hover:border-electric-glow hover:text-white",
};

export function buttonClass(variant: Variant = "primary", extra = "") {
  return `${base} ${variants[variant]} ${extra}`;
}

type LinkProps = ComponentProps<typeof Link> & { variant?: Variant };

export function ButtonLink({ variant = "primary", className = "", ...props }: LinkProps) {
  return <Link className={buttonClass(variant, className)} {...props} />;
}

type ButtonProps = ComponentProps<"button"> & { variant?: Variant };

export function Button({ variant = "primary", className = "", type = "button", ...props }: ButtonProps) {
  return <button type={type} className={buttonClass(variant, className)} {...props} />;
}
