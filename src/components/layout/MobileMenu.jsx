import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { X, ChevronDown, ChevronRight } from "lucide-react";
import { navCategories } from "../../data/mockData";

const allLinks = [
  { name: "Home", href: "/" },
  { name: "Shop All", href: "/shop" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
  { name: "Contact", href: "/contact" },
  { name: "Wishlist", href: "/wishlist" },
];

export default function MobileMenu({ onClose, setAuthOpen }) {
  const [openCategory, setOpenCategory] = useState(null);

  return (
    <motion.div
      initial={{ x: "100%" }}
      animate={{ x: 0 }}
      exit={{ x: "100%" }}
      transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
      className="fixed inset-0 z-[60] bg-surface-container-lowest/98 backdrop-blur-2xl flex flex-col"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-6 py-5 border-b border-outline-variant/10">
        <span className="text-xl font-headline font-bold text-primary uppercase tracking-widest">
          Nex Computers
        </span>
        <button
          id="mobile-close-btn"
          onClick={onClose}
          className="p-2 text-on-surface-variant hover:text-primary transition-colors"
        >
          <X size={22} />
        </button>
      </div>

      {/* Links */}
      <div className="flex-1 overflow-y-auto px-6 py-6 space-y-1">
        {allLinks.map((link) => (
          <Link
            key={link.name}
            to={link.href}
            onClick={onClose}
            className="flex items-center gap-3 py-3 text-on-surface-variant hover:text-primary border-b border-outline-variant/10 font-headline uppercase tracking-wider text-sm transition-colors"
          >
            <ChevronRight size={14} className="text-primary/50" />
            {link.name}
          </Link>
        ))}

        {/* Categories accordion */}
        <div className="pt-4">
          <p className="text-[10px] font-headline text-primary uppercase tracking-widest mb-3">Categories</p>
          {navCategories.map((cat) => (
            <div key={cat.name}>
              <button
                onClick={() => setOpenCategory(openCategory === cat.name ? null : cat.name)}
                className="w-full flex items-center justify-between py-3 text-on-surface-variant hover:text-primary border-b border-outline-variant/10 font-headline uppercase tracking-wider text-sm transition-colors"
              >
                {cat.name}
                <ChevronDown
                  size={14}
                  className={`transition-transform ${openCategory === cat.name ? "rotate-180 text-primary" : ""}`}
                />
              </button>
              {openCategory === cat.name && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="pl-4 py-2 space-y-2 overflow-hidden"
                >
                  {[...cat.subcategories, ...cat.extras].map((sub) => (
                    <Link
                      key={sub}
                      to={`/shop?brand=${encodeURIComponent(sub)}`}
                      onClick={onClose}
                      className="block text-sm text-on-surface-variant hover:text-primary py-1.5 transition-colors"
                    >
                      {sub}
                    </Link>
                  ))}
                </motion.div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Footer actions */}
      <div className="border-t border-outline-variant/10 px-6 py-5 flex gap-3">
        <button
          onClick={() => { setAuthOpen(true); onClose(); }}
          className="flex-1 py-3 font-headline text-xs uppercase tracking-widest text-on-primary monolith-gradient kinetic-glow"
        >
          Sign In
        </button>
        <Link
          to="/contact"
          onClick={onClose}
          className="flex-1 py-3 font-headline text-xs uppercase tracking-widest text-primary border border-primary/30 hover:bg-primary/5 text-center transition-colors"
        >
          Contact
        </Link>
      </div>
    </motion.div>
  );
}
