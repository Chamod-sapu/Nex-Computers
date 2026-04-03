import { useRef, useState } from "react";
import { motion, useInView } from "framer-motion";
import { Zap } from "lucide-react";
import toast from "react-hot-toast";

export default function NewsletterSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.2, once: true });
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!email) return;
    setLoading(true);
    try {
      // TODO: Replace with Supabase insert when credentials added
      // const { error } = await supabase.from("newsletter").insert({ email });
      await new Promise((r) => setTimeout(r, 800)); // simulate
      toast.success("Welcome to the Nexus! 🎉", {
        style: { background: "#151b2d", color: "#dce1fb", border: "1px solid rgba(173,198,255,0.2)" },
        iconTheme: { primary: "#adc6ff", secondary: "#002e6a" },
      });
      setEmail("");
    } catch (err) {
      toast.error("Something went wrong. Try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="py-24 px-4 md:px-8 relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] pointer-events-none"
        style={{ background: "rgba(77, 142, 255, 0.06)", transform: "translate(30%, -30%)" }}
      />
      <div className="absolute bottom-0 left-0 w-96 h-96 rounded-full blur-[120px] pointer-events-none"
        style={{ background: "rgba(77, 142, 255, 0.04)", transform: "translate(-30%, 30%)" }}
      />

      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 60 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-3xl mx-auto text-center relative z-10"
      >
        {/* Icon */}
        <div className="flex items-center justify-center mb-6">
          <div
            className="w-14 h-14 flex items-center justify-center border border-primary/20 bg-primary/5"
            style={{ boxShadow: "0 0 30px rgba(173, 198, 255, 0.15)" }}
          >
            <Zap className="text-primary" size={24} />
          </div>
        </div>

        <h2 className="section-heading mb-4">Join the Nexus</h2>
        <p className="text-on-surface-variant mb-10 max-w-lg mx-auto leading-relaxed">
          Get exclusive access to component drops, limited edition hardware alerts, and special offers for Kurunegala.
        </p>

        {/* Form */}
        <form
          onSubmit={handleSubmit}
          className="flex flex-col sm:flex-row gap-3 max-w-xl mx-auto"
        >
          <input
            id="newsletter-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="ENTER YOUR EMAIL"
            required
            className="cmd-input flex-grow text-sm font-headline tracking-widest uppercase"
          />
          <button
            type="submit"
            id="newsletter-submit"
            disabled={loading}
            className="px-8 py-4 font-headline font-bold text-xs uppercase tracking-widest text-on-primary monolith-gradient kinetic-glow hover:scale-105 transition-all disabled:opacity-60 disabled:cursor-not-allowed flex-shrink-0"
          >
            {loading ? "Subscribing..." : "Subscribe"}
          </button>
        </form>

        <p className="text-[10px] text-on-surface-variant/40 mt-4 uppercase tracking-widest">
          No spam. Unsubscribe anytime.
        </p>
      </motion.div>
    </section>
  );
}
