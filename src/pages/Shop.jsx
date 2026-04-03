import { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { useSearchParams } from "react-router-dom";
import { SlidersHorizontal, X } from "lucide-react";
import ProductCard from "../components/product/ProductCard";
import Spinner from "../components/ui/Spinner";
import { products, categories, brands as brandList } from "../data/mockData";

const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export default function Shop() {
  const [searchParams] = useSearchParams();
  const [selectedCategories, setSelectedCategories] = useState([]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceMax, setPriceMax] = useState(2000000);
  const [inStockOnly, setInStockOnly] = useState(false);
  const [sort, setSort] = useState("featured");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const filtered = useMemo(() => {
    let list = [...products];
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
  }, [selectedCategories, selectedBrands, priceMax, inStockOnly, sort]);

  const toggleCategory = (name) =>
    setSelectedCategories((prev) =>
      prev.includes(name) ? prev.filter((c) => c !== name) : [...prev, name]
    );

  const toggleBrand = (name) =>
    setSelectedBrands((prev) =>
      prev.includes(name) ? prev.filter((b) => b !== name) : [...prev, name]
    );

  const FilterSidebar = () => (
    <aside className="space-y-8">
      {/* Categories */}
      <div>
        <h3 className="text-[10px] font-headline font-bold text-primary uppercase tracking-widest mb-4 flex items-center justify-between">
          Categories
          {selectedCategories.length > 0 && (
            <button onClick={() => setSelectedCategories([])} className="text-outline hover:text-primary">
              <X size={12} />
            </button>
          )}
        </h3>
        <div className="space-y-2.5">
          {categories.map((cat) => {
            const active = selectedCategories.includes(cat.name);
            return (
              <label key={cat.id} className="flex items-center gap-3 cursor-pointer group">
                <div
                  className={`w-4 h-4 border flex items-center justify-center transition-colors ${active ? "border-primary bg-primary/20" : "border-outline-variant group-hover:border-primary"}`}
                  onClick={() => toggleCategory(cat.name)}
                >
                  {active && <div className="w-2 h-2 bg-primary" />}
                </div>
                <span
                  className={`text-sm ${active ? "text-primary" : "text-on-surface-variant group-hover:text-on-surface"} transition-colors`}
                  onClick={() => toggleCategory(cat.name)}
                >
                  {cat.name}
                </span>
              </label>
            );
          })}
        </div>
      </div>

      {/* Price Range */}
      <div>
        <h3 className="text-[10px] font-headline font-bold text-primary uppercase tracking-widest mb-4">
          Budget Spectrum
        </h3>
        <input
          type="range"
          min={0}
          max={2000000}
          step={10000}
          value={priceMax}
          onChange={(e) => setPriceMax(Number(e.target.value))}
          className="w-full h-1 bg-surface-container-high appearance-none cursor-pointer accent-primary"
        />
        <div className="flex justify-between mt-2">
          <span className="text-[10px] text-outline uppercase tracking-wider">LKR 0</span>
          <span className="text-[10px] text-primary uppercase tracking-wider">
            LKR {new Intl.NumberFormat("en-LK").format(priceMax)}
          </span>
        </div>
      </div>

      {/* In Stock Toggle */}
      <div className="pt-4 border-t border-outline-variant/10">
        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-sm text-on-surface-variant">In Stock Only</span>
          <div className="relative inline-flex items-center">
            <div
              className={`w-11 h-6 border transition-colors ${inStockOnly ? "border-primary bg-primary/10" : "border-outline-variant"}`}
              onClick={() => setInStockOnly(!inStockOnly)}
            />
            <div
              className={`absolute w-3 h-3 bg-primary transition-transform ${inStockOnly ? "translate-x-6" : "translate-x-1"}`}
              onClick={() => setInStockOnly(!inStockOnly)}
            />
          </div>
        </label>
      </div>
    </aside>
  );

  return (
    <main className="min-h-screen pt-24 pb-16">
      {/* Page Header */}
      <div className="bg-surface-container-lowest border-b border-outline-variant/10 px-4 md:px-8 py-8">
        <div className="max-w-screen-2xl mx-auto">
          <h1 className="font-headline text-3xl font-bold uppercase tracking-tight text-on-surface">
            Shop All Products
          </h1>
          <p className="text-xs text-on-surface-variant uppercase tracking-widest mt-1">
            Displaying {filtered.length} of {products.length} products
          </p>
        </div>
      </div>

      <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-8 flex gap-8">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block w-64 flex-shrink-0">
          <div className="sticky top-24 bg-surface-container-lowest/60 backdrop-blur-sm border border-outline-variant/10 p-6">
            <FilterSidebar />
          </div>
        </div>

        {/* Main content */}
        <div className="flex-grow min-w-0">
          {/* Toolbar */}
          <div className="flex items-center justify-between mb-8 gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="lg:hidden flex items-center gap-2 border border-outline-variant/30 px-3 py-2 text-xs font-headline uppercase tracking-wider text-on-surface-variant hover:text-primary hover:border-primary transition-all"
            >
              <SlidersHorizontal size={14} />
              Filters
            </button>

            <select
              id="sort-select"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
              className="ml-auto bg-surface-container-low border-none text-sm text-primary focus:ring-0 font-headline uppercase tracking-tight py-2 pr-8 cursor-pointer"
            >
              {SORT_OPTIONS.map((o) => (
                <option key={o.value} value={o.value}>{o.label}</option>
              ))}
            </select>
          </div>

          {/* Mobile sidebar */}
          {sidebarOpen && (
            <div className="lg:hidden mb-8 p-6 border border-outline-variant/10 bg-surface-container-lowest">
              <FilterSidebar />
            </div>
          )}

          {/* Product Grid */}
          {filtered.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center">
              <span className="material-symbols-outlined text-outline/40 text-6xl mb-4">search_off</span>
              <p className="font-headline text-lg text-on-surface-variant">No products found</p>
              <button
                onClick={() => { setSelectedCategories([]); setSelectedBrands([]); setPriceMax(2000000); setInStockOnly(false); }}
                className="mt-4 text-xs font-headline uppercase tracking-widest text-primary border border-primary/20 px-6 py-2 hover:bg-primary/5 transition-colors"
              >
                Clear Filters
              </button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6"
            >
              {filtered.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <ProductCard product={product} />
                </motion.div>
              ))}
            </motion.div>
          )}
        </div>
      </div>
    </main>
  );
}
