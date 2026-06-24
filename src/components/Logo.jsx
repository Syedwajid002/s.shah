import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Logo({ compact = false }) {
  return (
    <Link
      to="/"
      className="flex items-center gap-3"
      aria-label="S. Shah Construction home"
    >
      <img
        src={logo}
        alt="S. Shah Construction Ltd"
        className="h-12 w-auto object-contain"
      />

      {!compact && (
        <span className="leading-tight">
          <span className="block font-display text-sm font-black uppercase tracking-wide text-white md:text-base">
            S. Shah
          </span>
          <span className="block text-[11px] font-bold uppercase tracking-[0.2em] text-white/70">
            Construction Ltd
          </span>
        </span>
      )}
    </Link>
  );
}
