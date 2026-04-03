import { useState } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingCart, Heart, ArrowLeft, ChevronRight, Shield, Truck, RotateCcw } from "lucide-react";
import useCartStore from "../store/useCartStore";
import useWishlistStore from "../store/useWishlistStore";
import useCurrencyStore from "../store/useCurrencyStore";
import { products } from "../data/mockData";
import Badge from "../components/ui/Badge";
import RatingStars from "../components/ui/RatingStars";
import ProductCard from "../components/product/ProductCard";
import { lkrToUsd } from "../utils/formatPrice";
import toast from "react-hot-toast";

const TABS = ["Description", "Specifications", "Reviews"];

export default function ProductPage() {
  const { slug } = useParams();
  const product = products.find((p) => p.slug === slug);
  const [activeImage, setActiveImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [activeTab, setActiveTab] = useState("Description");
  const addItem = useCartStore((s) => s.addItem);
  const { isWishlisted, toggleItem } = useWishlistStore();
  const { currency, rate } = useCurrencyStore();

  if (!product) {
    return (
      <main className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <p className="font-headline text-2xl text-on-surface-variant">Product not found</p>
          <Link to="/shop" className="mt-4 inline-block text-primary hover:underline">Back to Shop</Link>
        </div>
      </main>
    );
  }

  const wishlisted = isWishlisted(product.id);
  const displayPrice = currency === "USD"
    ? `$ ${lkrToUsd(product.price_lkr, rate)}`
    : `LKR ${new Intl.NumberFormat("en-LK").format(product.price_lkr)}`;

  const handleAddToCart = () => {
    addItem(product, quantity);
    toast.success("Added to cart!", {
      style: { background: "#151b2d", color: "#dce1fb", border: "1px solid rgba(173,198,255,0.2)" },
    });
  };

  const related = products.filter((p) => p.category_id === product.category_id && p.id !== product.id).slice(0, 4);

  return (
    <main className="min-h-screen pt-24 pb-20 px-4 md:px-8">
      <div className="max-w-screen-2xl mx-auto">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 text-[10px] font-label uppercase tracking-widest text-on-surface-variant mb-10">
          <Link to="/" className="hover:text-primary transition-colors">Home</Link>
          <ChevronRight size={10} />
          <Link to="/shop" className="hover:text-primary transition-colors">Shop</Link>
          <ChevronRight size={10} />
          <Link to={`/category/${product.category?.toLowerCase().replace(/\s+/g, "-")}`} className="hover:text-primary transition-colors">
            {product.category}
          </Link>
          <ChevronRight size={10} />
          <span className="text-primary/60 truncate max-w-[200px]">{product.name}</span>
        </nav>

        {/* Product Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Gallery */}
          <div className="lg:col-span-7 space-y-4">
            <div className="relative aspect-[4/3] bg-surface-container-low overflow-hidden">
              <img
                src={product.images?.[activeImage] || product.images?.[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-surface/20 to-transparent pointer-events-none" />
              {product.badge === "gaming" && (
                <div className="absolute bottom-4 right-4">
                  <Badge type="gaming">Gaming Series</Badge>
                </div>
              )}
            </div>

            {/* Thumbnails */}
            {product.images && product.images.length > 1 && (
              <div className="grid grid-cols-4 gap-3">
                {product.images.map((img, i) => (
                  <button
                    key={i}
                    onClick={() => setActiveImage(i)}
                    className={`aspect-square overflow-hidden border-2 transition-all ${
                      activeImage === i ? "border-primary" : "border-outline-variant/10 hover:border-primary/40"
                    }`}
                  >
                    <img src={img} alt="" className={`w-full h-full object-cover ${activeImage !== i ? "opacity-60 hover:opacity-100" : ""} transition-opacity`} />
                  </button>
                ))}
                <div className="aspect-square bg-surface-container-high border border-outline-variant/10 flex items-center justify-center cursor-pointer hover:border-primary/40 transition-colors">
                  <span className="text-primary font-headline text-sm font-bold">+12</span>
                </div>
              </div>
            )}
          </div>

          {/* Product Info */}
          <div className="lg:col-span-5 space-y-6">
            {/* Status */}
            <div className="flex items-center gap-3 flex-wrap">
              {product.brand && (
                <span className="px-2 py-1 bg-primary/10 text-primary text-[10px] font-bold tracking-widest uppercase border border-primary/20">
                  {product.brand}
                </span>
              )}
              {product.stock > 0 ? (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-green-500 shadow-[0_0_8px_#22c55e]" />
                  <span className="text-[10px] text-green-400 font-bold uppercase tracking-widest">In Stock ({product.stock} units)</span>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <span className="text-[10px] text-red-400 font-bold uppercase tracking-widest">Out of Stock</span>
                </div>
              )}
            </div>

            {/* Name */}
            <h1 className="font-headline font-bold text-3xl md:text-4xl text-on-surface leading-tight tracking-tight">
              {product.name}
            </h1>
            {product.rating && (
              <div className="flex items-center gap-3">
                <RatingStars rating={product.rating} size="md" showValue />
                <span className="text-xs text-on-surface-variant">({product.reviews_count} reviews)</span>
              </div>
            )}

            {/* Price */}
            <div className="space-y-1">
              <span className="text-xs text-primary/70 uppercase tracking-widest font-bold">Price</span>
              <div className="flex items-baseline gap-4">
                <span className="text-4xl font-headline font-medium text-primary">{displayPrice}</span>
                {currency === "LKR" && (
                  <span className="text-lg text-on-surface-variant/60 italic">~$ {lkrToUsd(product.price_lkr, rate)} USD</span>
                )}
              </div>
              {product.discount_percent > 0 && (
                <div className="flex items-center gap-2">
                  <span className="text-sm text-on-surface-variant line-through">
                    LKR {new Intl.NumberFormat("en-LK").format(product.price_lkr / (1 - product.discount_percent / 100))}
                  </span>
                  <Badge type="sale">Save {product.discount_percent}%</Badge>
                </div>
              )}
            </div>

            {/* Benefits */}
            <div className="p-5 bg-surface-container-low border-l-2 border-primary/30 space-y-3">
              <div className="flex items-center gap-3 text-sm">
                <Shield size={16} className="text-primary flex-shrink-0" />
                <span>{product.warranty || "1 Year Local Warranty"}</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <Truck size={16} className="text-primary flex-shrink-0" />
                <span>Free Island-wide Delivery (Express)</span>
              </div>
              <div className="flex items-center gap-3 text-sm">
                <RotateCcw size={16} className="text-primary flex-shrink-0" />
                <span>7-Day Return Policy</span>
              </div>
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                {/* Qty */}
                <div className="flex items-center border border-outline-variant/30 h-12">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 h-full text-on-surface-variant hover:text-primary transition-colors flex items-center"
                  >
                    <span className="material-symbols-outlined text-lg">remove</span>
                  </button>
                  <span className="w-12 text-center font-headline text-base">{String(quantity).padStart(2, "0")}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 h-full text-on-surface-variant hover:text-primary transition-colors flex items-center"
                  >
                    <span className="material-symbols-outlined text-lg">add</span>
                  </button>
                </div>

                {/* Add to Cart */}
                <motion.button
                  whileTap={{ scale: 0.97 }}
                  onClick={handleAddToCart}
                  id="add-to-cart-btn"
                  disabled={product.stock === 0}
                  className="flex-grow h-12 monolith-gradient kinetic-glow text-on-primary font-headline font-bold uppercase tracking-widest flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed hover:brightness-110 transition-all"
                >
                  <ShoppingCart size={16} />
                  Add to Cart
                </motion.button>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => toggleItem(product)}
                  id="wishlist-product-btn"
                  className={`flex-1 h-11 border transition-all flex items-center justify-center gap-2 text-xs font-label uppercase tracking-widest ${
                    wishlisted
                      ? "border-primary/50 text-primary bg-primary/5"
                      : "border-outline-variant/30 text-on-surface-variant hover:border-primary/50 hover:text-on-surface"
                  }`}
                >
                  <Heart size={14} fill={wishlisted ? "currentColor" : "none"} />
                  {wishlisted ? "Wishlisted" : "Add to Wishlist"}
                </button>
                <button className="flex-1 h-11 border border-outline-variant/30 hover:border-primary/50 text-on-surface-variant hover:text-on-surface transition-all flex items-center justify-center gap-2 text-xs font-label uppercase tracking-widest">
                  <span className="material-symbols-outlined text-sm">compare_arrows</span>
                  Compare
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="mt-24 border-t border-outline-variant/10">
          <div className="flex gap-8 md:gap-12 overflow-x-auto no-scrollbar py-6 border-b border-outline-variant/10">
            {TABS.map((tab) => (
              <button
                key={tab}
                id={`tab-${tab.toLowerCase()}`}
                onClick={() => setActiveTab(tab)}
                className={`relative font-headline font-bold uppercase tracking-widest text-sm whitespace-nowrap transition-colors flex-shrink-0 pb-1 ${
                  activeTab === tab
                    ? "text-primary after:absolute after:-bottom-1 after:left-0 after:w-full after:h-0.5 after:bg-primary after:shadow-[0_0_8px_#adc6ff]"
                    : "text-on-surface-variant hover:text-primary"
                }`}
              >
                {tab}
                {tab === "Reviews" && product.reviews_count && (
                  <span className="ml-1 text-[10px] text-outline">({product.reviews_count})</span>
                )}
              </button>
            ))}
          </div>

          {/* Tab Content */}
          <div className="pt-10 grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2">
              {activeTab === "Description" && (
                <div className="space-y-6">
                  <h3 className="font-headline font-bold text-2xl uppercase">Technical Mastery. Unmatched Performance.</h3>
                  <p className="text-on-surface-variant leading-relaxed text-base">{product.description}</p>
                </div>
              )}

              {activeTab === "Specifications" && product.specs && (
                <div className="bg-surface-container-low border border-outline-variant/10 overflow-hidden">
                  <div className="p-4 bg-surface-container-high border-b border-outline-variant/20">
                    <h4 className="font-headline font-bold uppercase text-sm tracking-widest">Full Specifications</h4>
                  </div>
                  <table className="w-full text-sm">
                    <tbody>
                      {Object.entries(product.specs).map(([key, val], i) => (
                        <tr key={key} className={`border-b border-outline-variant/10 ${i % 2 === 0 ? "bg-surface-container-low" : "bg-surface-container"}`}>
                          <td className="p-4 text-on-surface-variant uppercase font-bold font-label text-xs w-1/3 tracking-wider">{key}</td>
                          <td className="p-4 text-on-surface font-label">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}

              {activeTab === "Reviews" && (
                <div className="space-y-6">
                  <div className="flex items-center gap-6">
                    <div className="text-center">
                      <div className="text-5xl font-headline font-bold text-primary">{product.rating?.toFixed(1)}</div>
                      <RatingStars rating={product.rating || 0} size="md" showValue={false} />
                      <div className="text-xs text-on-surface-variant mt-1">{product.reviews_count} reviews</div>
                    </div>
                  </div>
                  <p className="text-on-surface-variant text-sm">Sign in to leave a review.</p>
                </div>
              )}
            </div>

            {/* Quick Specs sidebar */}
            {product.specs && (
              <div className="lg:col-span-1">
                <div className="bg-surface-container-low border border-outline-variant/10 overflow-hidden sticky top-24">
                  <div className="p-4 bg-surface-container-high border-b border-outline-variant/20">
                    <h4 className="font-headline font-bold uppercase text-sm tracking-widest">Core Specs</h4>
                  </div>
                  <table className="w-full text-xs">
                    <tbody>
                      {Object.entries(product.specs).slice(0, 5).map(([key, val]) => (
                        <tr key={key} className="border-b border-outline-variant/10">
                          <td className="p-3 text-on-surface-variant uppercase font-bold w-1/3">{key}</td>
                          <td className="p-3 text-on-surface">{val}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <section className="mt-24">
            <h2 className="section-heading mb-3">Complete Your Setup</h2>
            <div className="section-underline mb-10" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((p) => <ProductCard key={p.id} product={p} />)}
            </div>
          </section>
        )}
      </div>
    </main>
  );
}
