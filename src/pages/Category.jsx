import { useParams } from "react-router-dom";
import { motion } from "framer-motion";
import { categories, products } from "../data/mockData";
import ProductCard from "../components/product/ProductCard";

export default function Category() {
  const { slug } = useParams();
  const category = categories.find((c) => c.slug === slug);
  const filtered = products.filter((p) => p.category?.toLowerCase().replace(/\s+/g, "-") === slug || p.category_id === category?.id);

  return (
    <main className="min-h-screen pt-24 pb-16">
      <div className="relative py-20 px-8 bg-surface-container-lowest overflow-hidden">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 60% 50%, rgba(77,142,255,0.08), transparent 60%)" }} />
        <div className="max-w-screen-2xl mx-auto relative z-10">
          <h1 className="section-heading text-5xl mb-2">{category?.name || slug}</h1>
          <div className="section-underline mb-4" />
          <p className="text-on-surface-variant">{filtered.length} products found</p>
        </div>
      </div>
      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-12">
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filtered.map((product, i) => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05, duration: 0.5 }}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <span className="material-symbols-outlined text-outline/40 text-6xl block mb-4">category</span>
            <p className="font-headline text-xl text-on-surface-variant">No products in this category yet</p>
          </div>
        )}
      </div>
    </main>
  );
}
