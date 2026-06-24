import { motion } from 'framer-motion'

export default function Hero({ eyebrow, title, text, image, children, compact = false }) {
  return (
    <section
      className={`relative isolate flex items-center overflow-hidden bg-brand-black ${compact ? 'min-h-[56vh] pt-24' : 'min-h-screen pt-24'}`}
    >
      <img src={image} alt="" className="absolute inset-0 -z-20 h-full w-full object-cover" />
      <div className="hero-overlay absolute inset-0 -z-10" />
      <div className="section-padding container-premium">
        <motion.div
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="max-w-4xl"
        >
          {eyebrow && <p className="eyebrow mb-5">{eyebrow}</p>}
          <h1 className="font-display text-4xl font-black tracking-tight text-white sm:text-6xl lg:text-7xl">
            {title}
          </h1>
          {text && <p className="mt-6 max-w-2xl text-lg leading-8 text-white/78 sm:text-xl">{text}</p>}
          {children && <div className="mt-9 flex flex-col gap-4 sm:flex-row">{children}</div>}
        </motion.div>
      </div>
    </section>
  )
}
