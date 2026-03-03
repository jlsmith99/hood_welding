import { Clock, PenTool, ShieldCheck, CheckCircle2 } from 'lucide-react';

export default function Services() {
    return (
        <div style={{ paddingBottom: '6rem' }}>
            <section className="section" style={{ backgroundColor: 'var(--bg-elevated)', borderBottom: '1px solid var(--border-color)', paddingTop: '6rem' }}>
                <div className="container text-center">
                    <h1 style={{ marginBottom: '1rem', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)' }}>Our <span className="text-accent">Services</span></h1>
                    <p style={{ maxWidth: '700px', margin: '0 auto', fontSize: '1.2rem' }}>
                        From emergency structural repairs on commercial sites to precision CNC plasma cutting in our shop, we have the expertise and equipment to handle any metalwork challenge.
                    </p>
                </div>
            </section>

            {/* Mobile Welding Section */}
            <section id="mobile" className="section container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <Clock size={40} className="text-accent" />
                            <h2 style={{ marginBottom: 0 }}>Mobile & On-Site Welding</h2>
                        </div>
                        <p>Our fully equipped mobile rigs bring the fabrication shop directly to your location anywhere in the Las Vegas valley. Perfect for emergency structural repairs, heavy equipment fixes, and immovable installations.</p>
                        <ul style={{ listStyle: 'none', padding: 0, marginTop: '2rem' }}>
                            {['24/7 Emergency Dispatch Available', 'Heavy Equipment & Fleet Repair', 'Structural Steel Modifications', 'TIG, MIG, and Stick Capabilities'].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                                    <CheckCircle2 size={20} className="text-accent" /> {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div style={{ backgroundColor: 'var(--bg-elevated)', height: '400px', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                        <img src="/images/mobile.png" alt="Mobile Welding Job Site" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--border-radius-lg)', display: 'block' }} />
                    </div>
                </div>
            </section>

            <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0 1.5rem' }} />

            {/* CNC Section */}
            <section id="cnc" className="section container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <div style={{ order: 2 }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <PenTool size={40} className="text-accent" />
                            <h2 style={{ marginBottom: 0 }}>CNC Plasma & Custom Fabrication</h2>
                        </div>
                        <p>Precision is our priority. Using advanced CAD design and CNC plasma technology, we can cut complex shapes, custom signs, and intricate parts out of steel, aluminum, and stainless steel up to 1" thick with absolute accuracy.</p>
                        <ul style={{ listStyle: 'none', padding: 0, marginTop: '2rem' }}>
                            {['Custom CAD Design Services', 'Steel, Aluminum, and Stainless', 'High-volume production runs', 'Decorative panels and signage'].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                                    <CheckCircle2 size={20} className="text-accent" /> {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div style={{ order: 1, backgroundColor: 'var(--bg-elevated)', height: '400px', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                        <img src="/images/cnc.png" alt="CNC Plasma Cutting" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--border-radius-lg)', display: 'block' }} />
                    </div>
                </div>
            </section>

            <hr style={{ border: 'none', borderTop: '1px solid var(--border-color)', margin: '0 1.5rem' }} />

            {/* Commercial Section */}
            <section id="commercial" className="section container">
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', alignItems: 'center' }}>
                    <div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '1.5rem' }}>
                            <ShieldCheck size={40} className="text-accent" />
                            <h2 style={{ marginBottom: 0 }}>Commercial Structural Repair</h2>
                        </div>
                        <p>We partner with commercial fleets, construction companies, and general contractors to provide heavy-duty structural fixes. From I-beam reinforcements to trailer tongue repairs, we ensure the structural integrity of your crucial assets.</p>
                        <ul style={{ listStyle: 'none', padding: 0, marginTop: '2rem' }}>
                            {['AWS Certified Welders', 'Code-compliant structural welds', 'Trailer and transport fleet repair', 'Commercial gates and handrails'].map((item, i) => (
                                <li key={i} style={{ display: 'flex', alignItems: 'center', gap: '0.8rem', marginBottom: '1rem', color: 'var(--text-primary)' }}>
                                    <CheckCircle2 size={20} className="text-accent" /> {item}
                                </li>
                            ))}
                        </ul>
                    </div>
                    <div style={{ backgroundColor: 'var(--bg-elevated)', height: '400px', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--border-color)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--text-muted)' }}>
                        <img src="/images/structural.png" alt="Commercial Structural Welding" style={{ width: '100%', height: '100%', objectFit: 'cover', borderRadius: 'var(--border-radius-lg)', display: 'block' }} />
                    </div>
                </div>
            </section>
        </div>
    );
}
