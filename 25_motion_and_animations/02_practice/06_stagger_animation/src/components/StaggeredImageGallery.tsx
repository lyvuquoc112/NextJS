import React from "react";
import * as motion from "motion/react-client";

const images = [
  "https://images.unsplash.com/photo-1507936580189-3816b4abf640?q=80&w=3870&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?q=80&w=3870&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1448518340475-e3c680e9b4be?q=80&w=3200&auto=format&fit=crop",
];

const staggeredVariants = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const StaggeredImageGallery = () => {
  return (
    <motion.div
      className="flex"
      initial="hidden"
      animate="visible"
      variants={{
        visible: {
          transition: { staggerChildren: 0.3 },
        },
      }}
    >
      {images.map((image, index) => (
        <motion.img
          key={index}
          src={image}
          alt={`Image ${index}`}
          variants={staggeredVariants}
          className="w-[20rem] h-auto ml-[2rem] rounded "
        />
      ))}
    </motion.div>
  );
};

export default StaggeredImageGallery;
