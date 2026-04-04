import { useState } from "react";
import { Link } from "react-router-dom";
import { Heart, ShoppingCart } from "lucide-react";
import { motion } from "framer-motion";
import useCartStore from "../../store/useCartStore";
import useWishlistStore from "../../store/useWishlistStore";
import useCurrencyStore from "../../store/useCurrencyStore";
import Badge from "../ui/Badge";
import RatingStars from "../ui/RatingStars";
import { formatPrice, lkrToUsd } from "../../utils/formatPrice";
import toast from "react-hot-toast";

export default function ProductCard({ product }) {
  const [imgError, setImgError] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const { isWishlisted, toggleItem } = useWishlistStore();
  const { currency, rate } = useCurrencyStore();
  const wishlisted = isWishlisted(product.id);

  const handleAddToCart = (e) => {
    e.preventDefault();
    addItem(product, 1);
    toast.success(`${product.name.slice(0, 30)} added to cart`, {
      style: { background: "#151b2d", color: "#dce1fb", border: "1px solid rgba(173,198,255,0.2)" },
      iconTheme: { primary: "#adc6ff", secondary: "#002e6a" },
    });
  };

  const handleWishlist = (e) => {
    e.preventDefault();
    toggleItem(product);
    toast(wishlisted ? "Removed from wishlist" : "Added to wishlist ❤️", {
      style: { background: "#151b2d", color: "#dce1fb", border: "1px solid rgba(173,198,255,0.2)" },
    });
  };

  const displayPriceLKR = `LKR ${new Intl.NumberFormat("en-LK").format(product.price_lkr)}`;
  const displayPriceUSD = `Est. $${lkrToUsd(product.price_lkr, rate).toLocaleString()} USD`;

  return (
    <div className="group relative bg-surface-container-low overflow-hidden transition-all duration-300 glow-hover border border-transparent hover:border-primary/20 flex flex-col h-full">
      {/* Image Container */}
      <Link 
        to={`/product/${product.slug}`}
        className="aspect-[4/5] relative overflow-hidden bg-surface-container-highest block flex-shrink-0"
      >
        {/* Badges */}
        <div className="absolute top-4 left-4 z-10 flex flex-col gap-1.5">
          {product.stock > 0 ? (
            <div className="bg-primary text-on-primary-container text-[10px] font-headline font-bold px-2 py-1 tracking-widest uppercase">
              In Stock
            </div>
          ) : (
            <div className="bg-error-container text-on-error-container text-[10px] font-headline font-bold px-2 py-1 tracking-widest uppercase">
              Out of Stock
            </div>
          )}
          {product.discount_percent > 0 && (
            <div className="bg-tertiary-container text-on-tertiary-container text-[10px] font-headline font-bold px-2 py-1 tracking-widest uppercase">
              -{product.discount_percent}%
            </div>
          )}
        </div>

        {/* Wishlist toggle */}
        <button
          onClick={handleWishlist}
          className={`absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center border transition-all duration-300 opacity-0 group-hover:opacity-100 ${
            wishlisted
              ? "bg-primary text-on-primary border-primary"
              : "bg-surface/80 backdrop-blur-sm border-outline-variant/30 text-on-surface-variant hover:border-primary hover:text-primary"
          }`}
        >
          <Heart size={14} fill={wishlisted ? "currentColor" : "none"} />
        </button>

        {/* Product Image */}
        {!imgError ? (
          <img
            src={product.images?.[0]}
            alt={product.name}
            className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
            onError={() => setImgError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <span className="material-symbols-outlined text-outline text-5xl">image_not_supported</span>
          </div>
        )}
      </Link>

      {/* Card Content */}
      <div className="p-6 space-y-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start gap-2">
          <Link to={`/product/${product.slug}`} className="flex-grow min-w-0">
            <p className="text-[10px] font-headline text-primary tracking-widest uppercase mb-1 truncate">
              {product.brand}
            </p>
            <h3 className="text-lg font-headline font-bold leading-tight group-hover:text-primary transition-colors line-clamp-2">
              {product.name}
            </h3>
          </Link>
          {product.rating && (
            <div className="flex items-center gap-1 text-tertiary flex-shrink-0">
              <span className="material-symbols-outlined text-xs" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
              <span className="text-xs font-bold">{product.rating}</span>
            </div>
          )}
        </div>

        <div className="space-y-1 mt-auto">
          <p className="text-xl font-headline font-light tracking-tighter text-on-surface">
            {currency === "LKR" ? displayPriceLKR : `$ ${lkrToUsd(product.price_lkr, rate).toLocaleString()}`}
          </p>
          <p className="text-[10px] text-outline font-label uppercase tracking-widest">
            {currency === "LKR" ? displayPriceUSD : displayPriceLKR}
          </p>
        </div>

        <button
          onClick={handleAddToCart}
          className="w-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-headline py-3 text-[10px] uppercase tracking-widest font-bold flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-[0_0_15px_rgba(173,198,255,0.1)] group/btn"
        >
          <ShoppingCart size={14} className="group-hover/btn:translate-x-1 transition-transform" />
          Add to Cart
        </button>
      </div>
    </div>
  );
}
