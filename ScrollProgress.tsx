import { motion, useScroll, useSpring } from "framer-motion";

export default function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 150, damping: 28, restDelta: 0.001 });
  return (
    <motion.div
      className="fixed inset-x-0 top-0 z-[60] h-[2px] origin-left bg-gradient-to-r from-lime via-[#88aaff] to-lime shadow-[0_0_12px_rgba(86,255,211,0.55)]"
      style={{ scaleX }}
      aria-hidden="true"
    />
  );
}
