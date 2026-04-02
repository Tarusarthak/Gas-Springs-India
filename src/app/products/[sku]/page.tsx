import { notFound } from 'next/navigation';
import Link from 'next/link';
import { PRODUCTS, CATEGORY_ICONS } from '@/lib/products';
import { getWhatsAppUrl, getProductQuoteMessage } from '@/lib/whatsapp';
import ProductCard from '@/components/ProductCard';

interface Props {
  params: { sku: string };
}

export async function generateStaticParams() {
  return PRODUCTS.map((p) => ({ sku: p.sku }));
}

export async function generateMetadata({ params }: Props) {
  const product = PRODUCTS.find((p) => p.sku === params.sku);
  if (!product) return { title: 'Product Not Found' };
  return {
    title: `${product.name} | Gas Springs India`,
    description: `${product.name} — ${product.force}N force, ${product.stroke}mm stroke. ${product.mounting_type} mount. For ${product.application.join(', ')}.`,
  };
}

const CATEGORY_ACCENT: Record<string, { text: string; border: string; bg: string; glow: string }> = {
  Lift:      { text: 'text-blue-400',   border: 'border-blue-500/40',   bg: 'bg-blue-500/10',   glow: 'shadow-blue-500/20' },
  Cabinet:   { text: 'text-cyan-400',   border: 'border-cyan-500/40',   bg: 'bg-cyan-500/10',   glow: 'shadow-cyan-500/20' },
  Lockable:  { text: 'text-indigo-400', border: 'border-indigo-500/40', bg: 'bg-indigo-500/10', glow: 'shadow-indigo-500/20' },
  Damper:    { text: 'text-sky-400',    border: 'border-sky-500/40',    bg: 'bg-sky-500/10',    glow: 'shadow-sky-500/20' },
  'Bed Lift':{ text: 'text-violet-400', border: 'border-violet-500/40', bg: 'bg-violet-500/10', glow: 'shadow-violet-500/20' },
};

