import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative border-t border-white/8 mt-24">
      <div className="absolute inset-0 blueprint-lines opacity-40 pointer-events-none" />
      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="relative w-9 h-9">
                <div className="absolute inset-0 bg-accent-blue/20 rounded-lg rotate-45" />
                <div className="absolute inset-1 bg-accent-blue/40 rounded-md rotate-12" />
                <div className="relative flex items-center justify-center w-full h-full">
                  <svg viewBox="0 0 24 24" className="w-5 h-5 text-accent-blue" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="9" y="2" width="6" height="20" rx="2" />
                    <circle cx="12" cy="7" r="1.5" fill="currentColor" stroke="none" />
                    <circle cx="12" cy="17" r="1.5" fill="currentColor" stroke="none" />
                    <line x1="6" y1="8" x2="9" y2="8" strokeWidth="1.5" />
                    <line x1="15" y1="8" x2="18" y2="8" strokeWidth="1.5" />
                    <line x1="6" y1="16" x2="9" y2="16" strokeWidth="1.5" />
                    <line x1="15" y1="16" x2="18" y2="16" strokeWidth="1.5" />
                  </svg>
                </div>
              </div>
              <div>
                <span className="font-display font-700 text-lg tracking-wider text-chrome">GAS SPRINGS INDIA</span>
                <span className="block font-mono text-[9px] tracking-[0.4em] text-accent-blue/80 uppercase -mt-0.5">
                  A Saavia Impex Company
                </span>
              </div>
            </div>
            <p className="text-steel-light text-sm leading-relaxed max-w-sm mb-6">
              Precision-engineered gas springs for furniture, automotive, medical, and industrial applications across India.
            </p>
            <div className="flex gap-3">
              <a
                href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210'}`}
                target="_blank"
                rel="noopener noreferrer"
                className="w-10 h-10 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-steel-light hover:text-green-400 hover:border-green-400/30 transition-all duration-200"
              >
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                  <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
                </svg>
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="section-label mb-5">Navigate</p>
            <ul className="space-y-3">
              {[
                { href: '/', label: 'Home' },
                { href: '/products', label: 'Products' },
                { href: '/calculator', label: 'Spring Calculator' },
                { href: '/about', label: 'About Us' },
              ].map(link => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-steel-light hover:text-chrome text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent-blue/40 group-hover:bg-accent-blue transition-colors duration-200" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <p className="section-label mb-5">Categories</p>
            <ul className="space-y-3">
              {['Lift', 'Cabinet', 'Lockable', 'Damper', 'Bed Lift'].map(cat => (
                <li key={cat}>
                  <Link
                    href={`/products?category=${cat}`}
                    className="text-steel-light hover:text-chrome text-sm transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-1 h-1 rounded-full bg-accent-blue/40 group-hover:bg-accent-blue transition-colors duration-200" />
                    {cat} Gas Springs
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="glow-line mt-12 mb-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-steel text-xs font-mono">
            © {new Date().getFullYear()} Gas Springs India — A subsidiary of Saavia Impex Private Limited
          </p>
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
            <span className="text-steel text-xs font-mono">B2B Inquiries Open</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
