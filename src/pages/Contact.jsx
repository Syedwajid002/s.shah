import { useEffect, useState } from 'react'
import emailjs from '@emailjs/browser'
import { FaClock, FaMapMarkedAlt, FaPhoneAlt } from 'react-icons/fa'
import Hero from '../components/Hero.jsx'
import PageTransition from '../components/PageTransition.jsx'
import SectionHeader from '../components/SectionHeader.jsx'
import { company, services } from '../data/siteData.js'
import { setPageMeta } from '../utils/seo.js'

const initialForm = {
  name: '',
  email: '',
  phone: '',
  service: '',
  message: '',
}

export default function Contact() {
  const [form, setForm] = useState(initialForm)
  const [status, setStatus] = useState({ type: '', message: '' })
  const [submitting, setSubmitting] = useState(false)

  useEffect(() => {
    setPageMeta({
      title: 'Contact S. Shah Construction Ltd | Free Quote London',
      description: 'Contact S. Shah Construction Ltd for construction, loft conversion, home extension, roofing, kitchen and bathroom renovation quotes in London.',
      path: '/contact',
    })
  }, [])

  const updateField = (event) => {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  const submitForm = async (event) => {
    event.preventDefault()
    setSubmitting(true)
    setStatus({ type: '', message: '' })

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY

    if (!serviceId || !templateId || !publicKey) {
      setSubmitting(false)
      setStatus({
        type: 'error',
        message: 'EmailJS is ready in the code, but the environment keys are not configured yet. Please call us directly for now.',
      })
      return
    }

    try {
      await emailjs.send(serviceId, templateId, form, { publicKey })
      setForm(initialForm)
      setStatus({ type: 'success', message: 'Thank you. Your quote request has been sent successfully.' })
    } catch {
      setStatus({ type: 'error', message: 'Something went wrong while sending the form. Please call us directly.' })
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <PageTransition>
      <Hero
        compact
        eyebrow="Contact"
        title="Request a free construction quote"
        text="Tell us what you are planning and our London team will help shape the next practical step."
        image="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=1800&q=85"
      />
      <section className="section-padding bg-brand-soft">
        <div className="container-premium grid gap-10 lg:grid-cols-[1.05fr_0.95fr]">
          <div className="rounded-md bg-white p-6 shadow-premium sm:p-8">
            <SectionHeader eyebrow="Get Free Quote" title="Start your project conversation" />
            <form onSubmit={submitForm} className="grid gap-5">
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-brand-black">
                  Name
                  <input required name="name" value={form.name} onChange={updateField} className="rounded-md border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-brand-red focus:ring-4 focus:ring-red-500/10" />
                </label>
                <label className="grid gap-2 text-sm font-bold text-brand-black">
                  Email
                  <input required type="email" name="email" value={form.email} onChange={updateField} className="rounded-md border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-brand-red focus:ring-4 focus:ring-red-500/10" />
                </label>
              </div>
              <div className="grid gap-5 sm:grid-cols-2">
                <label className="grid gap-2 text-sm font-bold text-brand-black">
                  Phone
                  <input required name="phone" value={form.phone} onChange={updateField} className="rounded-md border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-brand-red focus:ring-4 focus:ring-red-500/10" />
                </label>
                <label className="grid gap-2 text-sm font-bold text-brand-black">
                  Service Required
                  <select required name="service" value={form.service} onChange={updateField} className="rounded-md border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-brand-red focus:ring-4 focus:ring-red-500/10">
                    <option value="">Select a service</option>
                    {services.map((service) => (
                      <option key={service.title} value={service.title}>
                        {service.title}
                      </option>
                    ))}
                  </select>
                </label>
              </div>
              <label className="grid gap-2 text-sm font-bold text-brand-black">
                Message
                <textarea required name="message" value={form.message} onChange={updateField} rows="6" className="resize-none rounded-md border border-slate-200 px-4 py-3 font-normal outline-none transition focus:border-brand-red focus:ring-4 focus:ring-red-500/10" />
              </label>
              {status.message && (
                <p className={`rounded-md px-4 py-3 text-sm font-semibold ${status.type === 'success' ? 'bg-green-50 text-green-700' : 'bg-red-50 text-red-700'}`}>
                  {status.message}
                </p>
              )}
              <button type="submit" className="btn-primary w-full sm:w-auto" disabled={submitting}>
                {submitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </div>

          <aside className="rounded-md bg-brand-black p-6 text-white shadow-premium sm:p-8">
            <SectionHeader eyebrow="Company Information" title={company.name} light />
            <div className="space-y-6">
              <Info icon={FaMapMarkedAlt} title="Location" text={company.location} />
              <Info icon={FaPhoneAlt} title="Phone" text={company.phones.join(' / ')} />
              <Info icon={FaClock} title="Business Hours" text={company.hours} />
            </div>
            <div className="mt-8 grid min-h-64 place-items-center rounded-md border border-white/10 bg-white/[0.06] p-6 text-center">
              <div>
                <FaMapMarkedAlt className="mx-auto text-4xl text-brand-lightRed" />
                <p className="mt-4 font-display text-2xl font-black">Google Map Placeholder</p>
                <p className="mt-2 text-white/65">London, United Kingdom</p>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </PageTransition>
  )
}

function Info({ icon: Icon, title, text }) {
  return (
    <div className="flex gap-4">
      <div className="grid h-12 w-12 shrink-0 place-items-center rounded-md bg-brand-red text-white">
        <Icon />
      </div>
      <div>
        <h3 className="font-display text-lg font-black">{title}</h3>
        <p className="mt-1 text-white/65">{text}</p>
      </div>
    </div>
  )
}
