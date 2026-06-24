import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { FaArrowRight, FaMapMarkerAlt, FaStar } from 'react-icons/fa'
import AnimatedCounter from '../components/AnimatedCounter.jsx'
import Hero from '../components/Hero.jsx'
import PageTransition from '../components/PageTransition.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { areas, features, projects, services, stats, testimonials } from '../data/siteData.js'
import { setPageMeta } from '../utils/seo.js'

export default function Home() {
  useEffect(() => {
    setPageMeta({
      title: 'S. Shah Construction Ltd | Construction Company London',
      path: '/',
    })
  }, [])

  return (
    <PageTransition>
      <Hero
        eyebrow="London Construction Specialists"
        title="Building London's Future With Quality & Precision"
        text="Trusted specialists in construction, renovations, loft conversions, extensions, roofing, plumbing and building services across London."
        image="https://images.unsplash.com/photo-1503387762-592deb58ef4e?auto=format&fit=crop&w=1800&q=85"
      >
        <Link to="/contact" className="btn-primary">
          Get Free Quote <FaArrowRight />
        </Link>
        <Link to="/projects" className="btn-secondary">
          View Projects
        </Link>
      </Hero>

      <section className="section-padding bg-white">
        <div className="container-premium">
          <SectionHeader
            eyebrow="Our Services"
            title="Complete building services for London properties"
            text="From structural construction to refined interior upgrades, our team delivers reliable work with careful project management."
            center
          />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
            {services.map((service, index) => {
              const Icon = service.icon
              return (
                <motion.article
                  key={service.title}
                  initial={{ opacity: 0, y: 26 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ delay: index * 0.04 }}
                  className="group rounded-md border border-slate-200 bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-2 hover:border-brand-red hover:shadow-premium"
                >
                  <div className="grid h-12 w-12 place-items-center rounded-md bg-red-50 text-xl text-brand-red transition group-hover:bg-brand-red group-hover:text-white">
                    <Icon />
                  </div>
                  <h3 className="mt-5 font-display text-lg font-black">{service.title}</h3>
                  <p className="mt-3 text-sm leading-6 text-slate-600">{service.text}</p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-soft">
        <div className="container-premium grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
          <SectionHeader
            eyebrow="Why Choose Us"
            title="A practical, premium build experience"
            text="We combine disciplined site work with direct communication, so each project feels controlled from first visit to final handover."
          />
          <div className="grid gap-5 sm:grid-cols-2">
            {features.map((feature) => {
              const Icon = feature.icon
              return (
                <motion.article
                  key={feature.title}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="rounded-md bg-white p-7 shadow-sm"
                >
                  <Icon className="text-3xl text-brand-red" />
                  <h3 className="mt-5 font-display text-xl font-black">{feature.title}</h3>
                  <p className="mt-3 leading-7 text-slate-600">{feature.text}</p>
                </motion.article>
              )
            })}
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-black">
        <div className="container-premium grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((stat) => (
            <AnimatedCounter key={stat.label} {...stat} />
          ))}
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-premium">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeader
              eyebrow="Featured Projects"
              title="Recent craftsmanship across London"
              text="A sample of extensions, conversions, refurbishments and exterior works delivered with modern construction standards."
            />
            <Link to="/projects" className="btn-primary mb-12 self-start md:self-auto">
              View All Projects
            </Link>
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.slice(0, 6).map((project) => (
              <ProjectCard key={project.name} project={project} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-soft">
        <div className="container-premium">
          <SectionHeader eyebrow="Areas We Serve" title="Local construction support across West London and beyond" center />
          <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-7">
            {areas.map((area) => (
              <motion.div
                key={area}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-md bg-white p-5 text-center font-bold shadow-sm"
              >
                <FaMapMarkerAlt className="mx-auto mb-3 text-brand-red" />
                {area}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-white">
        <div className="container-premium">
          <SectionHeader eyebrow="Testimonials" title="Trusted by homeowners and businesses" center />
          <div className="grid gap-6 md:grid-cols-3">
            {testimonials.map((testimonial) => (
              <motion.article
                key={testimonial.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-md border border-slate-200 p-7 shadow-sm"
              >
                <div className="mb-5 flex gap-1 text-brand-red">
                  {Array.from({ length: testimonial.rating }).map((_, index) => (
                    <FaStar key={index} />
                  ))}
                </div>
                <p className="leading-7 text-slate-600">"{testimonial.review}"</p>
                <h3 className="mt-6 font-display text-lg font-black">{testimonial.name}</h3>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      <section className="section-padding bg-brand-black">
        <div className="container-premium rounded-md bg-[linear-gradient(135deg,#DC2626,#111111)] p-8 text-center shadow-premium sm:p-12">
          <h2 className="font-display text-3xl font-black text-white sm:text-5xl">Ready To Start Your Project?</h2>
          <p className="mx-auto mt-4 max-w-2xl text-white/75">
            Speak with a London construction team that can turn ideas into a clear, buildable plan.
          </p>
          <Link to="/contact" className="btn-secondary mt-8">
            Get Free Quote
          </Link>
        </div>
      </section>
    </PageTransition>
  )
}
