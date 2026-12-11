import { useRef } from 'react'
import { motion, useInView, useReducedMotion } from 'framer-motion'

const directionOffset = {
  up: { y: 22 },
  down: { y: -22 },
  left: { x: 22 },
  right: { x: -22 },
  scale: { scale: 0.97 },
  fade: {},
}

export function Reveal({ children, className = '', delay = 0, direction = 'up', duration = 0.6 }) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, amount: 0.14 })
  const reduceMotion = useReducedMotion()
  const offset = directionOffset[direction] ?? directionOffset.up

  return (
    <motion.div
      ref={ref}
      className={className}
      initial={reduceMotion ? false : { opacity: 0, ...offset }}
      animate={reduceMotion || inView ? { opacity: 1, x: 0, y: 0, scale: 1 } : { opacity: 0, ...offset }}
      transition={{ duration: reduceMotion ? 0 : duration, delay: reduceMotion ? 0 : delay, ease: [0.22, 1, 0.36, 1] }}
    >
      {children}
    </motion.div>
  )
}
