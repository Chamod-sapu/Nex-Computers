import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import useWishlistStore from "../store/useWishlistStore";
import ProductCard from "../components/product/ProductCard";
import { Heart } from "lucide-react";

export default function Wishlist() {
  const { items } = useWishlistStore();
  return (
    <main className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-screen-2xl mx-auto">
        <h1 className="section-heading mb-2 mt-6">Saved Gear</h1>
        <div className="section-underline mb-10" />
        {items.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <Heart size={56} className="text-outline/30 mb-6" />
            <p className="font-headline text-xl text-on-surface-variant uppercase">Wishlist is empty</p>
            <Link to="/shop" className="mt-6 btn-primary px-8 py-3 inline-flex">Browse Shop</Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {items.map((product, i) => (
              <motion.div key={product.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.05 }}>
                <ProductCard product={product} />
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}
