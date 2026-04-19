"use client";

import { useState } from "react";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    // Simulate form submission
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  return (
    <div style={{ padding: '4rem 0' }}>
      <div className="container" style={{ maxWidth: '1000px' }}>
        <h1 style={{ marginBottom: '1rem', textAlign: 'center' }}>Let's Connect</h1>
        <p style={{ textAlign: 'center', color: 'var(--text-secondary)', marginBottom: '4rem' }}>
          Open to executive opportunities, consulting engagements, and networking.
        </p>

        <div className="flex-between" style={{ alignItems: 'flex-start', gap: '4rem', flexWrap: 'wrap' }}>
          
          <div style={{ flex: '1 1 300px' }}>
            <h3 style={{ marginBottom: '1.5rem' }}>Contact Information</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: '50%', color: 'var(--accent-primary)' }}>
                  <Mail size={24} />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>Email</div>
                  <a href="mailto:contact@example.com" style={{ color: 'var(--text-secondary)' }}>purushottammallick84@gmail.com</a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: '50%', color: 'var(--accent-primary)' }}>
                  <Phone size={24} />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>Phone</div>
                  <a href="tel:+1234567890" style={{ color: 'var(--text-secondary)' }}>+977-9806815456</a>
                </div>
              </div>
              <div style={{ display: 'flex', gap: '1rem', alignItems: 'center' }}>
                <div style={{ padding: '0.75rem', backgroundColor: 'var(--bg-tertiary)', borderRadius: '50%', color: 'var(--accent-primary)' }}>
                  <MapPin size={24} />
                </div>
                <div>
                  <div style={{ fontWeight: 600 }}>Location</div>
                  <div style={{ color: 'var(--text-secondary)' }}>Kathmandu, Nepal (Open to Relocation)</div>
                </div>
              </div>
            </div>
          </div>

          <div style={{ flex: '1 1 400px' }}>
            <form onSubmit={handleSubmit} className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
              {status === "success" ? (
                <div style={{ textAlign: 'center', padding: '2rem 0', color: 'var(--accent-primary)' }}>
                  <h3 style={{ marginBottom: '1rem' }}>Message Sent!</h3>
                  <p>Thank you for reaching out. I'll get back to you shortly.</p>
                </div>
              ) : (
                <>
                  <div>
                    <label htmlFor="name" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Name</label>
                    <input 
                      type="text" 
                      id="name" 
                      required 
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }} 
                    />
                  </div>
                  <div>
                    <label htmlFor="email" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Email</label>
                    <input 
                      type="email" 
                      id="email" 
                      required 
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)' }} 
                    />
                  </div>
                  <div>
                    <label htmlFor="message" style={{ display: 'block', marginBottom: '0.5rem', fontWeight: 500 }}>Message</label>
                    <textarea 
                      id="message" 
                      rows={5} 
                      required 
                      style={{ width: '100%', padding: '0.75rem', borderRadius: '8px', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-primary)', color: 'var(--text-primary)', resize: 'vertical' }} 
                    />
                  </div>
                  <button type="submit" className="btn btn-primary" disabled={status === "submitting"}>
                    {status === "submitting" ? "Sending..." : "Send Message"}
                  </button>
                </>
              )}
            </form>
          </div>
          
        </div>
      </div>
    </div>
  );
}
