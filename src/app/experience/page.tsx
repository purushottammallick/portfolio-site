import { Briefcase } from "lucide-react";

export default function Experience() {
  const experiences = [
    {
      role: "Senior Strategy Consultant",
      company: "Global Management Partners",
      duration: "2021 - Present",
      description: [
        "Advised Fortune 500 clients on market entry and digital transformation strategies.",
        "Led a team of 5 analysts, modeling complex M&A scenarios that identified $50M+ in synergies.",
        "Authored thought leadership on evolving supply chain paradigms post-pandemic."
      ]
    },
    {
      role: "Operations Manager",
      company: "TechScale Innovations",
      duration: "2018 - 2021",
      description: [
        "Oversaw daily operations bridging product development and client success teams.",
        "Implemented Lean Six Sigma methodologies, reducing SLA breach rates by 40%.",
        "Managed a departmental budget of $2M, achieving a 15% reduction in OPEX year-over-year."
      ]
    },
    {
      role: "Financial Analyst",
      company: "Capital Growth Group",
      duration: "2016 - 2018",
      description: [
        "Built robust financial models for valuation and portfolio analysis.",
        "Presented weekly quantitative summaries to C-suite and board members.",
        "Automated reporting workflows, saving the team 20+ hours per month."
      ]
    }
  ];

  return (
    <div style={{ padding: '4rem 0' }}>
      <div className="container" style={{ maxWidth: '800px' }}>
        <h1 style={{ marginBottom: '3rem', textAlign: 'center' }}>Professional Experience</h1>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
          {experiences.map((exp, idx) => (
            <div key={idx} style={{ position: 'relative', paddingLeft: '2rem', borderLeft: '2px solid var(--border-color)' }}>
              <div style={{
                position: 'absolute', left: '-11px', top: '0', 
                backgroundColor: 'var(--accent-primary)', color: 'white',
                borderRadius: '50%', padding: '0.25rem'
              }}>
                <Briefcase size={14} />
              </div>

              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', marginBottom: '0.5rem' }}>
                <h3 style={{ fontSize: '1.25rem' }}>{exp.role}</h3>
                <span className="badge" style={{ backgroundColor: 'var(--bg-tertiary)', color: 'var(--text-secondary)' }}>{exp.duration}</span>
              </div>
              <div style={{ color: 'var(--accent-primary)', fontWeight: 500, marginBottom: '1rem' }}>{exp.company}</div>
              
              <ul style={{ listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {exp.description.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        
        <div style={{ marginTop: '5rem', textAlign: 'center' }}>
           <a href="#" className="btn btn-primary">Download Full Resume (PDF)</a>
        </div>
      </div>
    </div>
  );
}
