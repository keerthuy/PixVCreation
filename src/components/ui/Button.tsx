"use client";

import React, { useState } from "react";
import { motion } from "motion/react";
import { MOTION_EASE } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Magnetic } from "./Magnetic";

interface BaseProps {
  children: React.ReactNode;
  variant?: "primary" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  magnetic?: boolean;
  className?: string;
}

type ButtonAsButton = BaseProps &
  React.ButtonHTMLAttributes<HTMLButtonElement> & {
    href?: undefined;
  };

type ButtonAsLink = BaseProps &
  React.AnchorHTMLAttributes<HTMLAnchorElement> & {
    href: string;
  };

export type ButtonProps = ButtonAsButton | ButtonAsLink;

const variantStyles: Record<NonNullable<BaseProps["variant"]>, string> = {
  primary:
    "bg-amber-500 text-[#0b0b0c] border border-amber-500 hover:border-[#ede8df]",
  outline:
    "bg-transparent text-[#ede8df] border border-white/15 hover:border-amber-400 hover:text-[#0b0b0c]",
  ghost:
    "bg-transparent text-[#ede8df] border border-transparent hover:text-amber-400",
};

const sweepStyles: Record<NonNullable<BaseProps["variant"]>, string> = {
  primary: "bg-[#ede8df]",
  outline: "bg-amber-400",
  ghost: "bg-transparent",
};

const sizeStyles: Record<NonNullable<BaseProps["size"]>, string> = {
  sm: "px-4 py-2 text-xs tracking-[0.18em]",
  md: "px-6 py-3 text-xs tracking-[0.2em]",
  lg: "px-8 py-4 text-xs tracking-[0.22em]",
};

export function Button(props: ButtonProps) {
  const {
    children,
    variant = "outline",
    size = "md",
    magnetic = true,
    className,
    ...rest
  } = props;

  const [flashKey, setFlashKey] = useState(0);

  const triggerFlash = () => setFlashKey((k) => k + 1);

  const classes = cn(
    "group relative inline-flex items-center justify-center gap-3 uppercase font-medium overflow-hidden transition-colors duration-300 cursor-pointer select-none whitespace-nowrap",
    variantStyles[variant],
    sizeStyles[size],
    className
  );

  const inner = (
    <>
      {variant !== "ghost" && (
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 translate-y-full group-hover:translate-y-0 transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)]",
            sweepStyles[variant]
          )}
        />
      )}
      {flashKey > 0 && (
        <motion.span
          key={flashKey}
          aria-hidden="true"
          initial={{ scale: 0.2, opacity: 0.7 }}
          animate={{ scale: 2.2, opacity: 0 }}
          transition={{ duration: 0.45, ease: MOTION_EASE }}
          className="pointer-events-none absolute inset-0 rounded-full bg-white/40"
        />
      )}
      <span className="relative z-10 inline-flex items-center gap-2.5">
        {children}
      </span>
    </>
  );

  const element =
    "href" in props && props.href !== undefined ? (
      <motion.a
        {...(rest as React.ComponentProps<typeof motion.a>)}
        href={props.href}
        onClick={(e) => {
          triggerFlash();
          props.onClick?.(e);
        }}
        whileTap={{ scale: 0.97 }}
        transition={{ ease: MOTION_EASE, duration: 0.2 }}
        className={classes}
        data-cursor="pointer"
      >
        {inner}
      </motion.a>
    ) : (
      <motion.button
        {...(rest as React.ComponentProps<typeof motion.button>)}
        onClick={(e) => {
          triggerFlash();
          props.onClick?.(e);
        }}
        whileTap={{ scale: 0.97 }}
        transition={{ ease: MOTION_EASE, duration: 0.2 }}
        className={classes}
        data-cursor="pointer"
      >
        {inner}
      </motion.button>
    );

  if (magnetic) {
    return <Magnetic>{element}</Magnetic>;
  }

  return element;
}
