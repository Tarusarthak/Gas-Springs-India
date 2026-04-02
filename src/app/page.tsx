import Link from 'next/link';
import ProductCard from '@/components/ProductCard';
import { PRODUCTS } from '@/lib/products';

export default function HomePage() {
  const featured = PRODUCTS.slice(0, 6);
  const categories = Array.from(new Set(PRODUCTS.map(p => p.category)));
  
  return (
    <div className="overflow-hidden">
      {/* HERO */}
      <section className="relative min-h-screen flex items-center justify-center pt-24 pb-20">

        {/* Animated rings */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="w-[600px] h-[600px] rounded-full border border-accent-blue/5 animate-ping" style={{ animationDuration: '4s' }} />
          <div className="absolute w-[400px] h-[400px] rounded-full border border-accent-blue/10 animate-ping" style={{ animationDuration: '3s', animationDelay: '1s' }} />
          <div className="absolute w-[200px] h-[200px] rounded-full border border-accent-blue/20" />
        </div>

        {/* Center SVG */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none opacity-10">
          <svg viewBox="0 0 200 400" className="w-48 h-96 text-accent-blue" fill="none" stroke="currentColor" strokeWidth="1.5">
            <rect x="70" y="10" width="60" height="380" rx="10" strokeDasharray="4 4" />
            <circle cx="100" cy="60" r="8" fill="currentColor" opacity="0.6" />
            <circle cx="100" cy="340" r="8" fill="currentColor" opacity="0.6" />
            <line x1="100" y1="68" x2="100" y2="332" strokeWidth="3" />
            {[80, 120, 160, 200, 240, 280].map((y, i) => (
              <ellipse key={i} cx="100" cy={y} rx="25" ry="8" strokeWidth="2" />
            ))}
          </svg>
        </div>

        <div className="relative max-w-6xl mx-auto px-4 text-center">

          {/* Tagline */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-accent-blue/25 bg-accent-blue/10 mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-accent-blue" />
            <span className="text-xs text-accent-blue uppercase">
              Precision Industrial Gas Springs
            </span>
          </div>

          {/* Heading */}
          <h1 className="text-5xl sm:text-7xl font-bold mb-6">
            Engineering <br /> Lift. Control. <br /> Precision.
          </h1>

          <p className="text-gray-400 mb-10 max-w-xl mx-auto">
            Industrial-grade gas springs for furniture, automotive and more.
          </p>

          {/* Buttons */}
          <div className="flex gap-4 justify-center">
            <Link href="/products" className="px-6 py-3 bg-blue-600 rounded-lg">
              View Products
            </Link>
            <Link href="/calculator" className="px-6 py-3 border border-white/20 rounded-lg">
              Calculator
            </Link>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-4xl text-center mb-10">Categories</h2>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
            {categories.map((cat) => {
              const count = PRODUCTS.filter(p => p.category === cat).length;

              return (
                <Link
                  key={cat}
                  href={`/products?category=${cat}`}
                  className="p-5 text-center border border-white/10 rounded-xl hover:bg-white/10 transition"
                >
                  <p className="font-semibold">{cat}</p>
                  <p className="text-xs text-gray-400">{count} items</p>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4">

          <h2 className="text-4xl mb-10">Featured Products</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {featured.map((product) => (
              <ProductCard key={product.sku} product={product} />
            ))}
          </div>

        </div>
      </section>

    </div>
  );
}