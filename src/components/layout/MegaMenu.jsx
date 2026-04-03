import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";

export default function MegaMenu({ category, onMouseEnter, onMouseLeave }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 10 }}
      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="absolute top-full left-1/2 -translate-x-1/2 w-[480px] bg-surface-container-lowest/95 backdrop-blur-xl border border-outline-variant/20 shadow-kinetic-lg mt-2 z-50"
      onMouseEnter={onMouseEnter}
      onMouseLeave={onMouseLeave}
    >
      <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-4 h-2 overflow-hidden">
        <div className="w-2 h-2 bg-outline-variant/30 rotate-45 mx-auto mt-1" />
      </div>

      <div className="p-6 grid grid-cols-2 gap-8">
        <div>
          <h4 className="text-[10px] font-headline font-bold text-primary uppercase tracking-widest mb-4">
            Brands & Types
          </h4>
          <div className="flex flex-col gap-2">
            {category.subcategories.map((sub) => (
              <Link
                key={sub}
                to={`/shop?brand=${encodeURIComponent(sub)}`}
                className="text-sm text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
              >
                <span className="w-1 h-1 bg-outline-variant group-hover:bg-primary rounded-full transition-colors" />
                {sub}
              </Link>
            ))}
          </div>
        </div>

        {category.extras.length > 0 && (
          <div>
            <h4 className="text-[10px] font-headline font-bold text-primary uppercase tracking-widest mb-4">
              Special Collections
            </h4>
            <div className="flex flex-col gap-2">
              {category.extras.map((extra) => (
                <Link
                  key={extra}
                  to={`/shop?collection=${encodeURIComponent(extra)}`}
                  className="text-sm text-on-surface-variant hover:text-primary transition-colors flex items-center gap-2 group"
                >
                  <span className="w-1 h-1 bg-outline-variant group-hover:bg-primary rounded-full transition-colors" />
                  {extra}
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="border-t border-outline-variant/10 px-6 py-4">
        <Link
          to={`/category/${category.slug}`}
          className="flex items-center justify-between text-xs font-headline font-bold text-primary uppercase tracking-widest group"
        >
          <span>Browse All {category.name}</span>
          <ArrowUpRight size={14} className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
}
