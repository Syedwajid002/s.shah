import { useState } from "react";
import { NavLink } from "react-router-dom";
import { FaBars, FaTimes } from "react-icons/fa";
import Logo from "./Logo.jsx";
import { navLinks } from "../data/siteData.js";
import useScrollPosition from "../hooks/useScrollPosition.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const scrolled = useScrollPosition() > 30;

  const linkClass = ({ isActive }) =>
    `text-sm font-bold uppercase tracking-wide transition duration-300 ${
      isActive ? "text-brand-red" : "text-white hover:text-brand-lightRed"
    }`;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition duration-300 ${scrolled || open ? "bg-brand-black shadow-2xl" : "bg-transparent"}`}
    >
      <nav
        className="container-premium flex items-center justify-between px-5 py-4 sm:px-8 lg:px-12"
        aria-label="Main navigation"
      >
        <Logo />
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClass}>
              {link.label}
            </NavLink>
          ))}
          <NavLink to="/contact" className="btn-primary px-5 py-2.5">
            Get Free Quote
          </NavLink>
        </div>
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid h-11 w-11 place-items-center rounded-md border border-white/20 text-white md:hidden"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
        >
          {open ? <FaTimes /> : <FaBars />}
        </button>
      </nav>
      <div
        className={`overflow-hidden bg-brand-black transition-all duration-300 md:hidden ${open ? "max-h-96 border-t border-white/10" : "max-h-0"}`}
      >
        <div className="space-y-1 px-5 py-5">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                `block rounded-md px-4 py-3 text-sm font-bold uppercase tracking-wide ${
                  isActive
                    ? "bg-brand-red text-white"
                    : "text-white/75 hover:bg-white/5 hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>
      </div>
    </header>
  );
}
