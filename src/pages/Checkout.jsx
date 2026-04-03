import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { motion as m } from "framer-motion";
import { CheckCircle2, ChevronRight } from "lucide-react";
import useCartStore from "../store/useCartStore";
import useCurrencyStore from "../store/useCurrencyStore";
import { lkrToUsd } from "../utils/formatPrice";
import toast from "react-hot-toast";

const STEPS = ["Shipping", "Payment", "Review"];

const PAYMENT_METHODS = [
  { id: "cod", label: "Cash on Delivery", icon: "payments" },
  { id: "bank", label: "Bank Transfer", icon: "account_balance" },
];

export default function Checkout() {
  const [step, setStep] = useState(0);
  const [address, setAddress] = useState({ name: "", phone: "", address: "", city: "", district: "" });
  const [payment, setPayment] = useState("cod");
  const [loading, setLoading] = useState(false);
  const [ordered, setOrdered] = useState(false);
  const { items, clearCart } = useCartStore();
  const { currency, rate } = useCurrencyStore();

  const subtotal = items.reduce((sum, item) => sum + item.price_lkr * item.quantity, 0);

  const handlePlaceOrder = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1500));
    clearCart();
    setOrdered(true);
    setLoading(false);
  };

  if (ordered) {
    return (
      <main className="min-h-screen pt-24 flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <div className="w-20 h-20 mx-auto mb-6 flex items-center justify-center" style={{ boxShadow: "0 0 40px rgba(34,197,94,0.3)" }}>
            <CheckCircle2 size={48} className="text-green-400" />
          </div>
          <h1 className="font-headline text-3xl font-bold uppercase text-on-surface">Order Placed!</h1>
          <p className="text-on-surface-variant mt-4 mb-8">
            Thank you for your order. Our team will contact you at {address.phone} to confirm delivery.
          </p>
          <Link to="/" className="btn-primary inline-flex px-10 py-4">Back to Home</Link>
        </motion.div>
      </main>
    );
  }

  return (
    <main className="min-h-screen pt-24 pb-16 px-4 md:px-8">
      <div className="max-w-4xl mx-auto">
        <h1 className="font-headline text-3xl font-bold uppercase tracking-tight mb-10">Checkout</h1>

        {/* Step indicator */}
        <div className="flex items-center mb-12">
          {STEPS.map((s, i) => (
            <div key={s} className="flex items-center">
              <div className={`flex items-center gap-2 ${i <= step ? "text-primary" : "text-on-surface-variant/40"}`}>
                <div className={`w-8 h-8 flex items-center justify-center text-xs font-headline font-bold border-2 transition-all ${i < step ? "bg-primary border-primary text-on-primary" : i === step ? "border-primary bg-primary/10" : "border-outline-variant/30"}`}>
                  {i < step ? "✓" : i + 1}
                </div>
                <span className="hidden sm:inline text-xs font-headline uppercase tracking-widest">{s}</span>
              </div>
              {i < STEPS.length - 1 && (
                <div className={`flex-1 h-px mx-4 ${i < step ? "bg-primary/50" : "bg-outline-variant/20"}`} style={{ minWidth: "2rem" }} />
              )}
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3">
            {step === 0 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-5">
                <h2 className="font-headline text-xl font-bold uppercase">Shipping Address</h2>
                {[
                  { key: "name", label: "Full Name", type: "text" },
                  { key: "phone", label: "Phone Number", type: "tel" },
                  { key: "address", label: "Street Address", type: "text" },
                  { key: "city", label: "City", type: "text" },
                  { key: "district", label: "District", type: "text" },
                ].map(({ key, label, type }) => (
                  <div key={key}>
                    <label className="block text-[10px] font-headline uppercase tracking-widest text-on-surface-variant mb-2">{label}</label>
                    <input
                      id={`checkout-${key}`}
                      type={type}
                      value={address[key]}
                      onChange={(e) => setAddress({ ...address, [key]: e.target.value })}
                      className="cmd-input"
                      required
                    />
                  </div>
                ))}
                <button
                  onClick={() => setStep(1)}
                  disabled={!address.name || !address.phone || !address.address}
                  className="w-full h-12 monolith-gradient kinetic-glow text-on-primary font-headline font-bold uppercase tracking-widest disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Continue to Payment
                </button>
              </motion.div>
            )}

            {step === 1 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="font-headline text-xl font-bold uppercase">Payment Method</h2>
                {PAYMENT_METHODS.map((pm) => (
                  <label key={pm.id} className={`flex items-center gap-4 p-5 border cursor-pointer transition-all ${payment === pm.id ? "border-primary bg-primary/5" : "border-outline-variant/20 hover:border-primary/40"}`}>
                    <div className={`w-5 h-5 border-2 flex items-center justify-center ${payment === pm.id ? "border-primary" : "border-outline-variant"}`}>
                      {payment === pm.id && <div className="w-2.5 h-2.5 bg-primary" />}
                    </div>
                    <input type="radio" className="sr-only" value={pm.id} checked={payment === pm.id} onChange={() => setPayment(pm.id)} />
                    <span className="material-symbols-outlined text-primary">{pm.icon}</span>
                    <span className="font-headline text-sm uppercase tracking-wider">{pm.label}</span>
                  </label>
                ))}
                <div className="flex gap-3">
                  <button onClick={() => setStep(0)} className="flex-1 h-12 border border-outline-variant/30 text-on-surface-variant hover:text-primary hover:border-primary/40 transition-all font-headline text-xs uppercase tracking-widest">
                    Back
                  </button>
                  <button onClick={() => setStep(2)} className="flex-1 h-12 monolith-gradient kinetic-glow text-on-primary font-headline font-bold uppercase tracking-widest">
                    Review Order
                  </button>
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-6">
                <h2 className="font-headline text-xl font-bold uppercase">Review & Confirm</h2>
                <div className="p-5 bg-surface-container-low border border-outline-variant/10 space-y-3">
                  <p className="text-[10px] font-headline uppercase tracking-widest text-primary">Shipping To</p>
                  <p className="text-sm text-on-surface">{address.name}</p>
                  <p className="text-sm text-on-surface-variant">{address.address}, {address.city}, {address.district}</p>
                  <p className="text-sm text-on-surface-variant">{address.phone}</p>
                </div>
                <div className="p-5 bg-surface-container-low border border-outline-variant/10">
                  <p className="text-[10px] font-headline uppercase tracking-widest text-primary mb-3">Payment</p>
                  <p className="text-sm text-on-surface">{payment === "cod" ? "Cash on Delivery" : "Bank Transfer"}</p>
                </div>
                <div className="flex gap-3">
                  <button onClick={() => setStep(1)} className="flex-1 h-12 border border-outline-variant/30 text-on-surface-variant hover:text-primary hover:border-primary/40 transition-all font-headline text-xs uppercase tracking-widest">
                    Back
                  </button>
                  <button
                    onClick={handlePlaceOrder}
                    disabled={loading}
                    id="place-order-btn"
                    className="flex-1 h-12 monolith-gradient kinetic-glow text-on-primary font-headline font-bold uppercase tracking-widest disabled:opacity-60"
                  >
                    {loading ? "Placing Order..." : "Place Order"}
                  </button>
                </div>
              </motion.div>
            )}
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-2">
            <div className="sticky top-24 bg-surface-container-low border border-outline-variant/10 p-6 space-y-4">
              <h3 className="font-headline font-bold text-sm uppercase tracking-widest">Order Summary</h3>
              <div className="space-y-3 max-h-60 overflow-y-auto no-scrollbar">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3 items-center">
                    <div className="w-12 h-12 bg-surface-container-high flex-shrink-0 overflow-hidden">
                      <img src={item.images?.[0]} alt={item.name} className="w-full h-full object-cover" />
                    </div>
                    <div className="flex-grow min-w-0">
                      <p className="text-xs font-bold truncate">{item.name}</p>
                      <p className="text-[10px] text-on-surface-variant">Qty: {item.quantity}</p>
                    </div>
                    <span className="text-xs font-headline text-primary flex-shrink-0">
                      LKR {new Intl.NumberFormat("en-LK").format(item.price_lkr * item.quantity)}
                    </span>
                  </div>
                ))}
              </div>
              <div className="border-t border-outline-variant/10 pt-4 space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Subtotal</span>
                  <span>LKR {new Intl.NumberFormat("en-LK").format(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-on-surface-variant">Shipping</span>
                  <span className="text-green-400 font-bold">FREE</span>
                </div>
                <div className="flex justify-between font-headline font-bold text-base pt-2 border-t border-outline-variant/10">
                  <span>Total</span>
                  <span className="text-primary">LKR {new Intl.NumberFormat("en-LK").format(subtotal)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
