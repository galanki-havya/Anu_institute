import { Link } from "react-router-dom";
import { Mail, Phone, MapPin, Facebook, Instagram, Youtube } from "lucide-react";
import site from "@/data/site";
import { branches } from "@/data/branches";

export function Footer() {
  return (
    <footer className="relative bg-[#001B3D] text-white pt-16 pb-10 overflow-hidden">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#D4AF37]/40 to-transparent" />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(212,175,55,0.08),transparent_55%)] pointer-events-none" />

      <div className="container-pro relative z-10 grid grid-cols-1 gap-10 md:grid-cols-4">
        <div>
          <h3 className="font-display text-2xl text-gold mb-4">ANU</h3>
          <p className="text-white/70 text-sm leading-relaxed">
            Empowering students through specialized education since 2004.
          </p>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-white">Quick Links</h4>
          <ul className="space-y-3 text-sm text-white/70">
            <li>
              <Link to="/about" className="hover:text-gold transition-colors duration-300">
                About Us
              </Link>
            </li>
            <li>
              <Link to="/courses" className="hover:text-gold transition-colors duration-300">
                Courses
              </Link>
            </li>
            <li>
              <Link to="/admissions" className="hover:text-gold transition-colors duration-300">
                Admissions
              </Link>
            </li>
            <li>
              <Link to="/gallery" className="hover:text-gold transition-colors duration-300">
                Gallery
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-gold transition-colors duration-300">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-white">Branches</h4>
          <ul className="space-y-3 text-sm text-white/70">
            {branches.slice(0, 6).map((b) => (
              <li key={b.id}>
                <Link
                  to={`/${b.id}`}
                  className="hover:text-gold transition-colors duration-300"
                >
                  {b.name.split(" ").slice(0, 2).join(" ")}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h4 className="font-display text-lg mb-4 text-white">Reach Us</h4>
          <ul className="space-y-4 text-sm text-white/70">
            <li className="flex items-start gap-2">
              <MapPin size={16} className="text-gold mt-1 shrink-0" />
              <span>{site.address}</span>
            </li>
            <li className="flex items-start gap-2">
              <Phone size={16} className="text-gold mt-1 shrink-0" />
              <span>
                {site.phones.map((p, i) => (
                  <a
                    key={p}
                    href={`tel:${p}`}
                    className="hover:text-gold transition-colors duration-300"
                  >
                    {p}
                    {i < site.phones.length - 1 ? ", " : ""}
                  </a>
                ))}
              </span>
            </li>
            <li className="flex items-start gap-2">
              <Mail size={16} className="text-gold mt-1 shrink-0" />
              <a
                href={`mailto:${site.email}`}
                className="hover:text-gold transition-colors duration-300 break-all"
              >
                {site.email}
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="relative z-10 mt-12 border-t border-white/10 pt-6 text-center text-sm text-white/50">
        <p>© {new Date().getFullYear()} ANU Educational Institutions. All rights reserved.</p>
        <p className="mt-1">Tirupati, Andhra Pradesh — India</p>
      </div>
    </footer>
  );
}
