import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import ProductCard from "../components/product/ProductCard";
import { products, categories, brands as brandList } from "../data/mockData";
import { lkrToUsd } from "../utils/formatPrice";
import useCurrencyStore from "../store/useCurrencyStore";

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceMax, setPriceMax] = useState(2000000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      list = list.filter((p) => p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q));
    }
    if (selectedCategories.length > 0) {
      list = list.filter((p) => selectedCategories.includes(p.category));
    }
    if (selectedBrands.length > 0) {
      list = list.filter((p) => selectedBrands.includes(p.brand));
    }
    list = list.filter((p) => p.price_lkr <= priceMax);
    if (inStockOnly) list = list.filter((p) => p.stock > 0);
    
    if (sort === "price-asc") list.sort((a, b) => a.price_lkr - b.price_lkr);
    if (sort === "price-desc") list.sort((a, b) => b.price_lkr - a.price_lkr);
    if (sort === "rating") list.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    return list;
  }, [searchQuery, selectedCategories, selectedBrands, priceMax, inStockOnly, sort]);

  const toggleCategory = (name) =>
    setSelectedCategories((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );

  const toggleBrand = (name) =>
    setSelectedBrands((prev) =>
      prev.includes(name) ? prev.filter((b) => b !== name) : [...prev, name]
    );

  const FilterSidebar = () => (
    <aside className="w-full space-y-8 custom-scrollbar overflow-y-auto pr-2" style={{ maxHeight: "calc(100vh - 120px)" }}>
      {/* Search Inventory */}
      <div className="glass-panel p-6 border border-outline-variant/10">
        <h3 className="font-headline uppercase text-[10px] tracking-widest text-primary mb-4">Search Inventory</h3>
        <div className="relative">
          <input 
            type="text" 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Quantum series..." 
            className="w-full bg-surface-container-lowest border-b border-outline-variant focus:border-primary focus:ring-0 transition-all text-sm py-2 pl-2 pr-10 outline-none placeholder:text-outline/30 uppercase tracking-tighter" 
          />
          <span className="material-symbols-outlined absolute right-2 top-2 text-outline text-sm">search</span>
        </div>
      </div>

      <div className="space-y-8">
        {/* Categories */}
        <div>
          <h3 className="font-headline uppercase text-[10px] tracking-widest text-primary mb-6 flex items-center justify-between">
            Categories
            <span className="material-symbols-outlined text-xs">filter_list</span>
          </h3>
          <div className="space-y-4 pl-1">
            {categories.map((cat) => {
              const active = selectedCategories.includes(cat.name);
              return (
                <label key={cat.id} className="flex items-center gap-4 cursor-pointer group">
                  <div 
                    onClick={() => toggleCategory(cat.name)}
                    className="w-4 h-4 border border-outline-variant group-hover:border-primary transition-colors flex items-center justify-center"
                  >
                    <div className={`w-2 h-2 bg-primary transition-all duration-300 ${active ? "scale-100 opacity-100" : "scale-0 opacity-0 group-hover:scale-75 group-hover:opacity-50"}`}></div>
                  </div>
                  <span className={`text-sm uppercase tracking-tighter transition-colors ${active ? "text-primary" : "text-on-surface-variant group-hover:text-on-surface"}`}>
                    {cat.name}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Brands / Manufacturers */}
        <div>
          <h3 className="font-headline uppercase text-[10px] tracking-widest text-primary mb-6">Manufacturer</h3>
          <div className="space-y-4 pl-1">
            {brandList.map((brand) => {
              const active = selectedBrands.includes(brand);
              return (
                <label key={brand} className="flex items-center gap-4 cursor-pointer group">
                  <div 
                    onClick={() => toggleBrand(brand)}
                    className={`w-4 h-4 border transition-all duration-300 flex items-center justify-center ${active ? "border-primary bg-primary/10" : "border-outline-variant group-hover:border-primary"}`}
                  >
                    {active && <span className="material-symbols-outlined text-[10px] text-primary">done</span>}
                  </div>
                  <span className={`text-sm uppercase tracking-tighter transition-colors ${active ? "text-primary" : "text-on-surface-variant group-hover:text-on-surface"}`}>
                    {brand}
                  </span>
                </label>
              );
            })}
          </div>
        </div>

        {/* Price Range / Budget Spectrum */}
        <div>
          <h3 className="font-headline uppercase text-[10px] tracking-widest text-primary mb-6">Budget Spectrum</h3>
          <div className="px-2">
            <input 
              type="range" 
              min={0}
              max={2000000}
              step={10000}
              value={priceMax}
              onChange={(e) => setPriceMax(Number(e.target.value))}
              className="w-full h-1 bg-surface-container-high rounded-full appearance-none cursor-pointer accent-primary" 
            />
            <div className="flex justify-between mt-4">
              <span className="text-[10px] font-label text-outline uppercase tracking-widest">LKR 0</span>
              <span className="text-[10px] font-label text-primary uppercase tracking-widest">
                LKR {new Intl.NumberFormat("en-LK").format(priceMax)}
              </span>
            </div>
          </div>
        </div>

        {/* Stock Toggle */}
        <div className="pt-6 border-t border-outline-variant/10">
          <label className="flex items-center justify-between cursor-pointer group">
            <span className="text-[11px] uppercase tracking-widest text-on-surface-variant">In Stock Only</span>
            <div onClick={() => setInStockOnly(!inStockOnly)} className="relative inline-flex items-center">
              <div className={`w-10 h-5 bg-surface-container-highest border transition-colors ${inStockOnly ? "border-primary bg-primary/5" : "border-outline-variant group-hover:border-primary"}`}></div>
              <div className={`absolute left-1 w-3 h-3 bg-primary transition-transform ${inStockOnly ? "translate-x-5 shadow-[0_0_8px_rgba(173,198,255,0.5)]" : "translate-x-0"}`}></div>
            </div>
          </label>
        </div>
      </div>
    </aside>
  );

  return (
    <main className="pt-24 pb-12 px-4 md:px-8 bg-surface min-h-screen">
      <div className="max-w-screen-2xl mx-auto flex flex-col md:flex-row gap-12">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-72 flex-shrink-0 sticky top-24 self-start">
          <FilterSidebar />
        </div>

        {/* Main Area */}
        <section className="flex-grow min-w-0">
          {/* Header */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 gap-6">
            <div className="space-y-2">
              <h1 className="text-3xl md:text-4xl font-headline font-bold text-on-surface tracking-tighter">High-Performance Hardware</h1>
              <p className="text-[10px] text-outline font-label uppercase tracking-[0.3em]">
                Displaying {filtered.length} of {products.length} Neural Components
              </p>
            </div>
            
            <div className="flex items-center gap-6 w-full md:w-auto">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="lg:hidden flex items-center gap-2 border border-outline-variant/30 px-4 py-2.5 text-[10px] font-headline uppercase tracking-widest text-on-surface-variant hover:text-primary hover:border-primary transition-all backdrop-blur-sm"
              >
                <span className="material-symbols-outlined text-sm">tune</span>
                Filters
              </button>

              <div className="flex items-center gap-4 flex-grow md:flex-grow-0 justify-end">
                <span className="text-[10px] font-label text-outline/50 uppercase tracking-widest hidden sm:inline">Sequence By:</span>
                <div className="relative group">
                  <select 
                    value={sort}
                    onChange={(e) => setSort(e.target.value)}
                    className="bg-surface-container-low border-none text-[10px] text-primary focus:ring-0 cursor-pointer font-headline uppercase tracking-[0.2em] py-2.5 pl-4 pr-10 appearance-none"
                  >
                    <option value="featured">Featured Tech</option>
                    <option value="price-asc">Efficiency (Low-High)</option>
                    <option value="price-desc">Power (High-Low)</option>
                    <option value="rating">Top Performance</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-primary text-sm pointer-events-none transition-transform group-hover:translate-y-0.5">expand_more</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile sidebar drawer-like */}
          {sidebarOpen && (
            <motion.div 
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden mb-10 p-8 glass-panel border border-primary/10 overflow-hidden"
            >
              <FilterSidebar />
              <button 
                onClick={() => setSidebarOpen(false)}
                className="w-full mt-8 py-3 bg-primary/10 text-primary uppercase text-[10px] font-headline tracking-widest"
              >
                Apply Filters
              </button>
            </motion.div>
          )}

          {/* Product Grid */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-32 text-center">
              <span className="material-symbols-outlined text-outline/20 text-7xl mb-6">dynamic_feed</span>
              <p className="font-headline text-lg text-on-surface-variant uppercase tracking-widest">No matching gear found</p>
              <button
                onClick={() => { setSearchQuery(""); setSelectedCategories([]); setSelectedBrands([]); setPriceMax(2000000); setInStockOnly(false); }}
                className="mt-6 text-[10px] font-headline uppercase tracking-[0.3em] text-primary border border-primary/20 px-8 py-3 hover:bg-primary/5 transition-all"
              >
                Reset Grid
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: (i % 9) * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </div>
          )}

          {/* Pagination */}
          <div className="mt-20 flex items-center justify-center gap-6">
            <button className="w-10 h-10 flex items-center justify-center border border-outline-variant/30 hover:border-primary/50 text-outline hover:text-primary transition-all group backdrop-blur-sm">
              <span className="material-symbols-outlined text-sm group-hover:-translate-x-1 transition-transform">arrow_back_ios</span>
            </button>
            <div className="flex gap-3">
              <button className="w-10 h-10 flex items-center justify-center bg-primary text-on-primary font-headline font-bold text-xs shadow-lg shadow-primary/20">01</button>
              <button className="w-10 h-10 flex items-center justify-center border border-outline-variant/30 hover:border-primary/50 text-on-surface-variant hover:text-primary font-headline text-xs transition-all">02</button>
              <button className="w-10 h-10 flex items-center justify-center border border-outline-variant/30 hover:border-primary/50 text-on-surface-variant hover:text-primary font-headline text-xs transition-all">03</button>
              <span className="w-10 h-10 flex items-center justify-center text-outline/30">...</span>
              <button className="w-10 h-10 flex items-center justify-center border border-outline-variant/30 hover:border-primary/50 text-on-surface-variant hover:text-primary font-headline text-xs transition-all">12</button>
            </div>
            <button className="w-10 h-10 flex items-center justify-center border border-outline-variant/30 hover:border-primary/50 text-outline hover:text-primary transition-all group backdrop-blur-sm">
              <span className="material-symbols-outlined text-sm group-hover:translate-x-1 transition-transform">arrow_forward_ios</span>
            </button>
          </div>
        </section>
      </div>
    </main>
  );
}
