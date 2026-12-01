import { motion } from 'framer-motion';
import { pageTransition } from '../animations/variants.js';

export default function RouteTransition({ children }) {
  return <motion.div className="route-transition" variants={pageTransition} initial="initial" animate="animate" exit="exit">{children}</motion.div>;
}
