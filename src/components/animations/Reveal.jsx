

// import React, { useRef } from 'react';
// import { motion, useInView } from 'framer-motion';

// export function Reveal({
//   children,
//   className = '',
//   delay = 0,
//   direction = 'up',
//   duration = 0.7,
//   distance = 50,
// }) {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, amount: 0.15 });

//   const getVariants = () => {
//     const base = { opacity: 0 };
//     switch (direction) {
//       case 'up': return { initial: { ...base, y: distance }, animate: { opacity: 1, y: 0 } };
//       case 'down': return { initial: { ...base, y: -distance }, animate: { opacity: 1, y: 0 } };
//       case 'left': return { initial: { ...base, x: distance }, animate: { opacity: 1, x: 0 } };
//       case 'right': return { initial: { ...base, x: -distance }, animate: { opacity: 1, x: 0 } };
//       case 'scale': return { initial: { ...base, scale: 0.85 }, animate: { opacity: 1, scale: 1 } };
//       case 'zoom': return { initial: { ...base, scale: 0.7 }, animate: { opacity: 1, scale: 1 } };
//       case 'fade':
//       default: return { initial: { ...base }, animate: { opacity: 1 } };
//     }
//   };

//   const variants = getVariants();

//   return (
//     <motion.div
//       ref={ref}
//       className={className}
//       initial={variants.initial}
//       animate={isInView ? variants.animate : variants.initial}
//       transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
//     >
//       {children}
//     </motion.div>
//   );
// }

import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function Reveal({
  children,
  className = '',
  delay = 0,
  direction = 'up',
  duration = 0.7,
  distance = 50,
}) {
  const ref = useRef(null);
  // once: false kiya - har baar animate hoga
  const isInView = useInView(ref, { once: false, amount: 0.15 });

  const getVariants = () => {
    const base = { opacity: 0 };
    switch (direction) {
      case 'up': return { initial: { ...base, y: distance }, animate: { opacity: 1, y: 0 } };
      case 'down': return { initial: { ...base, y: -distance }, animate: { opacity: 1, y: 0 } };
      case 'left': return { initial: { ...base, x: distance }, animate: { opacity: 1, x: 0 } };
      case 'right': return { initial: { ...base, x: -distance }, animate: { opacity: 1, x: 0 } };
      case 'scale': return { initial: { ...base, scale: 0.85 }, animate: { opacity: 1, scale: 1 } };
      case 'zoom': return { initial: { ...base, scale: 0.7 }, animate: { opacity: 1, scale: 1 } };
      case 'fade':
      default: return { initial: { ...base }, animate: { opacity: 1 } };
    }
  };

  const variants = getVariants();

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={variants.initial}
      animate={isInView ? variants.animate : variants.initial}
      transition={{ duration, delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  );
}