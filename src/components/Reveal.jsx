import { motion } from "framer-motion";

/**
 * Fades + lifts children into view once, on scroll.
 * `delay` lets sibling elements stagger without a parent variant tree.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 22,
  duration = 0.6,
  as = "div",
  className,
  ...rest
}) {
  const Comp = motion[as] ?? motion.div;

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
      {...rest}
    >
      {children}
    </Comp>
  );
}
