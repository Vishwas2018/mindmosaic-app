import { motion } from "motion/react";
import { useReducedMotion } from "motion/react";
import { motionTokens } from "../styles/motion";

export default function RouteTransition({ children, routeKey }) {
  const reduced = useReducedMotion();
  return (
    <motion.div
      key={routeKey}
      initial={reduced ? false : { opacity: 0, y: 6 }}
      animate={{ opacity: 1, y: 0 }}
      exit={reduced ? { opacity: 1 } : { opacity: 0, y: -4 }}
      transition={{ duration: reduced ? 0 : motionTokens.duration.page, ease: motionTokens.easing.standard }}
    >
      {children}
    </motion.div>
  );
}
