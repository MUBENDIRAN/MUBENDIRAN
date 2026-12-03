import { motion, useReducedMotion } from 'motion/react'
import { awsServices } from '../data/portfolio'
import { EASE, Reveal } from './motion'

export default function About() {
  const reduce = useReducedMotion()

  return (
    <section id="about" className="section alt">
      <div className="wrap about-grid">
        <figure>
          <motion.div
            className="about-frame"
            initial={reduce ? false : { clipPath: 'inset(12% 12% 12% 12%)' }}
            whileInView={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 0.9, ease: EASE }}
          >
            <motion.img
              className="about-photo"
              src="/images/about.png"
              alt="Developer working"
              initial={reduce ? false : { scale: 1.08 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1, ease: EASE }}
            />
          </motion.div>
          <figcaption className="about-caption">Backend and applied AI, Chennai</figcaption>
        </figure>
        <div className="about-copy prose">
          <Reveal as="h2">About</Reveal>
          <Reveal delay={0.06}>
            <p>
              I'm a B.E. Electronics and Communication Engineering student at <strong>Rajalakshmi Institute of Technology, Chennai</strong>, focused on backend engineering and applied AI systems.
            </p>
            <p>
              I build software from system design through cloud deployment. The part I care about is what still works after the demo.
            </p>
          </Reveal>
          <Reveal delay={0.12}>
            <div className="note">
              <p className="note-title">ShopSense, patent filed</p>
              <p className="note-meta">202441017518 · October 2024</p>
              <p>RFID navigation for visually impaired shoppers, with real-time audio feedback.</p>
            </div>
            <p className="aws-line"><span>AWS. </span>{awsServices.join(', ')}</p>
            <a className="text-link" href="mailto:mubemubendiran@gmail.com">Email me</a>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
