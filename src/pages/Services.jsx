import { useState } from "react";
import { motion } from "framer-motion";
import { services } from "../data/mockData";
import toast from "react-hot-toast";

export default function Services() {
  const [form, setForm] = useState({ name: "", phone: "", email: "", service_type: "repair", description: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      await new Promise((r) => setTimeout(r, 800));
      toast.success("Service request submitted! We'll contact you shortly.", {
        style: { background: "#151b2d", color: "#dce1fb", border: "1px solid rgba(173,198,255,0.2)" },
      });
      setForm({ name: "", phone: "", email: "", service_type: "repair", description: "" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="relative py-20 px-8 overflow-hidden bg-surface-container-lowest">
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 60% 50%, rgba(77,142,255,0.08) 0%, transparent 60%)" }} />
        <div className="max-w-screen-2xl mx-auto relative z-10">
          <motion.div initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="section-heading text-5xl mb-4">Our Services</h1>
            <div className="section-underline mb-6" />
            <p className="text-on-surface-variant max-w-xl text-base leading-relaxed">
              Professional IT services by certified technicians. Same-day diagnostics, transparent pricing, quality guaranteed.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Service Cards */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="p-8 bg-surface-container-low border border-outline-variant/10 hover:border-primary/30 transition-all duration-500 group"
            >
              <div className="w-14 h-14 flex items-center justify-center mb-6 border border-primary/20 bg-primary/5 group-hover:border-primary/40 transition-all">
                <span className="material-symbols-outlined text-primary text-3xl">{service.icon}</span>
              </div>
              <h3 className="font-headline font-bold text-lg uppercase tracking-wide mb-3 text-on-surface group-hover:text-primary transition-colors">{service.name}</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">{service.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Request Form */}
      <section className="py-16 px-4 md:px-8">
        <div className="max-w-2xl mx-auto">
          <div className="text-center mb-10">
            <h2 className="section-heading text-3xl mb-2">Request a Service</h2>
            <div className="section-underline mx-auto" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 bg-surface-container-low border border-outline-variant/10 p-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[
                { key: "name", label: "Full Name", type: "text" },
                { key: "phone", label: "Phone Number", type: "tel" },
              ].map(({ key, label, type }) => (
                <div key={key}>
                  <label className="block text-[10px] font-headline uppercase tracking-widest text-on-surface-variant mb-2">{label}</label>
                  <input id={`service-${key}`} type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="cmd-input" required />
                </div>
              ))}
            </div>
            <div>
              <label className="block text-[10px] font-headline uppercase tracking-widest text-on-surface-variant mb-2">Email</label>
              <input id="service-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="cmd-input" required />
            </div>
            <div>
              <label className="block text-[10px] font-headline uppercase tracking-widest text-on-surface-variant mb-2">Service Type</label>
              <select id="service-type" value={form.service_type} onChange={(e) => setForm({ ...form, service_type: e.target.value })} className="cmd-input cursor-pointer">
                {services.map((s) => <option key={s.type} value={s.type}>{s.name}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-[10px] font-headline uppercase tracking-widest text-on-surface-variant mb-2">Description</label>
              <textarea id="service-description" rows={4} value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} placeholder="Describe the issue..." className="cmd-input resize-none" required />
            </div>
            <button type="submit" disabled={loading} id="service-submit-btn" className="w-full h-13 py-4 monolith-gradient kinetic-glow text-on-primary font-headline font-bold uppercase tracking-widest disabled:opacity-60">
              {loading ? "Submitting..." : "Submit Request"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
