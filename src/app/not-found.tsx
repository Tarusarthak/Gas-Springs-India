import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="text-center max-w-lg px-4">
        <div className="font-mono text-8xl font-bold text-accent-blue/20 mb-4">404</div>
        <h1 className="font-display font-700 text-4xl text-gradient-white mb-4">Page Not Found</h1>
        <p className="text-steel-light mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex gap-4 justify-center">
          <Link href="/" className="btn-primary">Go Home</Link>
          <Link href="/products" className="btn-ghost">Browse Products</Link>
        </div>
      </div>
    </div>
  );
}
