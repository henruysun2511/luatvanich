"use client";

/**
 * ScrollReveal — wrapper dùng Framer Motion `whileInView`
 *
 * Cách dùng:
 *   <ScrollReveal>          → fade-up mặc định
 *   <ScrollReveal delay={0.2}>
 *   <ScrollReveal variant="fadeLeft">
 *   <ScrollReveal as="section">   → render thành <section> thay vì <div>
 */

import React from "react";
import { motion, type Variants, type HTMLMotionProps } from "framer-motion";
import { useSiteSettingsContext } from "@/features/site-settings";

type ValidTag = keyof JSX.IntrinsicElements;

type Variant = "fadeUp" | "fadeDown" | "fadeLeft" | "fadeRight" | "fadeIn" | "scaleUp";

interface ScrollRevealProps extends HTMLMotionProps<"div"> {
  as?: ValidTag;
  variant?: Variant;
  delay?: number;
  duration?: number;
  distance?: number;
  once?: boolean;
  amount?: number | "some" | "all";
}

const VARIANTS: Record<Variant, Variants> = {
  fadeUp: {
    hidden: { opacity: 0, y: 32 },
    visible: { opacity: 1, y: 0 },
  },
  fadeDown: {
    hidden: { opacity: 0, y: -32 },
    visible: { opacity: 1, y: 0 },
  },
  fadeLeft: {
    hidden: { opacity: 0, x: -40 },
    visible: { opacity: 1, x: 0 },
  },
  fadeRight: {
    hidden: { opacity: 0, x: 40 },
    visible: { opacity: 1, x: 0 },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
  },
  scaleUp: {
    hidden: { opacity: 0, scale: 0.92 },
    visible: { opacity: 1, scale: 1 },
  },
};

export function ScrollReveal({
  as: Tag = "div",
  variant = "fadeUp",
  delay = 0,
  duration = 0.65,
  once = false,
  amount = 0.12,
  children,
  className,
  style,
  ...rest
}: ScrollRevealProps) {
  const { isDraft } = useSiteSettingsContext();
  const MotionTag = motion[Tag as "div"] as typeof motion.div;

  if (isDraft) {
    return (
      <MotionTag
        className={className}
        style={style}
        variants={VARIANTS[variant]}
        initial="visible"
        animate="visible"
        {...(rest as object)}
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      style={style}
      variants={VARIANTS[variant]}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      transition={{
        duration,
        delay,
        ease: [0.4, 0, 0.2, 1],
      }}
      {...(rest as object)}
    >
      {children}
    </MotionTag>
  );
}

/**
 * ScrollRevealGroup — container stagger tự động cho children
 * Các con bọc trong <ScrollRevealItem> sẽ animate tuần tự
 */
const GROUP_VARIANTS: Variants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.1 },
  },
};

const ITEM_VARIANTS: Variants = {
  hidden: { opacity: 0, y: 28 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  },
};

interface GroupProps {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: ValidTag;
  amount?: number | "some" | "all";
  once?: boolean;
}

export function ScrollRevealGroup({
  children,
  className,
  style,
  as: Tag = "div",
  amount = 0.1,
  once = false,
}: GroupProps) {
  const { isDraft } = useSiteSettingsContext();
  const MotionTag = motion[Tag as "div"] as typeof motion.div;

  if (isDraft) {
    return (
      <MotionTag
        className={className}
        style={style}
        variants={GROUP_VARIANTS}
        initial="visible"
        animate="visible"
      >
        {children}
      </MotionTag>
    );
  }

  return (
    <MotionTag
      className={className}
      style={style}
      variants={GROUP_VARIANTS}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
    >
      {children}
    </MotionTag>
  );
}

export function ScrollRevealItem({
  children,
  className,
  style,
  as: Tag = "div",
}: {
  children: React.ReactNode;
  className?: string;
  style?: React.CSSProperties;
  as?: ValidTag;
}) {
  const MotionTag = motion[Tag as "div"] as typeof motion.div;
  return (
    <MotionTag className={className} style={style} variants={ITEM_VARIANTS}>
      {children}
    </MotionTag>
  );
}
