import { motion, useReducedMotion } from 'framer-motion'

export default function FloatingParticles() {
  const reduce = useReducedMotion()
  return <div className="particle-field" aria-hidden="true">{Array.from({ length: reduce ? 8 : 28 }, (_, i) => <motion.i key={i} className={`particle p${i % 4}`} initial={{ y: '110vh', x: `${(i * 37) % 100}vw`, opacity: 0 }} animate={{ y: '-12vh', opacity: [0, .72, .42, 0], x: [`${(i * 37) % 100}vw`, `${(i * 37 + (i % 2 ? 8 : -8)) % 100}vw`] }} transition={{ duration: 11 + (i % 8) * 2, repeat: Infinity, delay: (i % 12) * -1.3, ease: 'linear' }} />)}</div>
}
