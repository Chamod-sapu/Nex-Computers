import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Zap } from "lucide-react";

function useCoundown(targetHours = 23) {
  const [timeLeft, setTimeLeft] = useState({ h: targetHours, m: 59, s: 59 });
  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        const totalSec = prev.h * 3600 + prev.m * 60 + prev.s - 1;
        if (totalSec <= 0) return { h: 23, m: 59, s: 59 };
        return {
          h: Math.floor(totalSec / 3600),
          m: Math.floor((totalSec % 3600) / 60),
          s: totalSec % 60,
        };
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);
  return timeLeft;
}

function TimeUnit({ value, label }) {
  return (
    <div className="flex flex-col items-center">
      <div className="bg-on-primary/90 text-primary-container px-4 py-3 font-headline font-black text-2xl md:text-3xl min-w-[60px] text-center">
        {String(value).padStart(2, "0")}
      </div>
      <span className="text-[9px] text-on-primary/70 uppercase tracking-widest mt-1 font-label">{label}</span>
    </div>
  );
}

export default function SpecialOffers() {
  const { h, m, s } = useCoundown(23);

  return (
    <section className="relative py-14 overflow-hidden" style={{ background: "linear-gradient(135deg, #adc6ff 0%, #4d8eff 100%)" }}>
      {/* Texture overlay */}
      <div
        className="absolute inset-0 opacity-10 pointer-events-none"
        style={{ backgroundImage: "url('https://www.transparenttextures.com/patterns/carbon-fibre.png')" }}
      />

      {/* Ambient glow */}
      <div className="absolute top-0 left-1/4 w-64 h-64 rounded-full blur-3xl pointer-events-none"
        style={{ background: "rgba(255,255,255,0.15)" }}
      />

      <div className="max-w-screen-2xl mx-auto px-8 relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          {/* Left - Title & Timer */}
          <div className="flex flex-col md:flex-row items-center gap-8">
            <div className="flex items-center gap-4">
              <Zap size={32} className="text-on-primary fill-current" />
              <h2 className="font-headline text-4xl md:text-5xl font-black text-on-primary italic tracking-tighter">
                SPECIAL OFFERS
              </h2>
            </div>

            {/* Countdown */}
            <div className="flex items-end gap-2">
              <span className="text-on-primary/70 text-xs font-bold uppercase tracking-widest mb-1 mr-2">Ends In:</span>
              <TimeUnit value={h} label="Hours" />
              <span className="text-3xl font-black text-on-primary/70 mb-3">:</span>
              <TimeUnit value={m} label="Mins" />
              <span className="text-3xl font-black text-on-primary/70 mb-3">:</span>
              <TimeUnit value={s} label="Secs" />
            </div>
          </div>

          {/* Right - CTA */}
          <Link
            to="/shop?filter=sale"
            id="claim-discount-btn"
            className="bg-on-primary text-primary-container px-10 py-4 font-headline font-black uppercase tracking-widest hover:bg-surface hover:text-white transition-colors flex-shrink-0"
          >
            Claim Discount
          </Link>
        </div>
      </div>
    </section>
  );
}
