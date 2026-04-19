import Link from "next/link";
import { Globe, BookOpen, Mail } from "lucide-react";

export function Footer() {
  return (
    <footer style={{ borderTop: '1px solid var(--border-color)', backgroundColor: 'var(--bg-secondary)', padding: '4rem 0 2rem 0', marginTop: '4rem' }}>
      <div className="container">
        <div className="flex-between" style={{ alignItems: 'flex-start', flexWrap: 'wrap', gap: '2rem' }}>
          
          <div style={{ maxWidth: '300px' }}>
            <h3 style={{ marginBottom: '1rem' }}>Purushottam <span style={{ color: 'var(--accent-primary)' }}>Mallick</span></h3>
            <p style={{ fontSize: '0.875rem' }}>Strategic business leader driving growth, operational excellence, and innovation.</p>
          </div>

          <div style={{ display: 'flex', gap: '4rem', flexWrap: 'wrap' }}>
            <div>
              <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Navigation</h4>
              <ul style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                <li><Link href="/about" className="footer-link">About</Link></li>
                <li><Link href="/experience" className="footer-link">Experience</Link></li>
                <li><Link href="/portfolio" className="footer-link">Portfolio</Link></li>
              </ul>
            </div>
            <div>
              <h4 style={{ marginBottom: '1rem', fontSize: '1rem' }}>Connect</h4>
              <div style={{ display: 'flex', gap: '1rem' }}>
                <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <Globe size={20} />
                </a>
                <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" className="social-icon">
                  <BookOpen size={20} />
                </a>
                <a href="mailto:contact@example.com" className="social-icon">
                  <Mail size={20} />
                </a>
              </div>
            </div>
          </div>
          
        </div>
        
        <div style={{ borderTop: '1px solid var(--border-color)', marginTop: '3rem', paddingTop: '1.5rem', textAlign: 'center', fontSize: '0.875rem', color: 'var(--text-muted)' }}>
          <p>&copy; {new Date().getFullYear()} Purushottam Mallick. All rights reserved.</p>
        </div>
      </div>

      <style>{`
        .footer-link {
          color: var(--text-secondary);
          font-size: 0.875rem;
        }
        .footer-link:hover {
          color: var(--accent-primary);
        }
        .social-icon {
          color: var(--text-secondary);
          transition: color 0.2s ease;
        }
        .social-icon:hover {
          color: var(--accent-primary);
        }
      `}</style>
    </footer>
  );
}
