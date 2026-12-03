import { useRef } from 'react'
import { motion, useReducedMotion, useScroll, useTransform } from 'motion/react'
import { EASE } from './motion'

const LINES = ['Systems that', 'hold up under', 'real use']

const socials = [
  ['https://github.com/MUBENDIRAN', 'fab fa-github', 'GitHub'],
  ['https://www.linkedin.com/in/mubendiran-k/', 'fab fa-linkedin', 'LinkedIn'],
  ['https://www.youtube.com/@MUBENDIRAN', 'fab fa-youtube', 'YouTube'],
]

export default function Hero() {
  const reduce = useReducedMotion()
  const frameRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ['start end', 'end start'],
  })
  const photoY = useTransform(scrollYProgress, [0, 1], [18, -18])
  const scrollTo = id => document.querySelector(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const enter = delay => reduce ? {} : {
    initial: { opacity: 0, y: 14 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.65, delay, ease: EASE },
  }

  return (
    <section id="home" className="hero">
      <div className="wrap hero-grid">
        <div>
          <motion.p className="eyebrow" {...enter(0.05)}>Mubendiran K · Chennai</motion.p>
          <h1>
            {LINES.map((line, i) => (
              <span className="line-mask" key={line}>
                <motion.span
                  initial={reduce ? false : { y: '110%' }}
                  animate={{ y: '0%' }}
                  transition={{ duration: 0.8, delay: 0.12 + i * 0.08, ease: EASE }}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>
          <motion.span
            className="hero-rule"
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 0.7, delay: 0.42, ease: EASE }}
          />
          <motion.p className="role" {...enter(0.48)}>Backend and applied AI · FastAPI, RAG, AWS, Docker</motion.p>
          <motion.p className="lede" {...enter(0.56)}>
            Engineering student at <strong>Rajalakshmi Institute of Technology</strong>, building cloud-native systems, AI pipelines, and FastAPI services.
          </motion.p>
          <motion.div className="actions" {...enter(0.64)}>
            <button type="button" onClick={() => scrollTo('#projects')} className="btn-primary">View selected work</button>
            <button type="button" onClick={() => scrollTo('#contact')} className="btn-outline">Get in touch</button>
          </motion.div>
          <motion.div className="hero-foot" {...enter(0.74)}>
            <span className="status"><span className="dot" /> Available for opportunities</span>
            <div className="socials">
              {socials.map(([href, icon, label]) => (
                <a key={href} href={href} target="_blank" rel="noreferrer" aria-label={label} title={label}>
                  <i className={icon}></i>
                </a>
              ))}
            </div>
          </motion.div>
        </div>
        <div className="portrait-wrap" ref={frameRef}>
          <motion.div
            className="portrait-frame"
            style={reduce ? undefined : { y: photoY }}
            initial={reduce ? false : { clipPath: 'inset(100% 0 0 0)' }}
            animate={{ clipPath: 'inset(0% 0 0 0)' }}
            transition={{ duration: 1.05, delay: 0.18, ease: EASE }}
          >
            <motion.img
              className="portrait"
              src="/images/mubendirank.jpg"
              alt="Mubendiran K"
              initial={reduce ? false : { scale: 1.12 }}
              animate={{ scale: 1 }}
              transition={{ duration: 1.2, delay: 0.18, ease: EASE }}
            />
          </motion.div>
        </div>
      </div>
    </section>
  )
}
