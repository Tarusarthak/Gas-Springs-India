import Link from 'next/link';
import { Product, CATEGORY_ICONS } from '@/lib/products';

interface ProductCardProps {
  product: Product;
  highlight?: boolean;
  matchLabel?: string;
}

const CATEGORY_ACCENT: Record<string, string> = {
  Lift: 'text-blue-400 border-blue-500/30 bg-blue-500/10',
  Cabinet: 'text-cyan-400 border-cyan-500/30 bg-cyan-500/10',
  Lockable: 'text-indigo-400 border-indigo-500/30 bg-indigo-500/10',
  Damper: 'text-sky-400 border-sky-500/30 bg-sky-500/10',
  'Bed Lift': 'text-violet-400 border-violet-500/30 bg-violet-500/10',
};

const FORCE_BAR_COLOR: Record<string, string> = {
  Lift: 'from-blue-600 to-blue-400',
  Cabinet: 'from-cyan-600 to-cyan-400',
  Lockable: 'from-indigo-600 to-indigo-400',
  Damper: 'from-sky-600 to-sky-400',
  'Bed Lift': 'from-violet-600 to-violet-400',
};

export default function ProductCard({ product, highlight, matchLabel }: ProductCardProps) {
  const accentClass = CATEGORY_ACCENT[product.category] || CATEGORY_ACCENT['Lift'];
  const forceBarClass = FORCE_BAR_COLOR[product.category] || FORCE_BAR_COLOR['Lift'];
  const forcePercent = Math.min((product.force / 600) * 100, 100);

  return (
    <Link href={`/products/${product.sku}`}>
      <div className={`glass-card-hover p-5 h-full flex flex-col cursor-pointer group relative overflow-hidden ${
        highlight ? 'border-accent-blue/50 ring-1 ring-accent-blue/25' : ''
      }`}>
        {highlight && (
          <div className="absolute top-3 right-3">
            <span className="badge badge-blue text-[10px]">
              {matchLabel || 'Best Match'}
            </span>
          </div>
        )}

        {/* Category Icon + Badge */}
        <div className="flex items-start justify-between mb-4">
          <div className={`w-10 h-10 rounded-lg border flex items-center justify-center text-lg font-display font-bold ${accentClass}`}>
            {CATEGORY_ICONS[product.category] || '◈'}
          </div>
          <span className={`badge border text-[10px] ${accentClass}`}>
            {product.category}
          </span>
        </div>

        {/* Name */}
        <h3 className="font-display font-600 text-chrome text-base leading-tight mb-1 group-hover:text-gradient transition-all duration-300">
          {product.name}
        </h3>
        <p className="font-mono text-[11px] text-steel mb-4">{product.sku}</p>

        {/* Force bar */}
        <div className="mb-4">
          <div className="flex justify-between items-center mb-1.5">
            <span className="text-xs text-steel-light">Force</span>
            <span className="font-mono text-xs text-chrome font-bold">{product.force} N</span>
          </div>
          <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <div
              className={`h-full bg-gradient-to-r ${forceBarClass} rounded-full transition-all duration-700`}
              style={{ width: `${forcePercent}%` }}
            />
          </div>
        </div>

        {/* Specs */}
        <div className="grid grid-cols-2 gap-2 mb-4 flex-1">
          <div className="bg-white/3 rounded-lg p-2.5 border border-white/5">
            <p className="text-[10px] text-steel mb-0.5 uppercase tracking-wider">Stroke</p>
            <p className="font-mono text-sm text-chrome font-bold">{product.stroke}<span className="text-steel text-[10px]"> mm</span></p>
          </div>
          <div className="bg-white/3 rounded-lg p-2.5 border border-white/5">
            <p className="text-[10px] text-steel mb-0.5 uppercase tracking-wider">Mount</p>
            <p className="font-mono text-xs text-chrome font-bold leading-tight">{product.mounting_type}</p>
          </div>
        </div>

        {/* Applications */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {product.application.map(app => (
            <span key={app} className="text-[10px] px-2 py-0.5 rounded-full bg-white/5 text-steel-light border border-white/8">
              {app}
            </span>
          ))}
        </div>

        {/* Price + CTA */}
        <div className="flex items-center justify-between pt-3 border-t border-white/5">
          <div>
            <p className="text-[10px] text-steel uppercase tracking-wider">Price</p>
            <p className="font-mono text-sm text-accent-blue font-bold">On Request</p>
          </div>
          <span className="text-xs font-display font-semibold tracking-wider uppercase text-accent-blue/70 group-hover:text-accent-blue transition-colors duration-200 flex items-center gap-1">
            Details
            <svg className="w-3 h-3 group-hover:translate-x-0.5 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="2">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </span>
        </div>
      </div>
    </Link>
  );
}
