import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { ShoppingCart, Heart, User, Search, Menu, X, ChevronDown } from "lucide-react";
import useCartStore from "../../store/useCartStore";
import useAuthStore from "../../store/useAuthStore";
import useCurrencyStore from "../../store/useCurrencyStore";
import MegaMenu from "./MegaMenu";
import MobileMenu from "./MobileMenu";
import CartDrawer from "../cart/CartDrawer";
import { navCategories } from "../../data/mockData";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Shop", href: "/shop" },
  { name: "Laptops", href: "/category/laptops", hasMega: true },
  { name: "Desktop PC", href: "/category/desktop-pc", hasMega: true },
  { name: "Components", href: "/category/components", hasMega: true },
  { name: "Accessories", href: "/category/accessories" },
  { name: "Mobile", href: "/category/mobile" },
  { name: "Services", href: "/services" },
  { name: "About", href: "/about" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeMega, setActiveMega] = useState(null);
  const megaTimer = useRef(null);
  const location = useLocation();
  const itemCount = useCartStore((s) => s.items.reduce((sum, i) => sum + i.quantity, 0));
  const { user } = useAuthStore();
  const { currency, toggle } = useCurrencyStore();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
    setActiveMega(null);
  }, [location]);

  const handleMegaEnter = (name) => {
    clearTimeout(megaTimer.current);
    setActiveMega(name);
  };
  const handleMegaLeave = () => {
    megaTimer.current = setTimeout(() => setActiveMega(null), 150);
  };

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 w-full z-50 transition-all duration-500 ${
          scrolled
            ? "bg-surface-container-lowest/90 backdrop-blur-xl shadow-nav"
            : "bg-transparent"
        }`}
      >
        <div className="max-w-screen-2xl mx-auto px-4 md:px-8 py-4 flex items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex-shrink-0">
            <span className="text-xl md:text-2xl font-headline font-bold tracking-widest text-primary uppercase">
              Nex <span className="text-on-surface">Computers</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden xl:flex items-center gap-1">
            {navLinks.slice(0, 8).map((link) => {
              const isActive = location.pathname === link.href;
              const megaCat = navCategories.find((c) => c.name === link.name);
              return (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => megaCat && handleMegaEnter(link.name)}
                  onMouseLeave={handleMegaLeave}
                >
                  <Link
                    to={link.href}
                    className={`relative flex items-center gap-1 px-3 py-2 text-xs font-headline uppercase tracking-wider transition-colors duration-200 ${
                      isActive
                        ? "text-primary nav-active"
                        : "text-on-surface-variant hover:text-on-surface"
                    }`}
                  >
                    {link.name}
                    {megaCat && <ChevronDown size={12} className={`transition-transform ${activeMega === link.name ? "rotate-180" : ""}`} />}
                  </Link>
                  {megaCat && (
                    <AnimatePresence>
                      {activeMega === link.name && (
                        <MegaMenu
                          category={megaCat}
                          onMouseEnter={() => handleMegaEnter(link.name)}
                          onMouseLeave={handleMegaLeave}
                        />
                      )}
                    </AnimatePresence>
                  )}
                </div>
              );
            })}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2 md:gap-4">
            {/* Search */}
            <AnimatePresence>
              {searchOpen ? (
                <motion.div
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: 220, opacity: 1 }}
                  exit={{ width: 0, opacity: 0 }}
                  className="hidden md:flex items-center bg-surface-container-low border-b border-outline-variant overflow-hidden"
                >
                  <input
                    autoFocus
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search products..."
                    className="bg-transparent text-sm text-on-surface placeholder:text-on-surface-variant/50 px-3 py-1.5 outline-none w-full font-label"
                  />
                  <button onClick={() => { setSearchOpen(false); setSearchQuery(""); }} className="p-1 text-on-surface-variant hover:text-primary pr-2">
                    <X size={14} />
                  </button>
                </motion.div>
              ) : (
                <button
                  id="search-btn"
                  onClick={() => setSearchOpen(true)}
                  className="hidden md:flex p-2 text-on-surface-variant hover:text-primary transition-colors"
                >
                  <Search size={18} />
                </button>
              )}
            </AnimatePresence>

            {/* Currency Toggle */}
            <button
              id="currency-toggle"
              onClick={toggle}
              className="hidden md:flex items-center gap-1 px-3 py-1.5 text-xs font-headline uppercase tracking-wider text-on-surface-variant hover:text-primary border border-outline-variant/30 hover:border-primary/40 transition-all"
            >
              {currency === "LKR" ? "🇱🇰 LKR" : "🇺🇸 USD"}
            </button>

            {/* Wishlist */}
            <Link
              to="/wishlist"
              id="wishlist-btn"
              className="p-2 text-on-surface-variant hover:text-primary transition-colors hidden md:flex"
            >
              <Heart size={18} />
            </Link>

            {/* Cart */}
            <button
              id="cart-btn"
              onClick={() => setCartOpen(true)}
              className="relative flex items-center gap-2 bg-primary/10 px-4 py-2 text-primary hover:bg-primary/20 border border-primary/20 hover:border-primary/40 transition-all"
            >
              <ShoppingCart size={16} />
              <span className="hidden sm:inline font-headline text-xs uppercase tracking-wider">Cart</span>
              {itemCount > 0 && (
                <motion.span
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  className="absolute -top-1.5 -right-1.5 bg-primary text-on-primary text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {itemCount}
                </motion.span>
              )}
            </button>

            {/* Auth */}
            <Link
              to={user ? "/profile" : "#"}
              onClick={() => !user && setAuthOpen(true)}
              id="auth-btn"
              className="p-2 text-on-surface-variant hover:text-primary transition-colors hidden md:flex"
            >
              <User size={18} />
            </Link>

            {/* Hamburger */}
            <button
              id="mobile-menu-btn"
              onClick={() => setMobileOpen(true)}
              className="xl:hidden p-2 text-on-surface-variant hover:text-primary transition-colors"
            >
              <Menu size={20} />
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileOpen && (
          <MobileMenu onClose={() => setMobileOpen(false)} setAuthOpen={setAuthOpen} />
        )}
      </AnimatePresence>

      {/* Cart Drawer */}
      <AnimatePresence>
        {cartOpen && <CartDrawer onClose={() => setCartOpen(false)} />}
      </AnimatePresence>
    </>
  );
}
