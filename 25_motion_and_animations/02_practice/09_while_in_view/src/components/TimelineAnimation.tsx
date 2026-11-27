import React from "react";
import * as motion from "motion/react-client";

const TimelineAnimation = () => {
  const itemsVariants = {
    hidden: { opacity: 0, scale: 0.5, rotate: 180 },
    visible: { opacity: 1, scale: 1, rotate: 0 },
  };
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      transition={{ staggerChildren: 0.5 }}
      className="flex items-center"
    >
      {[1, 2, 3].map((item) => (
        <motion.div
          key={item}
          variants={itemsVariants}
          className="bg-purple-500 ml-[2rem] p-4 text-white
           my-2 rounded-lg"
        ></motion.div>
      ))}
    </motion.div>
  );
};

export default TimelineAnimation;
