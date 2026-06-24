import { FaArrowUp, FaWhatsapp } from 'react-icons/fa'
import { company } from '../data/siteData.js'
import useScrollPosition from '../hooks/useScrollPosition.js'

export default function FloatingActions() {
  const visible = useScrollPosition() > 500

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col gap-3">
      <a
        href={`https://wa.me/${company.whatsapp}`}
        className="grid h-14 w-14 place-items-center rounded-full bg-green-500 text-xl text-white shadow-premium transition hover:-translate-y-1 hover:bg-green-600"
        aria-label="Message S. Shah Construction on WhatsApp"
      >
        <FaWhatsapp />
      </a>
      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        className={`grid h-12 w-12 place-items-center rounded-full bg-brand-black text-white shadow-premium transition ${
          visible ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
        aria-label="Back to top"
      >
        <FaArrowUp />
      </button>
    </div>
  )
}
