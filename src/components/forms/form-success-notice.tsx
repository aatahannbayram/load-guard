"use client";

import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { cn } from "@/lib/utils";

type FormSuccessNoticeProps = {
  children: React.ReactNode;
  className?: string;
};

export function FormSuccessNotice({ children, className }: FormSuccessNoticeProps) {
  return (
    <motion.div
      role="status"
      initial={{ opacity: 0, scale: 0.94, y: 10 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: "spring", stiffness: 360, damping: 24 }}
      className={cn("flex items-start gap-3 rounded-xl border px-4 py-3 text-sm", className)}
    >
      <motion.span
        initial={{ scale: 0, rotate: -18 }}
        animate={{ scale: 1, rotate: 0 }}
        transition={{ type: "spring", stiffness: 480, damping: 16, delay: 0.08 }}
        className="inline-flex"
      >
        <CheckCircle2 className="size-5 shrink-0" aria-hidden />
      </motion.span>
      <span>{children}</span>
    </motion.div>
  );
}
