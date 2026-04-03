import { Link } from "react-router-dom";
import useCartStore from "../store/useCartStore";
import useCurrencyStore from "../store/useCurrencyStore";
import { Trash2, Plus, Minus, ShoppingBag } from "lucide-react";
import { lkrToUsd } from "../utils/formatPrice";
import { motion, AnimatePresence } from "framer-motion";

export default function Cart() {
  const { items, removeItem, updateQty } = useCartStore();
  const { currency, rate } = useCurrencyStore();
  const subtotal = items.reduce((sum, i) => sum + i.price_lkr * i.quantity, 0);

  if (items.length === 0) {
    return (
      <main className="min-h-screen pt-24 flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag size={56} className="text-outline/30 mx-auto mb-6" />
          <p className="font-headline text-2xl text-on-surface-variant uppercase">Cart is Empty</p>
          <Link to="/shop" className="mt-6 btn-primary px-8 py-3 inline-flex">Browse Shop</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-screen-2xl mx-auto">
        <h1 className="section-heading mb-2 mt-6">Your Cart</h1>
        <div className="section-underline mb-10" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="popLayout">
              {items.map((item) => (
                <motion.div key={item.id} layout exit={{ opacity: 0, x: -40 }} className="flex gap-4 p-5 bg-surface-container-low border border-outline-variant/10">
                  <div className="w-24 h-24 bg-surface-container-high flex-shrink-0 overflow-hidden">
                    <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-grow">
                    <p className="text-[10px] text-primary uppercase tracking-widest">{item.brand}</p>
                    <h4 className="font-headline font-bold mt-1">{item.name}</h4>
                    <div className="flex items-center justify-between mt-4">
                      <span className="font-headline font-bold text-primary">
                        {currency === "USD" ? `$ ${lkrToUsd(item.price_lkr, rate)}` : `LKR ${new Intl.NumberFormat("en-LK").format(item.price_lkr)}`}
                      </span>
                      <div className="flex items-center border border-outline-variant/30">
                        <button onClick={() => updateQty(item.id, item.quantity - 1)} className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary"><Minus size={12} /></button>
                        <span className="w-10 text-center font-headline text-sm">{item.quantity}</span>
                        <button onClick={() => updateQty(item.id, item.quantity + 1)} className="w-8 h-8 flex items-center justify-center text-on-surface-variant hover:text-primary"><Plus size={12} /></button>
                      </div>
                      <button onClick={() => removeItem(item.id)} className="text-error/50 hover:text-error transition-colors"><Trash2 size={16} /></button>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
          <div className="lg:col-span-1">
            <div className="sticky top-24 bg-surface-container-low border border-outline-variant/10 p-6 space-y-4">
              <h3 className="font-headline font-bold uppercase tracking-widest text-sm">Order Summary</h3>
              <div className="space-y-3 border-b border-outline-variant/10 pb-4">
                <div className="flex justify-between text-sm"><span className="text-on-surface-variant">Subtotal</span><span>LKR {new Intl.NumberFormat("en-LK").format(subtotal)}</span></div>
                <div className="flex justify-between text-sm"><span className="text-on-surface-variant">Shipping</span><span className="text-green-400 font-bold">FREE</span></div>
              </div>
              <div className="flex justify-between font-headline font-bold text-base">
                <span>Total</span>
                <span className="text-primary">LKR {new Intl.NumberFormat("en-LK").format(subtotal)}</span>
              </div>
              <Link to="/checkout" id="cart-checkout-page-btn" className="w-full h-12 flex items-center justify-center monolith-gradient kinetic-glow text-on-primary font-headline font-bold uppercase tracking-widest">
                Proceed to Checkout
              </Link>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
