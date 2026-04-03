import { useRef, Suspense } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Sparkles, Float, MeshDistortMaterial } from "@react-three/drei";
import { motion, useScroll, useTransform } from "framer-motion";
import { Link } from "react-router-dom";
import { ChevronDown, ShoppingBag, Wrench } from "lucide-react";

// 3D Scene objects
function FloatingIcosahedron({ position, scale, speed = 1 }) {
  const mesh = useRef();
  useFrame((state) => {
    if (mesh.current) {
      mesh.current.rotation.x = Math.sin(state.clock.elapsedTime * speed * 0.3) * 0.5;
      mesh.current.rotation.y = state.clock.elapsedTime * speed * 0.2;
    }
  });
  return (
    <mesh ref={mesh} position={position} scale={scale}>
      <icosahedronGeometry args={[1, 0]} />
      <MeshDistortMaterial
        color="#1e3a6e"
        emissive="#4d8eff"
        emissiveIntensity={0.4}
        metalness={0.9}
        roughness={0.1}
        distort={0.3}
        speed={2}
        wireframe={false}
      />
    </mesh>
  );
}

function FloatingBoxGrid() {
  const group = useRef();
  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = state.clock.elapsedTime * 0.05;
    }
  });
  return (
    <group ref={group}>
      <Float speed={2} rotationIntensity={0.5} floatIntensity={1.5}>
        <FloatingIcosahedron position={[-3, 1.5, -2]} scale={0.8} speed={0.7} />
      </Float>
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={1}>
        <FloatingIcosahedron position={[3.5, -1, -3]} scale={1.2} speed={1.2} />
      </Float>
      <Float speed={2.5} rotationIntensity={0.6} floatIntensity={2}>
        <FloatingIcosahedron position={[-0.5, -2, -1]} scale={0.5} speed={0.9} />
      </Float>
      <Float speed={1.8} rotationIntensity={0.3} floatIntensity={1.2}>
        <FloatingIcosahedron position={[1.5, 2.5, -4]} scale={0.7} speed={1.5} />
      </Float>
    </group>
  );
}

function Scene3D() {
  return (
    <>
      <ambientLight intensity={0.2} color="#adc6ff" />
      <pointLight position={[5, 5, 5]} intensity={2} color="#4d8eff" />
      <pointLight position={[-5, -5, 3]} intensity={1} color="#adc6ff" />
      <pointLight position={[0, 0, 4]} intensity={0.5} color="#ffffff" />

      <Sparkles
        count={200}
        scale={12}
        size={1.5}
        speed={0.4}
        color="#adc6ff"
        opacity={0.6}
      />

      <FloatingBoxGrid />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.3}
        maxPolarAngle={Math.PI / 2}
        minPolarAngle={Math.PI / 4}
      />
    </>
  );
}

// Stats bar data
const stats = [
  { value: "500+", label: "Products", icon: "inventory_2" },
  { value: "10,000+", label: "Customers", icon: "group" },
  { value: "30+", label: "Top Brands", icon: "verified" },
  { value: "5★", label: "Service Rate", icon: "star" },
];

