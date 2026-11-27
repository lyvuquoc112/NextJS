import React from "react";
import * as motion from "motion/react-client";

const SpinningIcon = () => {
  return (
    <motion.img
      src="https://th.bing.com/th/id/OIP._4X3mLvLqL4opEUADKIldAHaHa?r=0&o=7rm=3&rs=1&pid=ImgDetMain&o=7&rm=3"
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
    />
  );
};

export default SpinningIcon;
