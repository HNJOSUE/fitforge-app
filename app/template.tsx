"use client";
import { motion, MotionConfig } from "framer-motion";
export default function Template({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user"><motion.div initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }}>{children}</motion.div></MotionConfig>;
}
