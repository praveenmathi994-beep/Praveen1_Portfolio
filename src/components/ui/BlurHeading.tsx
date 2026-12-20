"use client";

import { motion } from "framer-motion";

export function BlurHeading({
  children,
  className = "",
  as: Tag = "h2",
}: {
  children: React.ReactNode;
  className?: string;
  as?: "h1" | "h2" | "h3";
}) {
  return (
    <motion.div
      initial={{ opacity: 0, filter: "blur(12px)", y: 18 }}
      whileInView={{ opacity: 1, filter: "blur(0px)", y: 0 }}
      viewport={{ once: true, amount: 0.6 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
    >
      <Tag className={`serif ${className}`}>{children}</Tag>
    </motion.div>
  );
}
