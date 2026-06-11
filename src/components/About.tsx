import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';

const FEATURES = [
  { icon: '\u25C8', title: 'Direct Trade', desc: 'Sourced from farmers we know personally' },
  { icon: '\u25C8', title: 'Small Batch', desc: 'Roasted in 15kg lots for peak freshness' },
  { icon: '\u25C8', title: 'Zero Waste', desc: 'Composting & recyclable packaging only' },
  { icon: '\u25C8', title: 'Community', desc: 'Weekly events & local partnerships' },
];

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-80px' });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.7, delay, ease: 'easeOut' }}
    >
      {children}
    </motion.div>
  );
}

export default function About() {
  return (
    <section className="about" id="about">
      <div className="about__inner">
        <FadeIn>
          <div className="about__image-wrapper">
            <img
              className="about__image"
              src="https://images.pexels.com/photos/302899/pexels-photo-302899.jpeg?auto=compress&cs=tinysrgb&w=800"
              alt="Artisan coffee being carefully poured into a ceramic cup"
            />
            <div className="about__image-overlay" />
            <div className="about__image-badge">Since 2018</div>
          </div>
        </FadeIn>

        <div>
          <FadeIn>
            <span className="about__label">Our Story</span>
          </FadeIn>
          <FadeIn delay={0.1}>
            <h2 className="about__title">
              Crafted With Care,<br />Served With Soul
            </h2>
          </FadeIn>
          <FadeIn delay={0.2}>
            <p className="about__text">
              Ember &amp; Co. was born from a simple belief: great coffee deserves
              a great space. What started as a small roastery in a converted
              warehouse has grown into a neighborhood gathering place where
              every detail matters.
            </p>
          </FadeIn>
          <FadeIn delay={0.3}>
            <p className="about__text">
              We source our beans directly from farmers in Ethiopia, Colombia,
              and Guatemala, roasting each batch in-house to unlock flavors
              that mass production can never capture. Our baristas train for
              months before they ever pull a shot for a guest.
            </p>
          </FadeIn>
          <FadeIn delay={0.4}>
            <div className="about__features">
              {FEATURES.map((f) => (
                <div key={f.title} className="about__feature">
                  <div className="about__feature-icon">{f.icon}</div>
                  <div className="about__feature-title">{f.title}</div>
                  <div className="about__feature-desc">{f.desc}</div>
                </div>
              ))}
            </div>
          </FadeIn>
        </div>
      </div>
    </section>
  );
}
