"use client";
import React from "react";
import { motion, useMotionValue } from "motion/react";
const HoverLinkedScale = () => {
  const scale = useMotionValue(1);
  return (
    <motion.button
      onHoverStart={() => scale.set(2)}
      onHoverEnd={() => scale.set(1)}
      style={{ scale }}
      className="p-4 bg-blue-500 text-white rounded"
    >
      Hover{" "}
    </motion.button>
  );
};

export default HoverLinkedScale;
