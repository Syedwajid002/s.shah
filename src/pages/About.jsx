import { useEffect } from 'react'
import { motion } from 'framer-motion'
import { FaCheckCircle } from 'react-icons/fa'
import Hero from '../components/Hero.jsx'
import PageTransition from '../components/PageTransition.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { processSteps } from '../data/siteData.js'
import { setPageMeta } from '../utils/seo.js'

const values = ['Integrity', 'Quality', 'Safety', 'Customer Satisfaction']

export default function About() {
  useEffect(() => {
    setPageMeta({
      title: 'About S. Shah Construction Ltd | London Builders',
      description: 'Learn about S. Shah Construction Ltd, a London construction and renovation company focused on quality, safety and customer satisfaction.',
      path: '/about',
    })
  }, [])

  return (
    <PageTransition>
      <Hero
        compact
        eyebrow="About Us"
        title="A London construction company built on trust and detail"
        text="S. Shah Construction Ltd helps homeowners and businesses improve their properties with structured planning, skilled trades and dependable delivery."
        image="https://images.unsplash.com/photo-1541888946425-d81bb19240f5?auto=format&fit=crop&w=1800&q=85"
      />
      <section className="section-padding bg-white">
        <div className="container-premium grid gap-12 lg:grid-cols-2 lg:items-center">
          <div>
            <SectionHeader
              eyebrow="Company Story"
              title="Premium construction with a practical London mindset"
              text="We understand the pressures of building in London: tight spaces, busy streets, demanding timelines and properties that need thoughtful handling. Our approach is clear communication, tidy site discipline and workmanship that lasts."
            />
            <p className="leading-8 text-slate-600">
              From loft conversions and rear extensions to kitchens, bathrooms, roofing and general building works, we focus on making the process straightforward. Clients choose us because we listen carefully, plan responsibly and keep the finish at the centre of every decision.
            </p>
          </div>
          <img
            src="https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&w=1000&q=80"
            alt="Construction professionals reviewing plans on a London building site"
            className="h-[460px] w-full rounded-md object-cover shadow-premium"
          />
        </div>
      </section>

      <section className="section-padding bg-brand-soft">
        <div className="container-premium grid gap-6 md:grid-cols-2">
          <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-md bg-white p-8 shadow-sm">
            <h2 className="font-display text-3xl font-black">Our Mission</h2>
            <p className="mt-4 leading-8 text-slate-600">
              To deliver reliable, high-quality construction services that improve London homes and commercial properties with care, transparency and lasting value.
            </p>
          </motion.article>
          <motion.article initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="rounded-md bg-brand-black p-8 text-white shadow-premium">
            <h2 className="font-display text-3xl font-black">Our Vision</h2>
            <p className="mt-4 leading-8 text-white/70">
              To be a trusted construction partner across London, known for premium finishes, safe working practices and projects that feel professionally controlled.
            </p>
          </motion.article>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-premium">
          <SectionHeader eyebrow="Core Values" title="The standards behind every project" center />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => (
              <motion.div
                key={value}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="rounded-md border border-slate-200 p-7 text-center shadow-sm"
              >
                <FaCheckCircle className="mx-auto text-3xl text-brand-red" />
                <h3 className="mt-5 font-display text-xl font-black">{value}</h3>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-black">
        <div className="container-premium">
          <SectionHeader eyebrow="Our Process" title="A clear path from consultation to delivery" center light />
          <div className="grid gap-6 md:grid-cols-4">
            {processSteps.map((step, index) => (
              <motion.article
                key={step.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-md border border-white/10 bg-white/[0.06] p-7 text-white"
              >
                <span className="font-display text-5xl font-black text-brand-red">0{index + 1}</span>
                <h3 className="mt-6 font-display text-xl font-black">{step.title}</h3>
                <p className="mt-3 leading-7 text-white/65">{step.text}</p>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
