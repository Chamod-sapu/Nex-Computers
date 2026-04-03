import { motion } from "framer-motion";

const milestones = [
  { year: "2015", title: "Founded", description: "Nex Computers was established in Kurunegala by a team of passionate technologists." },
  { year: "2018", title: "Custom PC Division", description: "Launched our custom PC building service, serving gamers and professionals across the region." },
  { year: "2021", title: "CCTV & Network", description: "Expanded into security systems and enterprise networking solutions." },
  { year: "2024", title: "500+ Products", description: "Grown to carry over 500 products across 9 categories with 30+ global brands." },
];

const team = [
  { name: "Nex Team", role: "Technical Experts", description: "Our certified technicians bring decades of combined experience in hardware, networking, and enterprise IT." },
];

export default function About() {
  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Hero */}
      <section className="relative py-24 px-8 overflow-hidden" style={{ background: "#070d1f" }}>
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse at 30% 50%, rgba(77,142,255,0.1) 0%, transparent 60%)" }} />
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10">
          <motion.div initial={{ opacity: 0, x: -40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}>
            <p className="text-[10px] font-headline text-primary uppercase tracking-[0.4em] mb-4">About Us</p>
            <h1 className="font-headline font-bold leading-none tracking-tighter" style={{ fontSize: "clamp(2.5rem, 6vw, 5rem)" }}>
              Kurunegala's<br />
              <span className="text-primary" style={{ textShadow: "0 0 30px rgba(173,198,255,0.3)" }}>Premier IT</span><br />
              Solutions
            </h1>
            <p className="text-on-surface-variant text-base mt-6 leading-relaxed max-w-lg">
              Since 2015, Nex Computers has been the trusted technology partner for businesses and individuals across North Western Province, delivering cutting-edge hardware and certified technical expertise.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-2 gap-4"
          >
            {[
              { value: "500+", label: "Products in Stock" },
              { value: "10K+", label: "Happy Customers" },
              { value: "30+", label: "Global Brands" },
              { value: "9+", label: "Years of Service" },
            ].map((stat) => (
              <div key={stat.label} className="bg-surface-container-low border border-outline-variant/10 p-6 text-center hover:border-primary/30 transition-colors">
                <div className="font-headline font-bold text-3xl text-primary">{stat.value}</div>
                <div className="text-xs text-on-surface-variant uppercase tracking-widest mt-2">{stat.label}</div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 px-8 bg-surface-container-lowest">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="section-heading mb-3">Our Mission</h2>
            <div className="section-underline mb-8" />
            <p className="text-on-surface-variant leading-relaxed text-base mb-6">
              To democratize access to high-performance computing technology in Sri Lanka's North Western Province. We believe everyone deserves access to quality IT equipment and services, whether you're a student, gamer, professional, or business.
            </p>
            <p className="text-on-surface-variant leading-relaxed text-base">
              We partner with global brands including ASUS, MSI, Intel, AMD, Corsair, and more, ensuring genuine products with proper warranty coverage and after-sales support.
            </p>
          </div>
          <div className="space-y-4">
            {["Genuine products with manufacturer warranty", "Certified technicians with brand-specific training", "Transparent pricing with no hidden charges", "Same-day service for most repairs", "Free island-wide delivery on all orders"].map((point) => (
              <div key={point} className="flex items-start gap-4 p-4 bg-surface-container-low border border-outline-variant/10">
                <div className="w-5 h-5 flex-shrink-0 mt-0.5">
                  <div className="w-full h-full bg-primary/20 flex items-center justify-center">
                    <span className="material-symbols-outlined text-primary text-xs">check</span>
                  </div>
                </div>
                <span className="text-sm text-on-surface-variant">{point}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 px-8">
        <div className="max-w-screen-2xl mx-auto">
          <h2 className="section-heading text-center mb-3">Our Journey</h2>
          <div className="section-underline mx-auto mb-16" />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {milestones.map((m, i) => (
              <motion.div
                key={m.year}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                className="p-6 bg-surface-container-low border border-outline-variant/10 hover:border-primary/30 transition-all"
              >
                <div className="font-headline font-black text-4xl text-primary/30 mb-3">{m.year}</div>
                <h3 className="font-headline font-bold text-lg uppercase text-on-surface mb-2">{m.title}</h3>
                <p className="text-sm text-on-surface-variant leading-relaxed">{m.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
