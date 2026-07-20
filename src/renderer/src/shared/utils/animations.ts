import { Variants, Easing, Transition } from "framer-motion";

export const EASE: Easing = [0.25, 0.1, 0.25, 1.0];
export const SPRING: Transition = {
  type: "spring",
  stiffness: 300,
  damping: 30,
};

// Used for full pages swapping out in React Router
export const pageTransition: Variants = {
  initial: { opacity: 0, y: 10 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.3, ease: EASE } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: EASE } },
};

// Used for generic items inside a list
export const listItemTransition: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: SPRING },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.15 } },
};

// Used for modales/dialogs
export const modalTransition: Variants = {
  initial: { opacity: 0, scale: 0.95 },
  animate: { opacity: 1, scale: 1, transition: SPRING },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2, ease: EASE } },
};
