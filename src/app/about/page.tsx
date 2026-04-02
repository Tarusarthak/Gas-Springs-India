import Link from 'next/link';

export const metadata = {
  title: 'About Us | Gas Springs India',
  description: 'Gas Springs India is a subsidiary of Saavia Impex Private Limited. Learn about our mission, values, and expertise in industrial gas springs.',
};

export default function AboutPage() {
  return (
    <div className="min-h-screen pt-28 pb-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        {/* Hero */}
        <div className="relative mb-20 text-center">
          <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
            <div className="w-96 h-96 rounded-full bg-accent-blue/5 blur-3xl" />
          </div>
          <div className="relative">
            <p className="section-label mb-4">Our Story</p>
            <h1 className="font-display font-700 text-5xl sm:text-7xl text-gradient-white mb-6 leading-tight">
              Engineering Precision.<br />
              <span className="text-gradient">Trusted in India.</span>
            </h1>
            <p className="text-steel-light text-xl max-w-2xl mx-auto leading-relaxed">
              Gas Springs India is a dedicated industrial subsidiary delivering precision-engineered
              gas spring solutions across manufacturing, furniture, automotive, and medical sectors.
            </p>
          </div>
        </div>

        {/* Parent Company Banner */}
        <div className="glass-card p-8 sm:p-12 border border-accent-blue/25 mb-16 relative overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-r from-accent-blue/8 via-transparent to-accent-blue/4 pointer-events-none" />
          <div className="absolute top-0 right-0 w-64 h-64 bg-accent-blue/5 rounded-full blur-3xl pointer-events-none" />
          <div className="relative flex flex-col sm:flex-row items-start sm:items-center gap-8">
            <div className="w-16 h-16 rounded-2xl bg-accent-blue/15 border border-accent-blue/30 flex items-center justify-center flex-shrink-0">
              <svg className="w-8 h-8 text-accent-blue" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                <path d="M3.75 21h16.5M4.5 3h15M5.25 3v18m13.5-18v18M9 6.75h1.5m-1.5 3h1.5m-1.5 3h1.5m3-6H15m-1.5 3H15m-1.5 3H15M9 21v-3.375c0-.621.504-1.125 1.125-1.125h3.75c.621 0 1.125.504 1.125 1.125V21" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>
            <div>
              <p className="section-label mb-1">Parent Company</p>
              <h2 className="font-display font-700 text-3xl text-gradient-white mb-2">
                Saavia Impex Private Limited
              </h2>
              <p className="text-steel-light leading-relaxed max-w-2xl">
                Gas Springs India operates as a specialized subsidiary of <strong className="text-chrome">Saavia Impex Private Limited</strong>,
                a diversified import-export company with deep expertise in industrial components and hardware.
                This partnership gives us access to global sourcing networks while maintaining a sharp focus
                on the Indian B2B market.
              </p>
            </div>
          </div>
        </div>

        {/* Mission, Vision, Values */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-16">
          {[
            {
              icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path d="M15.59 14.37a6 6 0 01-5.84 7.38v-4.8m5.84-2.58a14.98 14.98 0 006.16-12.12A14.98 14.98 0 009.631 8.41m5.96 5.96a14.926 14.926 0 01-5.841 2.58m-.119-8.54a6 6 0 00-7.381 5.84h4.8m2.581-5.84a14.927 14.927 0 00-2.58 5.84m2.699 2.7c-.103.021-.207.041-.311.06a15.09 15.09 0 01-2.448-2.448 14.9 14.9 0 01.06-.312m-2.24 2.39a4.493 4.493 0 00-1.757 4.306 4.493 4.493 0 004.306-1.758M16.5 9a1.5 1.5 0 11-3 0 1.5 1.5 0 013 0z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
              label: 'Our Mission',
              title: 'Precision at Scale',
              text: 'To supply India\'s manufacturers and industries with precision gas spring solutions that improve product quality, safety, and ergonomics at competitive B2B pricing.'
            },
            {
              icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.638 0-8.573-3.007-9.963-7.178z" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
              label: 'Our Vision',
              title: 'India\'s #1 B2B Source',
              text: 'To become the most trusted B2B supplier of gas springs in India — known for technical accuracy, product reliability, and responsive industrial service.'
            },
            {
              icon: (
                <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth="1.5">
                  <path d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              ),
              label: 'Our Values',
              title: 'Quality First',
              text: 'Every spring we supply meets strict dimensional and performance standards. We believe reliable components are the foundation of safe and durable end products.'
            },
          ].map((item) => (
            <div key={item.label} className="glass-card p-7 hover-glow">
              <div className="w-14 h-14 rounded-xl bg-accent-blue/10 border border-accent-blue/20 flex items-center justify-center text-accent-blue mb-5">
                {item.icon}
              </div>
              <p className="section-label mb-2">{item.label}</p>
              <h3 className="font-display font-600 text-chrome text-xl mb-3">{item.title}</h3>
              <p className="text-steel-light text-sm leading-relaxed">{item.text}</p>
            </div>
          ))}
        </div>

        {/* What We Supply */}
        <div className="mb-16">
          <div className="text-center mb-10">
            <p className="section-label mb-3">Portfolio</p>
            <h2 className="font-display font-700 text-4xl text-gradient-white">What We Supply</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {[
              { title: 'Lift Gas Springs', desc: 'For furniture, lid supports, and ergonomic lifting mechanisms. Eyelet and metal ball mounts available.' },
              { title: 'Cabinet Gas Springs', desc: 'Overhead and kitchen cabinet applications with nylon ball mounts for smooth, silent operation.' },
              { title: 'Lockable Gas Springs', desc: 'Position-hold springs for medical equipment, chairs, and height-adjustable industrial fixtures.' },
              { title: 'Damper Gas Springs', desc: 'Controlled deceleration for automotive hoods, tailgates, and vehicle access panels.' },
              { title: 'Bed Lift Mechanisms', desc: 'Heavy-duty bracket-mounted systems for storage beds and hydraulic bed frames.' },
              { title: 'Custom Solutions', desc: 'Non-standard force/stroke combinations available on inquiry. Contact us with your specifications.' },
            ].map(item => (
              <div key={item.title} className="glass-card p-6 border border-white/8 hover:border-accent-blue/25 transition-all duration-300">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-2 h-2 rounded-full bg-accent-blue" />
                  <h3 className="font-display font-600 text-chrome">{item.title}</h3>
                </div>
                <p className="text-steel-light text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Industries */}
        <div className="glass-card p-8 sm:p-12 mb-16">
          <div className="text-center mb-10">
            <p className="section-label mb-3">Sectors Served</p>
            <h2 className="font-display font-700 text-4xl text-gradient-white">Industries We Serve</h2>
          </div>
          <div className="flex flex-wrap justify-center gap-3">
            {[
              'Furniture Manufacturing', 'Modular Kitchen', 'Automotive OEM',
              'Vehicle Accessories', 'Medical Equipment', 'Industrial Machinery',
              'Interior Design', 'Storage Solutions', 'Office Furniture',
              'Aerospace (Ground Equipment)', 'Retail Fixtures', 'Agriculture Equipment',
            ].map(ind => (
              <span key={ind} className="px-4 py-2 rounded-full bg-white/4 border border-white/10 text-steel-light text-sm hover:border-accent-blue/30 hover:text-chrome hover:bg-accent-blue/8 transition-all duration-200 cursor-default">
                {ind}
              </span>
            ))}
          </div>
        </div>

        {/* CTA */}
        <div className="text-center">
          <div className="glow-line mb-12" />
          <p className="section-label mb-4">Get Started</p>
          <h2 className="font-display font-700 text-4xl sm:text-5xl text-gradient-white mb-6">
            Ready to Source Gas Springs?
          </h2>
          <p className="text-steel-light text-lg mb-10 max-w-xl mx-auto">
            Browse our catalog, use the force calculator, or contact us directly via WhatsApp for bulk pricing.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/products" className="btn-primary px-10 py-4">
              Browse Products
            </Link>
            <Link href="/calculator" className="btn-ghost px-10 py-4">
              Spring Calculator
            </Link>
            <a
              href={`https://wa.me/${process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '919876543210'}?text=${encodeURIComponent('Hello, I would like to enquire about Gas Springs for my business.')}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp px-10 py-4"
            >
              <svg viewBox="0 0 24 24" className="w-5 h-5" fill="currentColor">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
              </svg>
              Contact on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
