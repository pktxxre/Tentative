import Link from 'next/link';

export default function Footer() {
  return (
    <footer style={{ backgroundColor: '#355A32' }} className="text-white py-12">
      <div className="max-w-6xl mx-auto px-8 grid grid-cols-3 gap-8">
        <div>
          <h3 className="text-xl font-semibold mb-2">Tentative</h3>
          <p className="text-sm text-white/70">Real experiences from real park employees.</p>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-white/60">Explore</h4>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="text-sm text-white/80 hover:text-white transition-colors">
                Home
              </Link>
            </li>
            <li>
              <Link href="/browse" className="text-sm text-white/80 hover:text-white transition-colors">
                Browse
              </Link>
            </li>
            <li>
              <Link href="/review" className="text-sm text-white/80 hover:text-white transition-colors">
                Review
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-3 text-sm uppercase tracking-wider text-white/60">Account</h4>
          <ul className="space-y-2">
            <li>
              <Link href="/profile" className="text-sm text-white/80 hover:text-white transition-colors">
                My Profile
              </Link>
            </li>
            <li>
              <Link href="#" className="text-sm text-white/80 hover:text-white transition-colors">
                Settings
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
