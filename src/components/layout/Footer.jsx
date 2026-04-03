import { Link } from "react-router-dom";
import { Phone, Mail, MapPin } from "lucide-react";

const quickLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Services", href: "/services" },
  { name: "About Us", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "My Orders", href: "/orders" },
];

const categoryLinks = [
  { name: "Laptops", href: "/category/laptops" },
  { name: "Desktop PC", href: "/category/desktop-pc" },
  { name: "Components", href: "/category/components" },
  { name: "Accessories", href: "/category/accessories" },
  { name: "Network & CCTV", href: "/category/network-cctv" },
  { name: "Used Items", href: "/category/used-items" },
];

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest border-t border-outline-variant/10">
      {/* Main grid */}
      <div className="max-w-screen-2xl mx-auto px-8 py-16 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
        {/* Brand */}
        <div className="space-y-6 lg:col-span-1">
          <Link to="/">
            <span className="text-2xl font-headline font-bold text-primary uppercase tracking-widest">
              Nex Computers
            </span>
          </Link>
          <p className="text-on-surface-variant text-sm leading-relaxed max-w-xs">
            The leading technology partner in North Western Province. Providing cutting-edge hardware and engineering expertise since 2015.
          </p>
          <div className="flex gap-4">
            <a
              href="https://facebook.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg>
            </a>
            <a
              href="https://instagram.com"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:text-primary hover:border-primary/40 transition-all"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/></svg>
            </a>
            <a
              href="https://wa.me/94773421388"
              target="_blank"
              rel="noreferrer"
              className="w-9 h-9 border border-outline-variant/30 flex items-center justify-center text-on-surface-variant hover:text-[#25D366] hover:border-[#25D366]/40 transition-all"
              aria-label="WhatsApp"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
              </svg>
            </a>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-[10px] font-headline font-bold text-primary uppercase tracking-widest mb-6">
            Quick Links
          </h4>
          <ul className="space-y-3">
            {quickLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className="text-sm text-on-surface-variant hover:text-primary hover:translate-x-1 inline-block transition-all duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Categories */}
        <div>
          <h4 className="text-[10px] font-headline font-bold text-primary uppercase tracking-widest mb-6">
            Categories
          </h4>
          <ul className="space-y-3">
            {categoryLinks.map((link) => (
              <li key={link.name}>
                <Link
                  to={link.href}
                  className="text-sm text-on-surface-variant hover:text-primary hover:translate-x-1 inline-block transition-all duration-200"
                >
                  {link.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h4 className="text-[10px] font-headline font-bold text-primary uppercase tracking-widest mb-6">
            Contact Info
          </h4>
          <div className="space-y-4">
            <div className="flex gap-3 items-start">
              <MapPin size={16} className="text-primary mt-0.5 flex-shrink-0" />
              <p className="text-sm text-on-surface-variant leading-relaxed">
                2nd Floor, New Shopping Complex,<br />Kurunegala, Sri Lanka
              </p>
            </div>
            <div className="flex gap-3 items-center">
              <Phone size={16} className="text-primary flex-shrink-0" />
              <div className="text-sm text-on-surface-variant">
                <a href="tel:+94773421388" className="block hover:text-primary transition-colors">+94 77 342 1388</a>
                <a href="tel:+94718155475" className="block hover:text-primary transition-colors">+94 71 815 5475</a>
              </div>
            </div>
            <div className="flex gap-3 items-center">
              <Mail size={16} className="text-primary flex-shrink-0" />
              <a href="mailto:info@nexlanka.com" className="text-sm text-on-surface-variant hover:text-primary transition-colors">
                info@nexlanka.com
              </a>
            </div>
            <div className="mt-4 pt-4 border-t border-outline-variant/10">
              <p className="text-[10px] text-on-surface-variant/60 uppercase tracking-widest">Business Hours</p>
              <p className="text-sm text-on-surface-variant mt-1">Mon–Sat: 9AM – 7PM</p>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-2 h-2 bg-green-500 rounded-full shadow-[0_0_6px_#22c55e]" />
                <span className="text-xs text-green-400 uppercase tracking-widest font-bold">Open Now</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-outline-variant/10 px-8 py-6">
        <div className="max-w-screen-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-on-surface-variant/60">
            © 2025 Nex Computers. Kurunegala, Sri Lanka. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link to="/privacy" className="text-xs text-on-surface-variant/60 hover:text-primary transition-colors uppercase tracking-wider">
              Privacy Policy
            </Link>
            <Link to="/terms" className="text-xs text-on-surface-variant/60 hover:text-primary transition-colors uppercase tracking-wider">
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
