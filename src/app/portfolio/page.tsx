import { ProjectCard } from "@/components/ProjectCard";

export default function Portfolio() {
  return (
    <div style={{ padding: '4rem 0' }}>
      <div className="container">
        <div style={{ marginBottom: '4rem', textAlign: 'center' }}>
          <h1 style={{ marginBottom: '1rem' }}>Strategic Portfolio</h1>
          <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.25rem' }}>
            A comprehensive view of case studies, market analyses, and operational frameworks created to drive business growth.
          </p>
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
    </div>
  );
}
