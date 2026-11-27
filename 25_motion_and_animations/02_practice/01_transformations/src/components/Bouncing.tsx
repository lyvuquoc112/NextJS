import React from "react";
import * as motion from "motion/react-client";

const Bouncing = () => {
  return (
    <motion.div
      className="bg-red-500 rounded-full w-20 h-20"
      animate={{ y: [0, -100, 0] }}
      transition={{ duration: 1, repeat: Infinity, ease: "easeInOut" }}
    />
  );
};

export default Bouncing;
