

// import React, { useRef } from 'react';
// import { motion, useInView } from 'framer-motion';

// export function StaggerContainer({
//   children,
//   className = '',
//   delay = 0,
//   staggerDelay = 0.08,
// }) {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, amount: 0.1 });

//   return (
//     <motion.div ref={ref} className={className}>
//       {React.Children.map(children, (child, index) => (
//         <motion.div
//           key={index}
//           initial={{ opacity: 0, y: 30 }}
//           animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
//           transition={{ 
//             duration: 0.5, 
//             delay: delay + index * staggerDelay,
//             ease: [0.22, 1, 0.36, 1]
//           }}
//         >
//           {child}
//         </motion.div>
//       ))}
//     </motion.div>
//   );
// }


import React, { useRef } from 'react';
import { motion, useInView } from 'framer-motion';

export function StaggerContainer({
  children,
  className = '',
  delay = 0,
  staggerDelay = 0.08,
}) {
  const ref = useRef(null);
  // once: false kiya - har baar animate hoga
  const isInView = useInView(ref, { once: false, amount: 0.1 });

  return (
    <motion.div ref={ref} className={className}>
      {React.Children.map(children, (child, index) => (
        <motion.div
          key={index}
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 }}
          transition={{ 
            duration: 0.5, 
            delay: delay + index * staggerDelay,
            ease: [0.22, 1, 0.36, 1]
          }}
        >
          {child}
        </motion.div>
      ))}
    </motion.div>
  );
}