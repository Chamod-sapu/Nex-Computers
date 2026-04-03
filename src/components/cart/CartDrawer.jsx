import { motion, AnimatePresence } from "framer-motion";
import { X, Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { Link } from "react-router-dom";
import useCartStore from "../../store/useCartStore";
import useCurrencyStore from "../../store/useCurrencyStore";
import { lkrToUsd } from "../../utils/formatPrice";

export default function CartDrawer({ onClose }) {
  const { items, removeItem, updateQty } = useCartStore();
  const { currency, rate } = useCurrencyStore();

  const subtotal = items.reduce((sum, item) => sum + item.price_lkr * item.quantity, 0);
  const displayTotal = currency === "USD"
    ? `$ ${lkrToUsd(subtotal, rate)}`
    : `LKR ${new Intl.NumberFormat("en-LK").format(subtotal)}`;

  return (
    <>
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[55] bg-surface-container-lowest/70 backdrop-blur-sm"
      />

      {/* Drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="fixed top-0 right-0 h-full w-full max-w-[420px] z-[60] bg-surface-container-lowest border-l border-outline-variant/20 flex flex-col"
        style={{ boxShadow: "-20px 0 80px rgba(0,0,0,0.5)" }}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-outline-variant/10 flex-shrink-0">
          <div>
            <h3 className="font-headline font-bold text-xl uppercase tracking-tighter text-on-surface">
              Your Cart
            </h3>
            <p className="text-[10px] text-on-surface-variant uppercase tracking-widest mt-0.5">
              {items.length} item{items.length !== 1 ? "s" : ""}
            </p>
          </div>
          <button
            id="cart-close-btn"
            onClick={onClose}
            className="p-2 text-on-surface-variant hover:text-primary transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4 no-scrollbar">
          <AnimatePresence mode="popLayout">
            {items.length === 0 ? (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="flex flex-col items-center justify-center h-full py-24 text-center"
              >
                <ShoppingBag size={48} className="text-outline/40 mb-4" />
                <p className="font-headline font-bold text-lg text-on-surface-variant uppercase tracking-wide">
                  Cart is Empty
                </p>
                <p className="text-sm text-on-surface-variant/60 mt-2">
                  Add some products to get started
                </p>
                <Link
                  to="/shop"
                  onClick={onClose}
                  className="mt-6 px-8 py-2.5 font-headline text-xs uppercase tracking-widest text-on-primary monolith-gradient kinetic-glow"
                >
                  Browse Shop
                </Link>
              </motion.div>
            ) : (
              items.map((item) => (
                <motion.div
                  key={item.id}
                  layout
                  initial={{ opacity: 0, x: 40 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -40 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                  className="flex gap-4 items-start py-4 border-b border-outline-variant/10 last:border-none"
                >
                  {/* Image */}
                  <div className="w-20 h-20 bg-surface-container-high flex-shrink-0 overflow-hidden">
                    {item.images?.[0] ? (
                      <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <ShoppingBag size={20} className="text-outline" />
                      </div>
                    )}
                  </div>

                  {/* Info */}
                  <div className="flex-grow min-w-0">
                    <p className="text-[10px] text-primary uppercase tracking-widest font-headline truncate">
                      {item.brand}
                    </p>
                    <h5 className="font-headline font-bold text-sm text-on-surface leading-tight mt-0.5 line-clamp-2">
                      {item.name}
                    </h5>
                    <div className="flex items-center justify-between mt-3">
                      <span className="font-headline font-bold text-sm text-primary">
                        {currency === "USD"
                          ? `$ ${lkrToUsd(item.price_lkr * item.quantity, rate)}`
                          : `LKR ${new Intl.NumberFormat("en-LK").format(item.price_lkr * item.quantity)}`}
                      </span>
                      {/* Qty controls */}
                      <div className="flex items-center border border-outline-variant/30">
                        <button
                          onClick={() => updateQty(item.id, item.quantity - 1)}
                          className="w-7 h-7 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                        >
                          <Minus size={12} />
                        </button>
                        <span className="w-8 text-center font-headline text-sm">{item.quantity}</span>
                        <button
                          onClick={() => updateQty(item.id, item.quantity + 1)}
                          className="w-7 h-7 flex items-center justify-center text-on-surface-variant hover:text-primary transition-colors"
                        >
                          <Plus size={12} />
                        </button>
                      </div>
                    </div>
                  </div>

                  {/* Remove */}
                  <button
                    onClick={() => removeItem(item.id)}
                    className="flex-shrink-0 p-1.5 text-error/50 hover:text-error transition-colors"
                    aria-label="Remove item"
                  >
                    <Trash2 size={14} />
                  </button>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-outline-variant/10 px-6 py-6 flex-shrink-0 space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-on-surface-variant font-label">Subtotal</span>
              <span className="font-headline font-bold text-base text-on-surface">{displayTotal}</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-on-surface-variant font-label">Shipping</span>
              <span className="text-sm font-bold text-green-400">FREE</span>
            </div>
            <Link
              to="/checkout"
              onClick={onClose}
              id="cart-checkout-btn"
              className="w-full h-14 flex items-center justify-center font-headline font-bold uppercase tracking-widest text-on-primary monolith-gradient kinetic-glow hover:scale-[1.02] transition-transform"
            >
              Checkout Now
            </Link>
            <button
              onClick={onClose}
              className="w-full py-2 text-[10px] font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </motion.div>
    </>
  );
}
