import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { Coffee, Music, Leaf } from 'lucide-react';

const SERVICES = [
  {
    Icon: Coffee,
    title: 'Artisan Coffee',
    desc: 'Single-origin beans roasted in-house weekly. Every cup is a journey from farm to table, crafted by trained baristas who treat espresso as an art form.',
  },
  {
    Icon: Music,
    title: 'Evening Sessions',
    desc: 'Live jazz and acoustic sets every Friday and Saturday. Natural wine, small plates, and candlelight turn coffee hour into something unforgettable.',
  },
  {
    Icon: Leaf,
    title: 'Garden Courtyard',
    desc: 'A sun-dappled courtyard surrounded by herbs and ferns. The perfect place to slow down with a pour-over and let the morning unfold at its own pace.',
  },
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

export default function Services() {
  return (
    <section className="services" id="services">
      <div className="services__inner">
        <FadeIn>
          <header className="services__header">
            <span className="services__label">What We Offer</span>
            <h2 className="services__title">Crafted With Intention</h2>
          </header>
        </FadeIn>

        <div className="services__grid">
          {SERVICES.map((service, i) => (
            <FadeIn key={service.title} delay={i * 0.12}>
              <article className="services__card">
                <div className="services__card-icon">
                  <service.Icon size={24} strokeWidth={1.5} />
                </div>
                <h3 className="services__card-title">{service.title}</h3>
                <p className="services__card-desc">{service.desc}</p>
              </article>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}
