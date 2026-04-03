import { useState } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import toast from "react-hot-toast";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", phone: "", subject: "", message: "" });
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    await new Promise((r) => setTimeout(r, 1000));
    toast.success("Message sent! We'll respond within 24 hours.", {
      style: { background: "#151b2d", color: "#dce1fb", border: "1px solid rgba(173,198,255,0.2)" },
    });
    setForm({ name: "", email: "", phone: "", subject: "", message: "" });
    setLoading(false);
  };

  const contactInfo = [
    { icon: <Phone size={20} />, label: "Phone", lines: ["+94 77 342 1388", "+94 71 815 5475"] },
    { icon: <Mail size={20} />, label: "Email", lines: ["info@nexlanka.com"] },
    { icon: <MapPin size={20} />, label: "Address", lines: ["2nd Floor, New Shopping Complex,", "Kurunegala, Sri Lanka"] },
    { icon: <Clock size={20} />, label: "Hours", lines: ["Mon–Sat: 9AM – 7PM", "Sunday: 10AM – 5PM"] },
  ];

  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Header */}
      <section className="py-16 px-8 bg-surface-container-lowest">
        <div className="max-w-screen-2xl mx-auto">
          <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }}>
            <h1 className="section-heading text-5xl mb-3">Contact Us</h1>
            <div className="section-underline mb-4" />
            <p className="text-on-surface-variant max-w-lg">
              Have a question, need a quote, or want to request a service? We're here to help.
            </p>
          </motion.div>
        </div>
      </section>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-16 grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Info */}
        <div className="space-y-8">
          {/* Info cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {contactInfo.map((info) => (
              <div key={info.label} className="p-6 bg-surface-container-low border border-outline-variant/10 hover:border-primary/30 transition-all group">
                <div className="text-primary mb-4 group-hover:scale-110 transition-transform w-fit">{info.icon}</div>
                <p className="text-[10px] font-headline uppercase tracking-widest text-primary mb-2">{info.label}</p>
                {info.lines.map((line) => (
                  <p key={line} className="text-sm text-on-surface-variant">{line}</p>
                ))}
              </div>
            ))}
          </div>

          {/* Map embed */}
          <div className="relative overflow-hidden border border-outline-variant/10 h-64">
            <div className="absolute inset-0 bg-surface-container-low flex items-center justify-center">
              <div className="text-center">
                <MapPin size={32} className="text-primary mx-auto mb-3" />
                <p className="font-headline font-bold text-on-surface">Nex Computers</p>
                <p className="text-sm text-on-surface-variant mt-1">New Shopping Complex, Kurunegala</p>
                <a
                  href="https://maps.google.com/?q=Kurunegala+Sri+Lanka"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-3 inline-block text-xs font-headline uppercase tracking-widest text-primary border border-primary/20 px-4 py-2 hover:bg-primary/5 transition-colors"
                >
                  Open in Google Maps
                </a>
              </div>
            </div>
          </div>

          {/* WhatsApp quick contact */}
          <a
            href="https://wa.me/94773421388?text=Hi%20Nex%20Computers%2C%20I%20need%20some%20help"
            target="_blank"
            rel="noreferrer"
            className="flex items-center gap-4 p-5 bg-[#25D366]/10 border border-[#25D366]/20 hover:bg-[#25D366]/20 transition-all group"
          >
            <div className="w-12 h-12 bg-[#25D366] flex items-center justify-center flex-shrink-0">
              <svg className="w-6 h-6 text-white fill-current" viewBox="0 0 24 24">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.417-.003 6.557-5.338 11.892-11.893 11.892-1.997-.001-3.951-.5-5.688-1.448l-6.305 1.652zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981z"/>
              </svg>
            </div>
            <div>
              <p className="font-headline font-bold text-sm text-on-surface uppercase tracking-wide">Chat on WhatsApp</p>
              <p className="text-xs text-on-surface-variant mt-0.5">+94 77 342 1388 — Instant Response</p>
            </div>
          </a>
        </div>

        {/* Contact Form */}
        <div>
          <h2 className="font-headline font-bold text-2xl uppercase tracking-tight mb-6">Send a Message</h2>
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              {[{ key: "name", label: "Full Name", type: "text" }, { key: "phone", label: "Phone", type: "tel" }].map(({ key, label, type }) => (
                <div key={key}>
                  <label className="block text-[10px] font-headline uppercase tracking-widest text-on-surface-variant mb-2">{label}</label>
                  <input id={`contact-${key}`} type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="cmd-input" required />
                </div>
              ))}
            </div>
            <div>
              <label className="block text-[10px] font-headline uppercase tracking-widest text-on-surface-variant mb-2">Email</label>
              <input id="contact-email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} className="cmd-input" required />
            </div>
            <div>
              <label className="block text-[10px] font-headline uppercase tracking-widest text-on-surface-variant mb-2">Subject</label>
              <input id="contact-subject" type="text" value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} className="cmd-input" required />
            </div>
            <div>
              <label className="block text-[10px] font-headline uppercase tracking-widest text-on-surface-variant mb-2">Message</label>
              <textarea id="contact-message" rows={5} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} className="cmd-input resize-none" required />
            </div>
            <button type="submit" id="contact-submit-btn" disabled={loading} className="w-full py-4 monolith-gradient kinetic-glow text-on-primary font-headline font-bold uppercase tracking-widest disabled:opacity-60">
              {loading ? "Sending..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </main>
  );
}
