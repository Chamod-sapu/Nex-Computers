import { Link } from "react-router-dom";

export default function HeroSection() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0 bg-surface">
        <img
          className="w-full h-full object-cover opacity-40 mix-blend-screen"
          alt="Futuristic dark 3D environment"
          src="https://lh3.googleusercontent.com/aida-public/AB6AXuBBrsnLgSozB8qyNfJ3xe2k72WqS0h8TAYRbnL-TGApugH5zJ_m5rWpG-3LLiyUKPTszXF4e3TWEdKxsgTpfDjb7BePxsGzFwVVKetrE35WwD0nFYQASXpJjAMwV7r2Hffk4g9_sPQ3-GkLaSvFXbEox4Zm4dd0gN01_3NbhfBdr8SHXX2pdDPG5_xxqfbAByPZkNvbeksFLAusPTSMEEHfFUUj9Cv9JGkNStf6h8mNOS24dKVEb5FnP6b3wG_J8h-pIBV8MB-CSoI1"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-surface-container-lowest/80"></div>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-primary/10 via-transparent to-transparent"></div>
      </div>
      
      <div className="relative z-10 text-center px-4 max-w-5xl">
        <h1 className="font-headline text-6xl md:text-9xl font-bold tracking-tighter leading-none mb-4">
          NEX <span className="text-primary text-glow animate-pulse">COMPUTERS</span>
        </h1>
        <p className="font-headline text-xl md:text-2xl tracking-[0.3em] uppercase text-on-surface-variant mb-12">
          Kurunegala's Premier IT Solutions
        </p>
        <div className="flex flex-col md:flex-row gap-6 justify-center items-center">
          <Link
            to="/shop"
            className="monolith-gradient px-12 py-4 text-on-primary font-headline font-bold uppercase tracking-widest kinetic-glow hover:scale-105 transition-transform duration-300"
          >
            Shop Now
          </Link>
          <Link
            to="/services"
            className="px-12 py-4 border border-outline-variant/50 hover:border-primary text-primary font-headline font-bold uppercase tracking-widest backdrop-blur-sm transition-all"
          >
            Our Services
          </Link>
        </div>
      </div>

      {/* Bottom Stats Bar */}
      <div className="absolute bottom-0 w-full glass-panel border-t border-outline-variant/10 py-6">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8 px-8">
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <span className="material-symbols-outlined text-primary text-3xl">inventory_2</span>
            <div>
              <div className="text-2xl font-bold font-headline">500+</div>
              <div className="text-xs uppercase tracking-tighter text-on-surface-variant">Products</div>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <span className="material-symbols-outlined text-primary text-3xl">group</span>
            <div>
              <div className="text-2xl font-bold font-headline">10,000+</div>
              <div className="text-xs uppercase tracking-tighter text-on-surface-variant">Customers</div>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <span className="material-symbols-outlined text-primary text-3xl">verified</span>
            <div>
              <div className="text-2xl font-bold font-headline">30+</div>
              <div className="text-xs uppercase tracking-tighter text-on-surface-variant">Top Brands</div>
            </div>
          </div>
          <div className="flex items-center gap-4 justify-center md:justify-start">
            <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>star</span>
            <div>
              <div className="text-2xl font-bold font-headline">5★</div>
              <div className="text-xs uppercase tracking-tighter text-on-surface-variant">Service Rate</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
