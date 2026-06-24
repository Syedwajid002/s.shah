import { useEffect, useMemo, useState } from 'react'
import { AnimatePresence } from 'framer-motion'
import Hero from '../components/Hero.jsx'
import PageTransition from '../components/PageTransition.jsx'
import ProjectCard from '../components/ProjectCard.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { projects } from '../data/siteData.js'
import { setPageMeta } from '../utils/seo.js'

const filters = ['All', 'New Build', 'Loft Conversion', 'Kitchen', 'Bathroom', 'Roofing', 'Extensions']

export default function Projects() {
  const [active, setActive] = useState('All')

  useEffect(() => {
    setPageMeta({
      title: 'Projects Gallery | S. Shah Construction Ltd',
      description: 'Explore sample construction, loft conversion, kitchen, bathroom, roofing and extension projects from S. Shah Construction Ltd in London.',
      path: '/projects',
    })
  }, [])

  const visibleProjects = useMemo(() => {
    if (active === 'All') return projects
    return projects.filter((project) => project.category === active)
  }, [active])

  return (
    <PageTransition>
      <Hero
        compact
        eyebrow="Gallery"
        title="Construction projects shaped for London living"
        text="Browse a sample gallery of extensions, conversions, refurbishments and exterior work inspired by real London property needs."
        image="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85"
      />
      <section className="section-padding bg-white">
        <div className="container-premium">
          <SectionHeader
            eyebrow="Our Work"
            title="Filter by project type"
            text="Use the filters to explore example project categories. Each card reflects the style and finish expected from a premium construction partner."
            center
          />
          <div className="mb-10 flex flex-wrap justify-center gap-3">
            {filters.map((filter) => (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                className={`rounded-md border px-5 py-3 text-sm font-bold uppercase tracking-wide transition ${
                  active === filter
                    ? 'border-brand-red bg-brand-red text-white'
                    : 'border-slate-200 bg-white text-brand-black hover:border-brand-red hover:text-brand-red'
                }`}
              >
                {filter}
              </button>
            ))}
          </div>
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence>
              {visibleProjects.map((project) => (
                <ProjectCard key={project.name} project={project} />
              ))}
            </AnimatePresence>
          </div>
        </div>
      </section>
    </PageTransition>
  )
}
