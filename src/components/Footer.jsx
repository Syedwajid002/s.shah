import { Link } from 'react-router-dom'
import Logo from './Logo.jsx'
import { company, navLinks, services, socialLinks } from '../data/siteData.js'

export default function Footer() {
  return (
    <footer className="bg-brand-black text-white">
      <div className="container-premium grid gap-10 px-5 py-16 sm:px-8 md:grid-cols-2 lg:grid-cols-4 lg:px-12">
        <div>
          <Logo />
          <p className="mt-6 leading-7 text-white/65">
            Premium construction, renovation, extension, roofing and building services for homes and businesses across London.
          </p>
          <div className="mt-6 flex gap-3">
            {socialLinks.map((item) => {
              const Icon = item.icon
              return (
                <a
                  key={item.label}
                  href={item.href}
                  aria-label={item.label}
                  className="grid h-10 w-10 place-items-center rounded-md bg-white/8 text-white transition hover:bg-brand-red"
                >
                  <Icon />
                </a>
              )
            })}
          </div>
        </div>
        <div>
          <h3 className="font-display text-lg font-black">Quick Links</h3>
          <ul className="mt-5 space-y-3">
            {navLinks.map((link) => (
              <li key={link.path}>
                <Link to={link.path} className="text-white/65 transition hover:text-white">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-black">Services</h3>
          <ul className="mt-5 space-y-3">
            {services.slice(0, 6).map((service) => (
              <li key={service.title} className="text-white/65">
                {service.title}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="font-display text-lg font-black">Contact</h3>
          <address className="mt-5 space-y-3 not-italic text-white/65">
            <p>{company.location}</p>
            {company.phones.map((phone) => (
              <a key={phone} href={`tel:${phone.replaceAll(' ', '')}`} className="block transition hover:text-white">
                {phone}
              </a>
            ))}
            <p>{company.hours}</p>
          </address>
        </div>
      </div>
      <div className="border-t border-white/10 px-5 py-6 text-center text-sm text-white/55">
        Copyright &copy; {new Date().getFullYear()} {company.name}. All rights reserved.
      </div>
    </footer>
  )
}
