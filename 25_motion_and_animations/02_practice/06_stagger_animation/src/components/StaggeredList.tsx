import React from "react";
import * as motion from "motion/react-client";

const items = ["Item 1", "Item 2", "Item 3", "Item 4", "Item 5"];

const staggeredVaraints = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const StaggeredList = () => {
  return (
    <motion.ul
      initial="hidden"
      animate="visible"
      variants={{
        visible: { transition: { staggerChildren: 1 } },
      }}
    >
      {items.map((item, index) => (
        <motion.li
          variants={staggeredVaraints}
          key={index}
          className="mb-2 p-5 bg-yellow-500"
        >
          {item}
        </motion.li>
      ))}
    </motion.ul>
  );
};

export default StaggeredList;
