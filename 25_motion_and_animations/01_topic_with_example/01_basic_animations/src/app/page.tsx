import React from "react";
// import {motion} from "framer-motion";
import * as motion from "motion/react-client";

const Home = () => {
  return (
    <div>
      <motion.div className="box" animate={{ x: 200 }} />
    </div>
  );
};

export default Home;
