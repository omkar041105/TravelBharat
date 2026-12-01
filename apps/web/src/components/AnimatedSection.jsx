import { motion } from 'framer-motion';
import { animationVariants } from '../animations/variants.js';

export default function AnimatedSection({
  children,
  variant = 'fadeUp',
  className,
  as = 'section',
  once = true,
  amount = 0.18,
  delay = 0,
  ...props
}) {
  const Component = motion[as] ?? motion.section;
  const selectedVariant = animationVariants[variant] ?? animationVariants.fadeUp;

  return (
    <Component
      className={className}
      variants={selectedVariant}
      initial="hidden"
      whileInView="visible"
      viewport={{ once, amount }}
      transition={delay ? { delay } : undefined}
      {...props}
    >
      {children}
    </Component>
  );
}
