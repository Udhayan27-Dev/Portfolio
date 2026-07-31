import { Variants } from "framer-motion";

export const EASE_OUT: [number, number, number, number] = [0.16, 1, 0.3, 1];
export const EASE_FAST = "linear"; // Quick linear/ease for micro-interactions

export function getFadeUpVariant(shouldReduceMotion: boolean, yOffset = 16, duration = 0.6): Variants {
  return {
    hidden: { 
      opacity: 0, 
      y: shouldReduceMotion ? 0 : yOffset 
    },
    visible: { 
      opacity: 1, 
      y: 0,
      transition: { duration, ease: EASE_OUT }
    }
  };
}

export function getSlideInLeftVariant(shouldReduceMotion: boolean, xOffset = -16, duration = 0.6): Variants {
  return {
    hidden: { 
      opacity: 0, 
      x: shouldReduceMotion ? 0 : xOffset 
    },
    visible: { 
      opacity: 1, 
      x: 0,
      transition: { duration, ease: EASE_OUT }
    }
  };
}

export function getScaleInVariant(shouldReduceMotion: boolean, startScale = 0.95, duration = 0.4): Variants {
  return {
    hidden: { 
      opacity: 0, 
      scale: shouldReduceMotion ? 1 : startScale 
    },
    visible: { 
      opacity: 1, 
      scale: 1,
      transition: { duration, ease: EASE_OUT }
    }
  };
}

export function getStaggerContainer(staggerChildren = 0.1, delayChildren = 0): Variants {
  return {
    hidden: { opacity: 0 }, // Using opacity:0 hides everything initially if we wrap the whole block
    visible: {
      opacity: 1,
      transition: {
        staggerChildren,
        delayChildren
      }
    }
  };
}

export const VIEWPORT_CONFIG = { once: true, margin: "-50px" };
