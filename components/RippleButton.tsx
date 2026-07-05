"use client";

import { MouseEvent, ReactNode, useState } from "react";
import { cn } from "@/lib/utils";

interface Ripple {
  x: number;
  y: number;
  size: number;
  id: number;
}

interface RippleButtonProps {
  children: ReactNode;
  onClick?: () => void;
  href?: string;
  className?: string;
  variant?: "primary" | "outline";
  as?: "button" | "a";
  type?: "button" | "submit" | "reset";
  target?: string;
  rel?: string;
  ariaLabel?: string;
  disabled?: boolean;
}

export default function RippleButton({
  children,
  onClick,
  href,
  className,
  variant = "primary",
  as,
  type = "button",
  target,
  rel,
  ariaLabel,
  disabled,
}: RippleButtonProps) {
  const [ripples, setRipples] = useState<Ripple[]>([]);

  const createRipple = (e: MouseEvent<HTMLElement>) => {
    const target = e.currentTarget;
    const rect = target.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const x = e.clientX - rect.left - size / 2;
    const y = e.clientY - rect.top - size / 2;
    const id = Date.now();

    setRipples((prev) => [...prev, { x, y, size, id }]);
    window.setTimeout(() => {
      setRipples((prev) => prev.filter((r) => r.id !== id));
    }, 600);

    onClick?.();
  };

  const baseClass = cn(
    variant === "primary" ? "btn-primary" : "btn-outline",
    className
  );

  const rippleElements = ripples.map((r) => (
    <span
      key={r.id}
      className="ripple"
      style={{ left: r.x, top: r.y, width: r.size, height: r.size }}
    />
  ));

  const tag = as ?? (href ? "a" : "button");

  if (tag === "a") {
    return (
      <a
        href={href}
        target={target}
        rel={rel}
        aria-label={ariaLabel}
        onClick={createRipple}
        className={baseClass}
      >
        {children}
        {rippleElements}
      </a>
    );
  }

  return (
    <button
      aria-label={ariaLabel}
      onClick={createRipple}
      className={baseClass}
      type={type}
      disabled={disabled}
    >
      {children}
      {rippleElements}
    </button>
  );
}
