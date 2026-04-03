import { Link } from "react-router-dom";
import { Home, Search } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen pt-24 flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        <div className="font-headline font-black text-[120px] leading-none text-primary/10 mb-4">404</div>
        <h1 className="font-headline font-bold text-3xl uppercase text-on-surface mb-4">Page Not Found</h1>
        <p className="text-on-surface-variant mb-8">The page you're looking for doesn't exist or has been moved.</p>
        <div className="flex gap-4 justify-center">
          <Link to="/" className="inline-flex items-center gap-2 btn-primary px-8 py-3"><Home size={16} />Home</Link>
          <Link to="/shop" className="inline-flex items-center gap-2 btn-ghost px-8 py-3"><Search size={16} />Shop</Link>
        </div>
      </div>
    </main>
  );
}
