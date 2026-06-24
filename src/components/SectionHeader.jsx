import { motion } from 'framer-motion'

export default function SectionHeader({ eyebrow, title, text, center = false, light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.6 }}
      className={`mb-12 max-w-3xl ${center ? 'mx-auto text-center' : ''}`}
    >
      {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
      <h2 className={`font-display text-3xl font-black tracking-tight sm:text-4xl lg:text-5xl ${light ? 'text-white' : 'text-brand-black'}`}>
        {title}
      </h2>
      {text && <p className={`mt-5 text-lg leading-8 ${light ? 'text-white/75' : 'text-slate-600'}`}>{text}</p>}
    </motion.div>
  )
}
