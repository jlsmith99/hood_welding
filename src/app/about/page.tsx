import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function About() {
    return (
        <div style={{ paddingBottom: '6rem' }}>
            <section className="section" style={{ backgroundColor: 'var(--bg-elevated)', borderBottom: '1px solid var(--border-color)', paddingTop: '6rem' }}>
                <div className="container text-center">
                    <h1 style={{ marginBottom: '1rem', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)' }}>About <span className="text-accent">Us</span></h1>
                    <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
                        Built on over a decade of dedication to the craft, Hood Welding LLC delivers industrial strength to every project.
                    </p>
                </div>
            </section>

            <section className="section container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(350px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <div>
                        <h2 style={{ marginBottom: '1.5rem' }}>Experience Meets <span className="text-accent">Precision</span></h2>
                        <p style={{ fontSize: '1.1rem', marginBottom: '1.5rem' }}>
                            For over 10 years, Hood Welding has been the premier choice for custom metal fabrication and emergency mobile welding in the Las Vegas area. What started as a small local operation has grown into a trusted partner for commercial fleets, construction sites, and residential properties.
                        </p>
                        <p style={{ fontSize: '1.1rem', marginBottom: '2.5rem' }}>
                            We aren't just welders; we are fabricators, designers, and problem solvers. Our team takes pride in adhering to strict structural codes while simultaneously having the artistic eye required for custom interior metalwork and signage.
                        </p>
                        <Link href="/contact" className="btn btn-primary" style={{ fontSize: '1.1rem', padding: '1rem 2rem' }}>
                            Partner with Us <ArrowRight size={20} />
                        </Link>
                    </div>
                    <div style={{ backgroundColor: 'var(--bg-elevated)', height: '500px', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                        <img src="/images/about.png" alt="Founder of Hood Welding" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--border-radius-lg)', display: 'block' }} />
                    </div>
                </div>
            </section>
        </div>
    );
}
