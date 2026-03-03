import Link from 'next/link';
import { ArrowRight, ShieldCheck, Clock, PenTool } from 'lucide-react';

export default function Home() {
  return (
    <>
      <section className="hero-section" style={{
        minHeight: '80vh',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        padding: '2rem 0'
      }}>
        <div className="container" style={{ position: 'relative', zIndex: 10 }}>
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'minmax(0, 1.2fr) minmax(0, 0.8fr)',
            gap: '4rem',
            alignItems: 'center'
          }} className="responsive-hero-grid">

            {/* Left Content Column */}
            <div className="animate-fade-in">
              <div style={{
                display: 'inline-block',
                padding: '0.5rem 1rem',
                backgroundColor: 'var(--bg-card)',
                borderRadius: '2rem',
                border: '1px solid var(--border-color)',
                marginBottom: '1.5rem',
                fontWeight: 500
              }}>
                <span className="text-accent">Las Vegas' Premier</span> Mobile Welding & Fabrication
              </div>

              <h1 style={{ marginBottom: '1.5rem' }}>
                Precision Work. <br />
                <span style={{ color: 'var(--text-secondary)' }}>On-Site Diagnostics.</span>
              </h1>

              <p style={{ fontSize: '1.25rem', marginBottom: '2.5rem', maxWidth: '600px' }}>
                From heavy equipment repair to custom CNC plasma cutting, if it's metal, we build it or fix it. Fast response times across the entire Las Vegas valley.
              </p>

              <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap' }}>
                <Link href="/contact" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                  Get a Free Quote <ArrowRight size={20} />
                </Link>
                <a href="tel:7027670695" className="btn btn-secondary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                  Emergency? Call Now
                </a>
              </div>
            </div>

            {/* Right Image/Logo Placeholder Column */}
            <div className="animate-fade-in hero-image-wrapper" style={{ animationDelay: '0.2s', display: 'flex', justifyContent: 'center' }}>
              <div style={{
                width: '100%',
                aspectRatio: '1 / 1',
                maxWidth: '500px',
                borderRadius: 'var(--border-radius-lg)',
                border: '1px solid var(--border-color)',
                position: 'relative',
                overflow: 'hidden',
                boxShadow: '0 10px 40px rgba(0,0,0,0.5)'
              }}>
                <img
                  src="/images/hero.png"
                  alt="Professional Welder at Work"
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
              </div>
            </div>

          </div>
        </div>

        <style dangerouslySetInnerHTML={{
          __html: `
          @media (max-width: 992px) {
            .responsive-hero-grid { grid-template-columns: 1fr !important; gap: 3rem !important; }
            .hero-image-wrapper { justify-content: flex-start !important; }
          }
        `}} />
      </section>

      {/* Services Overview */}
      <section className="section" style={{ backgroundColor: 'var(--bg-elevated)' }}>
        <div className="container">
          <div style={{ textAlign: 'center', marginBottom: '4rem' }}>
            <h2 style={{ marginBottom: '1rem' }}>Our Core <span className="text-accent">Services</span></h2>
            <p style={{ maxWidth: '600px', margin: '0 auto' }}>Specialized welding processes and custom fabrication tailored to your exact specifications.</p>
          </div>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
            gap: '2rem'
          }}>
            {[
              { title: 'Mobile Welding', desc: 'On-site repairs and structural fixes. We bring the shop to you anywhere in Las Vegas.', icon: <Clock size={32} className="text-accent" /> },
              { title: 'Custom Fabrication', desc: 'From commercial gates to handrails, we build custom metalwork to your precise measurements.', icon: <PenTool size={32} className="text-accent" /> },
              { title: 'Industrial Repair', desc: 'Heavy equipment, trailers, and cast iron. We keep your fleet moving with durable fixes.', icon: <ShieldCheck size={32} className="text-accent" /> },
            ].map((service, i) => (
              <div key={i} style={{
                backgroundColor: 'var(--bg-card)',
                padding: '2.5rem',
                borderRadius: 'var(--border-radius-lg)',
                border: '1px solid var(--border-color)',
                transition: 'var(--transition-normal)'
              }}
              >
                <div className="icon-badge" style={{ marginBottom: '1.5rem' }}>{service.icon}</div>
                <h3 style={{ fontSize: '1.5rem', marginBottom: '1rem' }}>{service.title}</h3>
                <p>{service.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trust / Testimonial Section */}
      <section className="section" style={{ borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)' }}>
        <div className="container">
          <h2 style={{ textAlign: 'center', marginBottom: '3rem', letterSpacing: '1px', textTransform: 'uppercase', fontSize: '1.5rem' }}>
            Trusted by Las Vegas Businesses
          </h2>

          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(320px, 1fr))',
            gap: '2rem'
          }}>
            {/* Testimonial 1 */}
            <div style={{ backgroundColor: 'var(--bg-elevated)', padding: '2rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', gap: '4px', color: 'var(--accent-primary)', marginBottom: '1rem' }}>★★★★★</div>
              <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                "The mobile welding team was exceptional on our high-rise project. Precise work, on time, and completely professional. Highly recommend!"
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>Mark Chen</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--accent-primary)' }}>Project Manager</div>
                </div>
                <div style={{ fontWeight: 800, color: 'var(--text-secondary)' }}>LV CONSTRUCTION GP</div>
              </div>
            </div>

            {/* Testimonial 2 */}
            <div style={{ backgroundColor: 'var(--bg-elevated)', padding: '2rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', gap: '4px', color: 'var(--accent-primary)', marginBottom: '1rem' }}>★★★★★</div>
              <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                "Hood Welding handles all our heavy equipment repairs flawlessly. Their quality and responsiveness are simply top-notch."
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>Sarah Jenkins</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--accent-primary)' }}>Fleet Director</div>
                </div>
                <div style={{ fontWeight: 900, color: 'var(--text-secondary)' }}>DESERT TRANSPORT</div>
              </div>
            </div>

            {/* Testimonial 3 */}
            <div style={{ backgroundColor: 'var(--bg-elevated)', padding: '2rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-subtle)' }}>
              <div style={{ display: 'flex', gap: '4px', color: 'var(--accent-primary)', marginBottom: '1rem' }}>★★★★★</div>
              <p style={{ fontStyle: 'italic', marginBottom: '1.5rem', color: 'var(--text-primary)' }}>
                "From custom fabrication to on-site emergency fixes, they deliver precision and quality every single time. Essential partners."
              </p>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <div>
                  <div style={{ fontWeight: 600 }}>David Lee</div>
                  <div style={{ fontSize: '0.9rem', color: 'var(--accent-primary)' }}>Operations Manager</div>
                </div>
                <div style={{ fontWeight: 900, color: 'var(--text-secondary)' }}>APEX DEVELOPMENTS</div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
