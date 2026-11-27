"use client";
import React from "react";
import { motion, useMotionValue } from "motion/react";

const DynamicRotation = () => {
  const rotation = useMotionValue(0);

  const rotateBox = () => {
    rotation.set(rotation.get() + 90);
  };

  return (
    <motion.div
      className="w-32 h-32 bg-blue-500 rounded"
      style={{ rotate: rotation }}
      onClick={rotateBox}
    >
      Click
    </motion.div>
  );
};

export default DynamicRotation;
