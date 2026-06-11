import { motion } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

export default function Hero() {
  return (
    <section className="hero" id="hero">
      <div className="hero__grain" />
      <div className="hero__glow hero__glow--right" />
      <div className="hero__glow hero__glow--left" />

      <div className="hero__content">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <span className="hero__badge">
            Est. 2018 &middot; Artisan Coffee House
          </span>
        </motion.div>

        <motion.h1
          className="hero__headline"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.4 }}
        >
          Where Every Cup
          <br />
          Tells a <span className="hero__headline-accent">Story</span>
        </motion.h1>

        <motion.p
          className="hero__subheadline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
        >
          Hand-roasted single-origin beans, crafted with precision
          and served in a space designed for connection. Experience
          coffee that transforms your everyday ritual.
        </motion.p>

        <motion.div
          className="hero__actions"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.8 }}
        >
          <a href="#services" className="hero__cta-primary">Explore Menu</a>
          <a href="#contact" className="hero__cta-secondary">Contact Us</a>
        </motion.div>

        <motion.div
          className="hero__stats"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
        >
          <div>
            <div className="hero__stat-value">12+</div>
            <div className="hero__stat-label">Single Origins</div>
          </div>
          <div>
            <div className="hero__stat-value">4.9</div>
            <div className="hero__stat-label">Average Rating</div>
          </div>
          <div>
            <div className="hero__stat-value">8K+</div>
            <div className="hero__stat-label">Happy Customers</div>
          </div>
        </motion.div>
      </div>

      <motion.div
        className="hero__scroll"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <span className="hero__scroll-text">Scroll</span>
        <motion.div
          animate={{ y: [0, 6, 0] }}
          transition={{ repeat: Infinity, duration: 1.5, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} style={{ color: 'var(--color-neutral-500)' }} />
        </motion.div>
      </motion.div>
    </section>
  );
}