export default function ProductDetailPage({ params }: Props) {
  const product = PRODUCTS.find((p) => p.sku === params.sku);
  if (!product) notFound();

  const accent = CATEGORY_ACCENT[product.category] || CATEGORY_ACCENT['Lift'];
  const whatsappUrl = getWhatsAppUrl(getProductQuoteMessage(product.name, product.sku));
  const related = PRODUCTS.filter((p) => p.category === product.category && p.sku !== product.sku).slice(0, 3);
  const forcePercent = Math.min((product.force / 600) * 100, 100);

  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-10 font-mono text-xs text-steel">
          <Link href="/" className="hover:text-chrome transition-colors">Home</Link>
          <span>/</span>
          <Link href="/products" className="hover:text-chrome transition-colors">Products</Link>
          <span>/</span>
          <Link href={`/products?category=${product.category}`} className="hover:text-chrome transition-colors">{product.category}</Link>
          <span>/</span>
          <span className="text-chrome">{product.sku}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20">
          {/* Left — Visual */}
          <div>
            <div className={`glass-card p-10 flex items-center justify-center relative overflow-hidden min-h-[400px] border ${accent.border}`}>
              {/* BG glow */}
              <div className={`absolute inset-0 ${accent.bg} pointer-events-none`} />
              <div className="absolute inset-0 dot-grid opacity-30 pointer-events-none" />

              {/* Spring SVG Illustration */}
              <div className="relative z-10 flex flex-col items-center gap-4">
                <div className={`text-7xl font-display font-700 ${accent.text} opacity-20 absolute top-6 right-6`}>
                  {CATEGORY_ICONS[product.category]}
                </div>
                <svg viewBox="0 0 120 300" className={`w-28 h-72 ${accent.text}`} fill="none" stroke="currentColor" strokeWidth="2">
                  {/* Body */}
                  <rect x="45" y="20" width="30" height="260" rx="8" strokeOpacity="0.3" />
                  {/* Top mount */}
                  <rect x="50" y="8" width="20" height="18" rx="4" strokeWidth="2.5" />
                  <circle cx="60" cy="17" r="4" fill="currentColor" opacity="0.8" />
                  {/* Bottom mount */}
                  <rect x="50" y="274" width="20" height="18" rx="4" strokeWidth="2.5" />
                  <circle cx="60" cy="283" r="4" fill="currentColor" opacity="0.8" />
                  {/* Rod */}
                  <rect x="55" y="26" width="10" height="150" rx="3" opacity="0.6" strokeWidth="1.5" />
                  {/* Body cylinder */}
                  <rect x="48" y="176" width="24" height="100" rx="5" strokeWidth="2.5" />
                  {/* Coils */}
                  {[60, 90, 120, 150].map((y, i) => (
                    <ellipse key={i} cx="60" cy={y} rx="12" ry="4" strokeWidth="1.5" opacity="0.5" />
                  ))}
                  {/* Dimension lines */}
                  <line x1="15" y1="26" x2="15" y2="274" strokeWidth="1" strokeOpacity="0.3" />
                  <line x1="10" y1="26" x2="20" y2="26" strokeWidth="1" strokeOpacity="0.3" />
                  <line x1="10" y1="274" x2="20" y2="274" strokeWidth="1" strokeOpacity="0.3" />
                </svg>
                {/* Force badge */}
                <div className={`px-4 py-2 rounded-full ${accent.bg} ${accent.border} border`}>
                  <span className={`font-mono font-bold text-lg ${accent.text}`}>{product.force} N</span>
                  <span className={`font-mono text-xs ${accent.text} opacity-60 ml-1`}>force</span>
                </div>
              </div>
            </div>

            {/* Secondary specs grid */}
            <div className="grid grid-cols-3 gap-3 mt-4">
              {[
                { label: 'Category', value: product.category },
                { label: 'Material', value: product.material },
                { label: 'Mount', value: product.mounting_type },
              ].map(item => (
                <div key={item.label} className="glass-card p-4 text-center">
                  <p className="text-[10px] font-mono text-steel uppercase tracking-widest mb-1">{item.label}</p>
                  <p className="font-display font-600 text-chrome text-sm">{item.value}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right — Info */}
          <div>
            {/* Category + SKU */}
            <div className="flex items-center gap-3 mb-4">
              <span className={`badge border ${accent.text} ${accent.border} ${accent.bg}`}>
                {CATEGORY_ICONS[product.category]} {product.category}
              </span>
              <span className="font-mono text-xs text-steel">{product.sku}</span>
            </div>

            {/* Name */}
            <h1 className="font-display font-700 text-4xl sm:text-5xl text-gradient-white leading-tight mb-6">
              {product.name}
            </h1>

            {/* Force bar */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-2">
                <span className={`text-sm font-mono ${accent.text}`}>Spring Force</span>
                <span className="font-mono font-bold text-chrome">{product.force} N</span>
              </div>
              <div className="h-2 bg-white/5 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-1000 ${accent.bg}`}
                  style={{
                    width: `${forcePercent}%`,
                    background: `linear-gradient(90deg, currentColor, currentColor)`,
                    boxShadow: `0 0 12px currentColor`,
                  }}
                >
                  <div className={`h-full w-full ${accent.text} opacity-80`}
                    style={{ background: 'linear-gradient(90deg, #0a84ff, #38bdf8)', boxShadow: '0 0 12px rgba(10,132,255,0.6)' }} />
                </div>
              </div>
              <div className="flex justify-between mt-1">
                <span className="font-mono text-[10px] text-steel">0 N</span>
                <span className="font-mono text-[10px] text-steel">600 N max</span>
              </div>
            </div>

            {/* Key specs */}
            <div className="glass-card p-6 mb-6">
              <p className="section-label mb-4">Specifications</p>
              <div className="space-y-0">
                {[
                  { label: 'Spring Force', value: `${product.force} N` },
                  { label: 'Stroke Length', value: `${product.stroke} mm` },
                  { label: 'Mounting Type', value: product.mounting_type },
                  { label: 'Body Material', value: product.material },
                  { label: 'Category', value: product.category },
                  { label: 'SKU', value: product.sku },
                ].map(spec => (
                  <div key={spec.label} className="spec-row">
                    <span className="spec-label">{spec.label}</span>
                    <span className="spec-value">{spec.value}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Applications */}
            <div className="mb-8">
              <p className="section-label mb-3">Applications</p>
              <div className="flex flex-wrap gap-2">
                {product.application.map(app => (
                  <span key={app} className={`badge border ${accent.text} ${accent.border} ${accent.bg}`}>
                    {app}
                  </span>
                ))}
              </div>
            </div>

            {/* Price + CTA */}
            <div className="glass-card p-6 border border-accent-blue/20">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs font-mono text-steel uppercase tracking-widest mb-1">Price</p>
                  <p className="font-display font-700 text-2xl text-accent-blue">On Request</p>
                  <p className="text-xs text-steel-light mt-1">B2B pricing available via inquiry</p>
                </div>
                <div className="text-right">
                  <span className="badge badge-green">Available</span>
                </div>
              </div>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp w-full justify-center text-sm py-4"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
                Get Quote on WhatsApp
              </a>
              <p className="text-center text-xs text-steel mt-3">
                Instant response · Bulk pricing available
              </p>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div>
            <div className="glow-line mb-12" />
            <p className="section-label mb-3">More in {product.category}</p>
            <h2 className="font-display font-700 text-3xl text-gradient-white mb-8">Related Products</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {related.map(p => (
                <ProductCard key={p.sku} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
