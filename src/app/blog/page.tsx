import Link from "next/link";
import { ArrowRight, Calendar } from "lucide-react";

export default function Blog() {
  const posts = [
    {
      title: "The ROI of Digital Transformation in Legacy Industries",
      date: "Oct 12, 2024",
      excerpt: "Analyzing how traditional manufacturing firms are leveraging digital tools to create new revenue streams and why execution often fails.",
      slug: "roi-digital-transformation"
    },
    {
      title: "Navigating Post-Merger Cultural Integration",
      date: "Sep 28, 2024",
      excerpt: "Synergies look great on a spreadsheet, but bringing two distinct corporate cultures together is where true M&A value is realized—or destroyed.",
      slug: "post-merger-cultural-integration"
    },
    {
      title: "Sustainable Supply Chains as a Competitive Advantage",
      date: "Sep 05, 2024",
      excerpt: "Why ESG is moving from a compliance requirement to a core operations strategy that drives long-term profitability.",
      slug: "sustainable-supply-chains"
    }
  ];

  return (
    <div style={{ padding: '4rem 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
          <h1 style={{ marginBottom: '1rem' }}>Insights & Leadership</h1>
          <p style={{ fontSize: '1.25rem', color: 'var(--text-secondary)' }}>
            Thoughts on strategy, operations, and the future of business.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          {posts.map((post, idx) => (
            <article key={idx} className="card">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--text-muted)', fontSize: '0.875rem', marginBottom: '1rem' }}>
                <Calendar size={14} /> {post.date}
              </div>
              <h2 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{post.title}</h2>
              <p style={{ color: 'var(--text-secondary)', marginBottom: '1.5rem' }}>{post.excerpt}</p>
              <Link href={`/blog/${post.slug}`} style={{ color: 'var(--accent-primary)', fontWeight: 500, display: 'inline-flex', alignItems: 'center' }}>
                Read Article <ArrowRight size={16} style={{ marginLeft: '0.25rem' }} />
              </Link>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
