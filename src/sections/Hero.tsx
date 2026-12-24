
import { motion, useReducedMotion } from 'motion/react'
import { ArrowDownRight, Code2, BriefcaseBusiness, ArrowUpRight } from 'lucide-react'
import '../styles/hero.css'

export default function Hero() {
  const reducedMotion = useReducedMotion()

  return (
    <section className="hero" id="home">
      <div className="hero-glow" aria-hidden="true" />

      <motion.div
        className="hero-content"
        initial={reducedMotion ? false : { opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: reducedMotion ? 0 : 0.7 }}
      >
        <div className="hero-eyebrow">
          <span className="status-dot" />
          Welcome to my little corner of the internet
        </div>

        <h1>
          Hey, I'm Trisha<span className="hero-period">.</span>
          <span className="hero-gradient">
            Curiosity meets code.
          </span>
        </h1>

        <p className="hero-description">
          Computer Science undergraduate at MIT Manipal.
          Exploring artificial intelligence, building meaningful
          software and turning curious ideas into real applications.
        </p>

        <div className="hero-actions">
          <a href="#work" className="primary-button">
            Explore my work
            <ArrowDownRight size={19} />
          </a>

          <a href="#about" className="secondary-button">
            Get to know me
            <ArrowUpRight size={17} />
          </a>
        </div>

        <div className="hero-socials">
          <a
            href="https://github.com/codewithtrisha09"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
          >
           <Code2 size={21} />
          </a>

          <a
            href="https://www.linkedin.com/in/trisha-shetty-057a5836a/"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
          >
<BriefcaseBusiness size={21} />
          </a>

          <span className="social-divider" />
          <span>Made with curiosity.</span>
        </div>
      </motion.div>

      <motion.div
        className="hero-visual"
        initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{
          duration: reducedMotion ? 0 : 0.9,
          delay: reducedMotion ? 0 : 0.15
        }}
      >
        <div className="character-frame">
          <img
            src={`${import.meta.env.BASE_URL}images/mini-trisha.webp` }
            alt="Mini Trisha, a fictional developer character in her cozy coding studio"
            onError={event => {
              event.currentTarget.hidden = true
            }}
          />

          <div className="character-caption">
            <span className="status-dot" />
            MINI TRISHA / DEVELOPER HQ
          </div>
        </div>

        <div className="visual-index">
          FIG. 01 — MY DIGITAL WORLD
        </div>
      </motion.div>
    </section>
  )
}
