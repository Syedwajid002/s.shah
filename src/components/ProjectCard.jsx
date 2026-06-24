import { motion } from 'framer-motion'

export default function ProjectCard({ project }) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{ duration: 0.35 }}
      className="group relative overflow-hidden rounded-md bg-brand-black shadow-premium"
    >
      <img src={project.image} alt={project.name} className="h-80 w-full object-cover transition duration-500 group-hover:scale-105" />
      <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/30 to-transparent opacity-90" />
      <div className="absolute inset-x-0 bottom-0 p-6 text-white">
        <p className="text-sm font-bold uppercase tracking-[0.18em] text-brand-lightRed">{project.category}</p>
        <h3 className="mt-2 font-display text-2xl font-black">{project.name}</h3>
      </div>
      <div className="absolute inset-0 grid place-items-center bg-brand-red/88 opacity-0 transition duration-300 group-hover:opacity-100">
        <span className="rounded-md border border-white/40 px-5 py-3 text-sm font-black uppercase tracking-wide text-white">
          View Project
        </span>
      </div>
    </motion.article>
  )
}
