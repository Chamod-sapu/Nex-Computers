import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { Link } from "react-router-dom";
import { services } from "../../data/mockData";

const serviceColors = {
  repair: "from-blue-500/10 to-indigo-500/5",
  data_recovery: "from-cyan-500/10 to-blue-500/5",
  cctv: "from-purple-500/10 to-indigo-500/5",
  pos: "from-emerald-500/10 to-cyan-500/5",
};

export default function ServiceSection() {
  const ref = useRef(null);
  const inView = useInView(ref, { threshold: 0.1, once: true });

  return (
    <section className="py-24 px-4 md:px-8 bg-surface-container-lowest">
      <div className="max-w-screen-2xl mx-auto">
        {/* Heading */}
        <div className="text-center mb-16">
          <h2 className="section-heading">Our Services</h2>
          <div className="section-underline mx-auto mt-3" />
          <p className="text-on-surface-variant mt-4 max-w-xl mx-auto text-sm">
            Professional IT services at your doorstep. Same-day diagnostics, certified technicians.
          </p>
        </div>

        {/* Flip Cards Grid */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {services.map((service, i) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flip-card h-72"
            >
              <div className="flip-card-inner h-full">
                {/* Front */}
                <div className={`flip-card-front bg-surface-container-low border border-outline-variant/10 flex flex-col items-center justify-center gap-5 p-8 bg-gradient-to-br ${serviceColors[service.type]}`}>
                  <div
                    className="w-16 h-16 flex items-center justify-center"
                    style={{ boxShadow: "0 0 30px rgba(173, 198, 255, 0.2)" }}
                  >
                    <span className="material-symbols-outlined text-primary text-4xl">
                      {service.icon}
                    </span>
                  </div>
                  <div className="text-center">
                    <h3 className="font-headline text-lg font-bold uppercase tracking-wide text-on-surface">
                      {service.name}
                    </h3>
                    <p className="text-xs text-on-surface-variant mt-2">{service.shortDesc}</p>
                  </div>
                  <div className="absolute bottom-4 text-[9px] text-on-surface-variant/40 uppercase tracking-widest">
                    Hover to learn more
                  </div>
                </div>

                {/* Back */}
                <div className="flip-card-back bg-surface-container-high border border-primary/20 flex flex-col items-center justify-center gap-6 p-8"
                  style={{ boxShadow: "inset 0 0 60px rgba(77, 142, 255, 0.05)" }}
                >
                  <h3 className="font-headline text-base font-bold uppercase tracking-wide text-primary">
                    {service.name}
                  </h3>
                  <p className="text-sm text-on-surface-variant text-center leading-relaxed">
                    {service.description}
                  </p>
                  <Link
                    to="/services"
                    className="px-6 py-2.5 font-headline text-xs uppercase tracking-widest text-on-primary monolith-gradient kinetic-glow hover:scale-105 transition-transform"
                  >
                    Request Service
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
