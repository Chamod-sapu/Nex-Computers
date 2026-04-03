import { useRef, useState, useEffect } from "react";
import { motion, useInView } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import { Link } from "react-router-dom";
import { ChevronLeft, ChevronRight } from "lucide-react";
import ProductCard from "../product/ProductCard";
import { products } from "../../data/mockData";

export default function FeaturedProducts() {
  const ref = useRef(null);
  const prevRef = useRef(null);
  const nextRef = useRef(null);
  const inView = useInView(ref, { threshold: 0.1, once: true });
  const featured = products.filter((p) => p.is_featured);

  return (
    <section className="py-24 px-4 md:px-8" id="featured">
      <div className="max-w-screen-2xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-12">
          <div>
            <h2 className="section-heading">Featured Gear</h2>
            <div className="section-underline" />
          </div>
          <div className="flex items-center gap-3">
            <button
              ref={prevRef}
              id="featured-prev"
              className="w-10 h-10 border border-outline-variant/30 hover:border-primary flex items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              ref={nextRef}
              id="featured-next"
              className="w-10 h-10 border border-outline-variant/30 hover:border-primary flex items-center justify-center text-on-surface-variant hover:text-primary transition-all duration-300"
            >
              <ChevronRight size={18} />
            </button>
          </div>
        </div>

        {/* Swiper Carousel */}
        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <Swiper
            modules={[Navigation, Autoplay]}
            navigation={{ prevEl: prevRef.current, nextEl: nextRef.current }}
            onBeforeInit={(swiper) => {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }}
            autoplay={{ delay: 4000, disableOnInteraction: false }}
            spaceBetween={24}
            breakpoints={{
              320: { slidesPerView: 1.2 },
              640: { slidesPerView: 2.2 },
              1024: { slidesPerView: 3.2 },
              1280: { slidesPerView: 4 },
            }}
            className="!overflow-visible"
          >
            {featured.map((product) => (
              <SwiperSlide key={product.id}>
                <ProductCard product={product} />
              </SwiperSlide>
            ))}
          </Swiper>
        </motion.div>

        {/* View All */}
        <div className="mt-10 text-center">
          <Link
            to="/shop"
            className="inline-flex items-center gap-2 text-xs font-headline uppercase tracking-widest text-primary border border-primary/20 px-8 py-3 hover:bg-primary/5 hover:border-primary/40 transition-all duration-300"
          >
            View All Products
          </Link>
        </div>
      </div>
    </section>
  );
}
