'use client';

import { useState, useEffect, Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import ProductCard from '@/components/ProductCard';
import { Product } from '@/lib/products';

const CATEGORIES = ['All', 'Lift', 'Cabinet', 'Lockable', 'Damper', 'Bed Lift'];

function ProductsContent() {
  const searchParams = useSearchParams();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeCategory, setActiveCategory] = useState(searchParams.get('category') || 'All');
  const [search, setSearch] = useState('');

  useEffect(() => {
    const cat = searchParams.get('category');
    if (cat) setActiveCategory(cat);
  }, [searchParams]);

  useEffect(() => {
    const fetchProducts = async () => {
      setLoading(true);
      try {
        const params = new URLSearchParams();
        if (activeCategory !== 'All') params.set('category', activeCategory);
        if (search) params.set('search', search);
        const res = await fetch(`/api/products?${params}`);
        const data = await res.json();
        setProducts(data.products || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    const debounce = setTimeout(fetchProducts, 200);
    return () => clearTimeout(debounce);
  }, [activeCategory, search]);

  return (
    <div className="min-h-screen pt-24 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-12">
          <p className="section-label mb-3">Catalog</p>
          <h1 className="font-display font-700 text-5xl sm:text-6xl text-gradient-white mb-4">
            All Products
          </h1>
          <p className="text-steel-light text-lg max-w-xl">
            Browse our complete range of industrial gas springs. All prices available on request.
          </p>
        </div>

        {/* Search + Filters */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1 max-w-md">
            <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-steel" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <circle cx="11" cy="11" r="8" /><path d="m21 21-4.35-4.35" />
            </svg>
            <input
              type="text"
              placeholder="Search products, SKU, application..."
              value={search}
              onChange={e => setSearch(e.target.value)}
              className="input-field pl-11"
            />
          </div>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-4 py-2.5 rounded-lg font-display font-semibold text-xs tracking-wider uppercase transition-all duration-200 border ${
                  activeCategory === cat
                    ? 'bg-accent-blue/20 border-accent-blue/60 text-accent-blue'
                    : 'bg-white/3 border-white/10 text-steel-light hover:border-white/25 hover:text-chrome'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Result count */}
        <div className="flex items-center gap-3 mb-6">
          <span className="font-mono text-xs text-steel">
            {loading ? 'Loading...' : `${products.length} product${products.length !== 1 ? 's' : ''} found`}
          </span>
          {activeCategory !== 'All' && (
            <span className="badge badge-blue">{activeCategory}</span>
          )}
          {search && (
            <span className="badge badge-blue">"{search}"</span>
          )}
        </div>

        {/* Grid */}
        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {Array.from({ length: 8 }).map((_, i) => (
              <div key={i} className="glass-card p-5 h-64 animate-pulse">
                <div className="w-10 h-10 rounded-lg bg-white/5 mb-4" />
                <div className="h-4 bg-white/5 rounded mb-2 w-3/4" />
                <div className="h-3 bg-white/5 rounded mb-4 w-1/2" />
                <div className="h-1.5 bg-white/5 rounded mb-4" />
                <div className="grid grid-cols-2 gap-2">
                  <div className="h-12 bg-white/5 rounded" />
                  <div className="h-12 bg-white/5 rounded" />
                </div>
              </div>
            ))}
          </div>
        ) : products.length === 0 ? (
          <div className="text-center py-24">
            <div className="text-6xl mb-4 opacity-30">◈</div>
            <h3 className="font-display font-600 text-xl text-chrome mb-2">No products found</h3>
            <p className="text-steel-light">Try adjusting your search or filter criteria.</p>
            <button
              onClick={() => { setSearch(''); setActiveCategory('All'); }}
              className="btn-ghost mt-6"
            >
              Clear filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {products.map((product) => (
              <ProductCard key={product.sku} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen pt-24 flex items-center justify-center">
      <div className="text-steel-light font-mono text-sm">Loading products...</div>
    </div>}>
      <ProductsContent />
    </Suspense>
  );
}
