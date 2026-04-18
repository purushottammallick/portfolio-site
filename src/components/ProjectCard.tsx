import Link from "next/link";
import { ArrowRight, BarChart, Briefcase, TrendingUp } from "lucide-react";

interface ProjectCardProps {
  title: string;
  category: string;
  description: string;
  impact: string;
  roi: string;
  link: string;
}

export function ProjectCard({ title, category, description, impact, roi, link }: ProjectCardProps) {
  return (
    <div className="card" style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '1rem' }}>
        <span className="badge">{category}</span>
        <TrendingUp size={20} style={{ color: 'var(--accent-primary)' }} />
      </div>
      
      <h3 style={{ marginBottom: '1rem' }}>{title}</h3>
      <p style={{ flexGrow: 1, marginBottom: '1.5rem', color: 'var(--text-secondary)' }}>
        {description}
      </p>
      
      <div style={{ background: 'var(--bg-tertiary)', padding: '1rem', borderRadius: '8px', marginBottom: '1.5rem', border: '1px solid var(--border-color)' }}>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', marginBottom: '0.5rem' }}>
          <Briefcase size={16} style={{ color: 'var(--accent-primary)' }} />
          <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>Impact:</span>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{impact}</span>
        </div>
        <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center' }}>
          <BarChart size={16} style={{ color: 'var(--accent-primary)' }} />
          <span style={{ fontWeight: 600, fontSize: '0.875rem', color: 'var(--text-primary)' }}>ROI / Value:</span>
          <span style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>{roi}</span>
        </div>
      </div>
      
      <Link href={link} style={{ display: 'inline-flex', alignItems: 'center', color: 'var(--accent-primary)', fontWeight: 500 }}>
        Read Case Study <ArrowRight size={16} style={{ marginLeft: '0.25rem' }} />
      </Link>
    </div>
  );
}
