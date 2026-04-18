export default function About() {
  return (
    <div style={{ padding: '4rem 0' }}>
      <div className="container">
        <h1 style={{ marginBottom: '3rem', textAlign: 'center' }}>About Me</h1>
        
        <div className="flex-between" style={{ alignItems: 'flex-start', gap: '4rem', flexWrap: 'wrap' }}>
          <div style={{ flex: '1 1 400px' }}>
            <h2 style={{ marginBottom: '1.5rem', fontSize: '1.75rem' }}>The Executive Summary</h2>
            <p style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>
              I am a results-oriented business leader with an MBA from [Your University]. I specialize in translating complex market data into actionable corporate strategies. Fast-paced, dynamic environments are where I thrive.
            </p>
            <p style={{ marginBottom: '1.5rem', fontSize: '1.125rem' }}>
              Throughout my career, I've cultivated a robust skill set spanning financial analysis, operations management, and cross-functional leadership, enabling me to drive growth initiatives from ideation to implementation.
            </p>
            
            <h3 style={{ marginTop: '3rem', marginBottom: '1.5rem' }}>Core Competencies</h3>
            <ul style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', listStyleType: 'disc', paddingLeft: '1.5rem', color: 'var(--text-secondary)' }}>
              <li>Strategic Planning</li>
              <li>Financial Modeling</li>
              <li>Operational Excellence</li>
              <li>P&L Management</li>
              <li>Market Expansion (Go-to-Market)</li>
              <li>Change Management</li>
            </ul>
          </div>
          
          <div style={{ flex: '1 1 300px' }}>
            <div className="card" style={{ padding: '2rem' }}>
              <h3 style={{ marginBottom: '1.5rem', borderBottom: '1px solid var(--border-color)', paddingBottom: '1rem' }}>Education</h3>
              
              <div style={{ marginBottom: '1.5rem' }}>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '1.125rem' }}>Master of Business Administration (MBA)</div>
                <div style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>University of Excellence • Class of 2024</div>
                <ul style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', display: 'flex', flexDirection: 'column', gap: '0.25rem' }}>
                  <li>• Concentration: Strategy & Finance</li>
                  <li>• President, Management Consulting Club</li>
                  <li>• Capstone Project: High-growth SaaS strategy</li>
                </ul>
              </div>
              
              <div>
                <div style={{ fontWeight: 600, color: 'var(--text-primary)', fontSize: '1.125rem' }}>Bachelor of Science in Economics</div>
                <div style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>State University • 2018</div>
                <div style={{ fontSize: '0.875rem', color: 'var(--text-secondary)' }}>
                  Graduated Cum Laude.
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
