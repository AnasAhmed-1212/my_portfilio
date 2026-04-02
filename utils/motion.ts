import type { Variants } from "framer-motion";

export const slideInFromLeft = (delay = 0): Variants => ({
  hidden: { x: -80, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      delay,
      duration: 0.5,
      ease: "easeOut",
    },
  },
});

export const slideInFromRight = (delay = 0): Variants => ({
  hidden: { x: 80, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: {
      delay,
      duration: 0.5,
      ease: "easeOut",
    },
  },
});

export const slideInFromTop: Variants = {
  hidden: { y: -80, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: {
      delay: 0.2,
      duration: 0.5,
      ease: "easeOut",
    },
  },
};
