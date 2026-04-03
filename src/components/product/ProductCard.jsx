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

  const displayPrice = currency === "USD"
    ? `$ ${lkrToUsd(product.price_lkr, rate)}`
    : `LKR ${new Intl.NumberFormat("en-LK").format(product.price_lkr)}`;

  const originalPrice = product.discount_percent > 0
    ? product.price_lkr / (1 - product.discount_percent / 100)
    : null;

  return (
    <Link
      to={`/product/${product.slug}`}
      id={`product-card-${product.id}`}
      className="product-card group relative bg-surface-container-low border border-outline-variant/10 hover:border-primary/25 flex flex-col overflow-hidden transition-all duration-500 block"
    >
      {/* Image Container */}
      <div className="relative aspect-[4/5] overflow-hidden bg-surface-container-high flex-shrink-0">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-col gap-1.5">
          {product.discount_percent > 0 && (
            <Badge type="sale">Sale {product.discount_percent}%</Badge>
          )}
          {product.badge === "new" && <Badge type="new">New</Badge>}
          {product.is_used && <Badge type="used">Used</Badge>}
          {product.badge === "gaming" && <Badge type="gaming">Gaming</Badge>}
        </div>

        {/* Stock */}
        {product.stock > 0 && product.stock <= 3 && (
          <div className="absolute top-3 right-3 z-10 px-2 py-0.5 bg-yellow-500/20 border border-yellow-500/30 text-[10px] font-bold text-yellow-400 uppercase tracking-wider">
            Only {product.stock} left
          </div>
        )}

        {/* Wishlist button */}
        <button
          onClick={handleWishlist}
          className={`absolute top-3 right-3 z-10 w-8 h-8 flex items-center justify-center border transition-all duration-300 opacity-0 group-hover:opacity-100 ${
            wishlisted
              ? "bg-primary text-on-primary border-primary"
              : "bg-surface/80 backdrop-blur-sm border-outline-variant/30 text-on-surface-variant hover:border-primary hover:text-primary"
          } ${product.stock <= 3 && product.stock > 0 ? "!top-12" : ""}`}
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
        >
          <Heart size={14} fill={wishlisted ? "currentColor" : "none"} />
        </button>

        {/* Product Image */}
        {!imgError ? (
          <img
            src={product.images?.[0]}
            alt={product.name}
            loading="lazy"
            onError={() => setImgError(true)}
            className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center bg-surface-container-highest">
            <span className="material-symbols-outlined text-outline text-5xl">image_not_supported</span>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-surface/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
      </div>

      {/* Card Body */}
      <div className="p-5 flex flex-col gap-3 flex-grow">
        {/* Brand */}
        <p className="text-[10px] font-headline text-primary tracking-widest uppercase">
          {product.brand}
        </p>

        {/* Name */}
        <h4 className="font-headline font-bold text-base leading-tight text-on-surface group-hover:text-primary transition-colors line-clamp-2">
          {product.name}
        </h4>

        {/* Rating */}
        {product.rating && (
          <div className="flex items-center gap-2">
            <RatingStars rating={product.rating} size="sm" showValue />
            {product.reviews_count && (
              <span className="text-[10px] text-on-surface-variant">({product.reviews_count})</span>
            )}
          </div>
        )}

        {/* Price */}
        <div className="mt-auto pt-3 flex items-center justify-between">
          <div>
            <div className="font-headline font-bold text-lg text-primary">{displayPrice}</div>
            {originalPrice && currency === "LKR" && (
              <div className="text-xs text-on-surface-variant line-through mt-0.5">
                LKR {new Intl.NumberFormat("en-LK").format(originalPrice)}
              </div>
            )}
            {currency === "LKR" && product.price_usd && (
              <div className="text-[10px] text-outline mt-0.5 uppercase tracking-wider">
                ~$ {product.price_usd.toLocaleString()} USD
              </div>
            )}
          </div>

          {/* Add to Cart */}
          <motion.button
            whileTap={{ scale: 0.9 }}
            onClick={handleAddToCart}
            className="w-10 h-10 flex items-center justify-center bg-primary/10 text-primary hover:bg-primary hover:text-on-primary border border-primary/20 hover:border-primary transition-all duration-300"
            aria-label="Add to cart"
          >
            <ShoppingCart size={16} />
          </motion.button>
        </div>
      </div>
    </Link>
  );
}
