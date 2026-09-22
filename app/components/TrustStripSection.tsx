'use client';

import { motion, useReducedMotion } from 'framer-motion';

const STACK = [
  'Next.js',
  'React',
  'Vercel',
  'Resend',
  'Stripe',
  'Framer Motion',
  'Google Analytics',
  'Meta Pixel',
];

export default function TrustStripSection() {
  const reduce = useReducedMotion();

  return (
    <section className="trust-strip" aria-label="Tecnologías que usamos">
      <div className="trust-strip-wrap">
        <motion.div
          className="trust-strip-inner"
          initial={reduce ? false : { opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <span className="trust-strip-label">
            Construido con tecnología premium
          </span>
          <div className="trust-strip-items" aria-hidden="true">
            <div className="trust-strip-track">
              {[...STACK, ...STACK].map((tech, i) => (
                <span key={i} className="trust-strip-item">
                  <span className="trust-strip-dot" />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
