import { Hero } from "@/components/Hero";
import { ProjectCard } from "@/components/ProjectCard";

export default function Home() {
  return (
    <>
      <Hero />
      
      {/* Featured Projects Section */}
      <section style={{ padding: '6rem 0', backgroundColor: 'var(--bg-primary)' }}>
        <div className="container">
          <div style={{ marginBottom: '3rem', maxWidth: '600px' }}>
            <h2 style={{ marginBottom: '1rem' }}>Featured Case Studies</h2>
            <p>A selection of recent strategic projects showcasing analytical rigor and measurable business impact.</p>
          </div>
          
          <div className="grid-cols-2">
            <ProjectCard 
              title="Market Entry Strategy: APAC Region"
              category="Corporate Strategy"
              description="Developed a comprehensive go-to-market strategy for a mid-sized SaaS company expanding into the APAC region, mitigating regulatory risks."
              impact="Successful launch in 3 countries within 8 months."
              roi="$12M projected ARR in Year 1."
              link="/portfolio/market-entry"
            />
            <ProjectCard 
              title="Operational Turnaround & Cost Optimization"
              category="Operations Excellence"
              description="Led a cross-functional task force to identify inefficiencies in supply chain logistics for a D2C retail brand."
              impact="Streamlined fulfillment process, reducing delivery times by 30%."
              roi="$4.5M annual savings realized."
              link="/portfolio/cost-optimization"
            />
            <ProjectCard 
              title="M&A Synergy Analysis"
              category="Finance & M&A"
              description="Performed deep-dive financial modeling and synergy analysis for a potential $150M acquisition target in the healthcare tech sector."
              impact="Provided actionable financial insights for C-suite negotiation."
              roi="Identified $20M in post-merger synergies."
              link="/portfolio/ma-synergy"
            />
             <ProjectCard 
              title="Digital Transformation Roadmapping"
              category="Product Strategy"
              description="Consulted for a legacy manufacturing firm to digitize core operations, transitioning to an agile product management framework."
              impact="Increased operational transparency and reduced time-to-market."
              roi="25% increase in production efficiency."
              link="/portfolio/digital-transformation"
            />
          </div>
        </div>
      </section>
      
      {/* Short About Section */}
      <section style={{ padding: '6rem 0', backgroundColor: 'var(--bg-secondary)', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <div className="flex-between" style={{ gap: '4rem', flexWrap: 'wrap' }}>
            <div style={{ flex: '1 1 400px' }}>
              <h2 style={{ marginBottom: '1.5rem' }}>The Intersection of Data and Decision-Making.</h2>
              <p style={{ marginBottom: '1rem' }}>
                With an MBA from a top-tier business school and a background in data-driven operations, I bring a unique perspective to business challenges.
              </p>
              <p style={{ marginBottom: '2rem' }}>
                My approach combines rigorous quantitative analysis with proven management frameworks to foster innovation, align stakeholders, and drive sustainable bottom-line growth.
              </p>
              <a href="/about" className="btn btn-outline">More About My Journey</a>
            </div>
            <div style={{ flex: '1 1 400px', backgroundColor: 'var(--bg-tertiary)', borderRadius: '12px', padding: '3rem', position: 'relative' }}>
               <div style={{ position: 'absolute', top: '-1rem', left: '-1rem', fontSize: '4rem', color: 'var(--accent-primary)', opacity: 0.2, lineHeight: 1 }}>"</div>
               <p style={{ fontSize: '1.25rem', fontStyle: 'italic', color: 'var(--text-primary)', marginBottom: '1.5rem', position: 'relative', zIndex: 1 }}>
                 Strategy is not just about understanding the numbers; it's about translating those numbers into a compelling narrative that motivates teams and delivers results.
               </p>
               <div style={{ fontWeight: 600 }}>— J.Doe</div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
