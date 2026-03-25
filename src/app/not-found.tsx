import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#0d1f0d] flex items-center justify-center px-6">
      <div className="text-center">
        <div className="text-8xl mb-6">🐆</div>
        <h1 className="font-display text-6xl font-bold text-white mb-4">404</h1>
        <p className="text-white/60 font-body text-xl mb-8">
          The leopard ran off with this page...
        </p>
        <Link
          href="/"
          className="inline-flex items-center gap-2 px-8 py-4 bg-[#c9902a] text-[#0d1f0d] font-body font-bold rounded-full hover:bg-[#e4b55a] transition-all"
        >
          Back to Home
        </Link>
      </div>
    </div>
  );
}
