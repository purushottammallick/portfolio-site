import Link from "next/link";
import { ArrowRight } from "lucide-react";

export function Hero() {
  return (
    <section className="animate-fade-in" style={{ padding: '8rem 0 6rem 0', position: 'relative', overflow: 'hidden' }}>
      
      {/* Background decoration */ }
      <div style={{
        position: 'absolute', top: '-10%', right: '-5%', width: '500px', height: '500px',
        background: 'radial-gradient(circle, var(--accent-light) 0%, transparent 70%)',
        opacity: 0.5, zIndex: -1, borderRadius: '50%'
      }} />

      <div className="container">
        <div style={{ maxWidth: '800px' }}>
          <span className="badge" style={{ marginBottom: '1.5rem' }}>Strategic Leadership • Operations • Finance</span>
          
          <h1 style={{ marginBottom: '1.5rem', fontSize: 'clamp(2.5rem, 5vw, 4rem)' }}>
            Transforming Vision into <span style={{ color: 'var(--accent-primary)' }}>Measurable Value.</span>
          </h1>
          
          <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '600px', color: 'var(--text-secondary)' }}>
            MBA graduate specializing in corporate strategy, sustainable growth, and cross-functional team leadership. I bridge the gap between high-level vision and operational execution.
          </p>
          
          <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
            <Link href="/portfolio" className="btn btn-primary" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
              View Case Studies <ArrowRight size={20} style={{ marginLeft: '0.5rem' }} />
            </Link>
            <Link href="/contact" className="btn btn-outline" style={{ padding: '1rem 2rem', fontSize: '1.125rem' }}>
              Let's Connect
            </Link>
          </div>
          
        </div>
        
        { /* Key Metrics Section */ }
        <div style={{ display: 'flex', gap: '3rem', marginTop: '5rem', flexWrap: 'wrap' }}>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>$50M+</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Revenue Generated</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>15+</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Strategic Initiatives</div>
          </div>
          <div>
            <div style={{ fontSize: '2.5rem', fontWeight: 700, color: 'var(--text-primary)' }}>200%</div>
            <div style={{ color: 'var(--text-secondary)', fontSize: '0.875rem' }}>Operational Efficiency</div>
          </div>
        </div>
      </div>
    </section>
  );
}
