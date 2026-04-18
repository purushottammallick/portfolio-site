import Link from "next/link";
import { ThemeToggle } from "./ThemeToggle";

export function Navbar() {
  return (
    <header className="glass" style={{ position: 'sticky', top: 0, zIndex: 50 }}>
      <div className="container flex-between" style={{ height: '4rem' }}>
        <Link href="/" style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', fontSize: '1.5rem', fontWeight: 900, letterSpacing: '0.05em', color: 'var(--text-primary)' }}>
          {/* Please save the image you uploaded to the 'public' folder and name it 'profile.png' */}
          <img 
            src="/profile.png" 
            alt="Profile Avatar" 
            style={{ width: '2.5rem', height: '2.5rem', borderRadius: '0.5rem', objectFit: 'cover' }} 
          />
          <span style={{ fontFamily: 'monospace' }}>Purushottam Mallick</span>
        </Link>
        <nav style={{ display: 'flex', gap: '2rem', alignItems: 'center' }}>
          <Link href="/about" className="nav-link">About</Link>
          <Link href="/experience" className="nav-link">Experience</Link>
          <Link href="/portfolio" className="nav-link">Portfolio</Link>
          <Link href="/blog" className="nav-link">Blog</Link>
          <Link href="/contact" className="btn btn-primary" style={{ padding: '0.5rem 1rem' }}>Contact</Link>
          <ThemeToggle />
        </nav>
      </div>

      <style>{`
        .nav-link {
          font-weight: 500;
          color: var(--text-secondary);
        }
        .nav-link:hover {
          color: var(--accent-primary);
        }
      `}</style>
    </header>
  );
}
