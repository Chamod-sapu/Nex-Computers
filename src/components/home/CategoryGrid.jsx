import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import { categories } from "../../data/mockData";

const categoryImages = {
  "laptops": "https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800&q=80",
  "desktop-pc": "https://images.unsplash.com/photo-1587831990711-23ca6441447b?w=800&q=80",
  "components": "https://images.unsplash.com/photo-1555618254-50e7d1f97600?w=800&q=80",
  "accessories": "https://images.unsplash.com/photo-1561112078-7d24e04c3407?w=800&q=80",
  "mobile": "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=800&q=80",
  "software": "https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=800&q=80",
  "pos-system": "https://images.unsplash.com/photo-1556742031-c6961e8560b0?w=800&q=80",
  "network-cctv": "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=800&q=80",
  "used-items": "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?w=800&q=80",
};

const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] },
  },
};

export default function CategoryGrid() {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.1, once: true });

  return (
    <section className="py-24 px-4 md:px-8 bg-surface-container-lowest">
      <div className="max-w-screen-2xl mx-auto">
        {/* Heading */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="section-heading">Core Categories</h2>
            <div className="section-underline" />
          </div>
          <p className="text-on-surface-variant max-w-xs text-sm md:text-right leading-relaxed">
            Explore our curated selection of high-performance computing hardware and enterprise solutions.
          </p>
        </div>

        {/* 3x3 Grid */}
        <motion.div
          ref={ref}
          variants={containerVariants}
          initial="hidden"
          animate={inView ? "visible" : "hidden"}
          className="grid grid-cols-1 md:grid-cols-3 gap-px bg-outline-variant/10"
        >
          {categories.map((cat) => (
            <motion.div key={cat.id} variants={cardVariants}>
              <Link
                to={`/category/${cat.slug}`}
                id={`category-${cat.slug}`}
                className="group relative overflow-hidden h-72 md:h-80 bg-surface-container-low border border-outline-variant/10 hover:border-primary/40 transition-all duration-500 flex items-end"
              >
                {/* Background Image */}
                <img
                  src={categoryImages[cat.slug]}
                  alt={cat.name}
                  loading="lazy"
                  className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-65 group-hover:scale-110 transition-all duration-700"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/30 to-transparent" />

                {/* Hover spotlight */}
                <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                  style={{ background: "radial-gradient(ellipse at center bottom, rgba(77, 142, 255, 0.15) 0%, transparent 70%)" }}
                />

                {/* Content */}
                <div className="relative z-10 p-6 w-full">
                  <h3 className="font-headline text-2xl font-bold uppercase tracking-wide text-on-surface group-hover:text-primary transition-colors duration-300">
                    {cat.name}
                  </h3>
                  <p className="text-sm text-on-surface-variant mt-1">{cat.subtitle}</p>
                </div>

                {/* Arrow */}
                <div className="absolute top-5 right-5 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0">
                  <ArrowUpRight className="text-primary" size={20} />
                </div>

                {/* Bottom glow line */}
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-primary/0 group-hover:bg-primary/40 transition-all duration-500" />
              </Link>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
