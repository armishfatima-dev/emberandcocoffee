import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef, useState, useEffect } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const REVIEWS = [
  {
    name: 'Sarah Mitchell',
    role: 'Food Columnist',
    quote: 'Ember & Co. is what every neighborhood coffee shop should aspire to be. The Golden Hour cortado alone is worth the trip — and the warmth of the space keeps me coming back three times a week.',
    rating: 5,
  },
  {
    name: 'James Okoro',
    role: 'Architect & Regular',
    quote: 'I have held client meetings, written proposals, and celebrated milestones here. The Living Room is my second office, but with infinitely better coffee and zero pretension.',
    rating: 5,
  },
  {
    name: 'Mia Chen',
    role: 'Local Resident',
    quote: 'The garden courtyard changed my mornings. There is nothing quite like a slow pour-over surrounded by greenery while the city wakes up. This place is a gift to the neighborhood.',
    rating: 5,
  },
  {
    name: 'David Reeves',
    role: 'Visiting from NYC',
    quote: 'As someone who takes coffee very seriously, I can say the Ethiopian Yirgacheffe pour-over here rivals anything I have had in Brooklyn. The care in every step is unmistakable.',
    rating: 5,
  },
];

function FadeIn({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-60px' });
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

export default function Testimonials() {
  const [active, setActive] = useState(0);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const goTo = (index: number) => {
    setActive(index);
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setActive((prev) => (prev + 1) % REVIEWS.length);
    }, 5000);
  };

  const review = REVIEWS[active];

  return (
    <section className="testimonials" id="testimonials">
      <div className="testimonials__inner">
        <FadeIn>
          <header className="testimonials__header">
            <span className="testimonials__label">Testimonials</span>
            <h2 className="testimonials__title">What Our Guests Say</h2>
          </header>
        </FadeIn>

        <FadeIn delay={0.15}>
          <div className="testimonials__card">
            <Quote className="testimonials__quote-icon" size={40} strokeWidth={1} />

            <AnimatePresence mode="wait">
              <motion.div
                key={active}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.35 }}
              >
                <div className="testimonials__stars">
                  {Array.from({ length: review.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="var(--color-primary-400)" />
                  ))}
                </div>

                <p className="testimonials__quote">
                  &ldquo;{review.quote}&rdquo;
                </p>

                <div className="testimonials__reviewer">
                  <div className="testimonials__avatar">{review.name[0]}</div>
                  <div>
                    <div className="testimonials__name">{review.name}</div>
                    <div className="testimonials__role">{review.role}</div>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          <nav className="testimonials__nav" aria-label="Testimonial navigation">
            <button
              className="testimonials__arrow"
              onClick={() => goTo((active - 1 + REVIEWS.length) % REVIEWS.length)}
              aria-label="Previous testimonial"
            >
              <ChevronLeft size={18} />
            </button>

            <div className="testimonials__dots">
              {REVIEWS.map((_, i) => (
                <button
                  key={i}
                  className={`testimonials__dot ${i === active ? 'testimonials__dot--active' : 'testimonials__dot--inactive'}`}
                  onClick={() => goTo(i)}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>

            <button
              className="testimonials__arrow"
              onClick={() => goTo((active + 1) % REVIEWS.length)}
              aria-label="Next testimonial"
            >
              <ChevronRight size={18} />
            </button>
          </nav>
        </FadeIn>
      </div>
    </section>
  );
}