export default function HeroSection() {
  const sectionRef = useRef(null);
  const { scrollYProgress } = useScroll({ target: sectionRef, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.6], [1, 0]);
  const textY = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);

  const containerVariants = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 60 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* 3D Canvas Background */}
      <motion.div className="absolute inset-0 z-0" style={{ y }}>
        <Suspense fallback={
          <div className="w-full h-full bg-surface-container-lowest flex items-center justify-center">
            <div className="w-12 h-12 border-2 border-primary border-t-transparent rounded-full animate-spin" />
          </div>
        }>
          <Canvas
            camera={{ position: [0, 0, 7], fov: 60 }}
            gl={{ antialias: true, alpha: true }}
            style={{ background: "transparent" }}
          >
            <Scene3D />
          </Canvas>
        </Suspense>
      </motion.div>

      {/* Gradient overlays */}
      <div className="absolute inset-0 z-[1] bg-gradient-to-t from-surface via-surface/60 to-surface/30 pointer-events-none" />
      <div className="absolute inset-0 z-[1] bg-gradient-to-b from-surface/80 via-transparent to-transparent pointer-events-none" />
      <div
        className="absolute inset-0 z-[1] pointer-events-none"
        style={{ background: "radial-gradient(ellipse at center, rgba(77, 142, 255, 0.08) 0%, transparent 65%)" }}
      />

      {/* Hero Content */}
      <motion.div
        className="relative z-10 text-center px-4 max-w-6xl mx-auto"
        style={{ y: textY, opacity }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Eyebrow */}
        <motion.div variants={itemVariants} className="mb-6">
          <span className="inline-flex items-center gap-2 px-4 py-2 border border-primary/20 bg-primary/5 text-[10px] font-headline font-bold uppercase tracking-[0.3em] text-primary">
            <span className="w-1.5 h-1.5 bg-primary rounded-full animate-pulse" />
            Kurunegala's Premier IT Solutions
          </span>
        </motion.div>

        {/* Main Heading */}
        <motion.h1
          variants={itemVariants}
          className="font-headline font-bold tracking-tighter leading-none mb-6"
          style={{ fontSize: "clamp(3rem, 12vw, 9rem)" }}
        >
          <span className="text-on-surface">NEX</span>{" "}
          <span
            className="text-primary"
            style={{
              textShadow: "0 0 40px rgba(173, 198, 255, 0.4), 0 0 80px rgba(77, 142, 255, 0.2)",
            }}
          >
            COMPUTERS
          </span>
        </motion.h1>

        {/* Subtitle */}
        <motion.p
          variants={itemVariants}
          className="font-headline text-lg md:text-xl tracking-[0.25em] uppercase text-on-surface-variant mb-12 max-w-2xl mx-auto"
        >
          Custom PCs · Gaming Rigs · Laptops · Repair & CCTV
        </motion.p>

        {/* CTA Buttons */}
        <motion.div variants={itemVariants} className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <Link
            to="/shop"
            id="hero-shop-btn"
            className="inline-flex items-center gap-3 px-10 py-4 font-headline font-bold uppercase tracking-widest text-on-primary monolith-gradient kinetic-glow hover:scale-105 hover:shadow-kinetic-lg transition-all duration-300"
          >
            <ShoppingBag size={18} />
            Shop Now
          </Link>
          <Link
            to="/services"
            id="hero-services-btn"
            className="inline-flex items-center gap-3 px-10 py-4 font-headline font-bold uppercase tracking-widest text-primary border border-outline-variant/40 hover:border-primary/60 hover:bg-primary/5 backdrop-blur-sm transition-all duration-300"
          >
            <Wrench size={18} />
            Our Services
          </Link>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        className="absolute bottom-28 left-1/2 -translate-x-1/2 z-10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
          className="flex flex-col items-center gap-2 cursor-pointer"
          onClick={() => window.scrollTo({ top: window.innerHeight, behavior: "smooth" })}
        >
          <span className="text-[9px] font-headline uppercase tracking-[0.3em] text-on-surface-variant/60">
            Scroll
          </span>
          <div
            className="w-6 h-10 border border-primary/40 rounded-full flex justify-center pt-2"
            style={{ boxShadow: "0 0 10px rgba(173, 198, 255, 0.15)" }}
          >
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 1.8, ease: "easeInOut" }}
              className="w-1.5 h-1.5 bg-primary rounded-full"
            />
          </div>
          <ChevronDown size={14} className="text-primary/60" />
        </motion.div>
      </motion.div>

      {/* Stats Bar */}
      <div className="absolute bottom-0 left-0 right-0 z-10 glass-panel border-t border-outline-variant/10">
        <div className="max-w-screen-2xl mx-auto grid grid-cols-2 md:grid-cols-4 divide-x divide-outline-variant/10">
          {stats.map((stat) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1.2, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
              className="flex items-center gap-4 justify-center px-6 py-5"
            >
              <span
                className="material-symbols-outlined text-primary text-2xl"
                style={{ fontVariationSettings: stat.icon === "star" ? "'FILL' 1" : "'FILL' 0" }}
              >
                {stat.icon}
              </span>
              <div>
                <div className="text-xl font-bold font-headline text-on-surface">{stat.value}</div>
                <div className="text-[10px] uppercase tracking-widest text-on-surface-variant font-label">
                  {stat.label}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
