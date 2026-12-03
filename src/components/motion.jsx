import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react'

export const EASE = [0.22, 1, 0.36, 1]

export function ScrollProgress() {
  const reduce = useReducedMotion()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 })
  if (reduce) return null
  return <motion.div className="scroll-progress" style={{ scaleX }} />
}

export function Reveal({ children, className, delay = 0, y = 16, as = 'div', ...rest }) {
  const reduce = useReducedMotion()
  if (reduce) {
    const Tag = as
    return <Tag className={className} {...rest}>{children}</Tag>
  }
  const Comp = motion[as]
  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -12% 0px' }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      {...rest}
    >
      {children}
    </Comp>
  )
}

const group = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07 } },
}

const item = {
  hidden: { opacity: 0, y: 14 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
}

export function InViewGroup({ children, className, stagger = 0.07 }) {
  const reduce = useReducedMotion()
  if (reduce) return <div className={className}>{children}</div>
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      variants={{ ...group, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </motion.div>
  )
}

export function InViewItem({ children, className, as = 'div', ...rest }) {
  const reduce = useReducedMotion()
  if (reduce) {
    const Tag = as
    return <Tag className={className} {...rest}>{children}</Tag>
  }
  const Comp = motion[as]
  return (
    <Comp className={className} variants={item} {...rest}>
      {children}
    </Comp>
  )
}
