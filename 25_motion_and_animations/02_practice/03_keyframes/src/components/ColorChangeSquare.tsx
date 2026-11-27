import React from "react";
import * as motion from "motion/react-client";

const ColorChangeSquare = () => {
  return (
    <motion.div
      className="w-32 h-32"
      animate={{
        backgroundColor: ["#FF0000", "#00FF00", "#0000FF", "#FF0000"],
      }}
      transition={{
        duration:5,
        repeat:Infinity,
        ease:'linear'
      }}
    />
  );
};

export default ColorChangeSquare;
