import { Variants } from "framer-motion";

export const useFadeInUp = (delay: number = 0): Variants => {
  return {
    hidden: { opacity: 0, y: 40 },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: {
        duration: 0.8,
        ease: "easeOut",
        delay: delay
      }
    }
  };
};
