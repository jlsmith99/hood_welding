import { Mail, Phone, MapPin } from 'lucide-react';

export default function Contact() {
    return (
        <div style={{ paddingBottom: '6rem' }}>
            <section className="section" style={{ backgroundColor: 'var(--bg-elevated)', borderBottom: '1px solid var(--border-color)', paddingTop: '6rem' }}>
                <div className="container text-center">
                    <h1 style={{ marginBottom: '1rem', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)' }}>Get a <span className="text-accent">Free Quote</span></h1>
                    <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
                        Need on-site repairs or custom fabrication? Send us the details of your project below and we'll get back to you with a competitive estimate.
                    </p>
                </div>
            </section>

            <section className="section container">
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '4rem' }}>

                    {/* Contact Form */}
                    <div style={{ backgroundColor: 'var(--bg-elevated)', padding: '3rem', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--border-color)' }}>
                        <h3 style={{ marginBottom: '2rem' }}>Project Details</h3>
                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label htmlFor="name" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Full Name</label>
                                    <input type="text" id="name" style={{ padding: '0.8rem 1rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }} placeholder="John Doe" />
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label htmlFor="phone" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Phone Number</label>
                                    <input type="tel" id="phone" style={{ padding: '0.8rem 1rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }} placeholder="(702) 555-0123" />
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="email" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email Address</label>
                                <input type="email" id="email" style={{ padding: '0.8rem 1rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }} placeholder="john@example.com" />
                            </div>

                            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label htmlFor="service" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Service Needed</label>
                                    <select id="service" style={{ padding: '0.8rem 1rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', appearance: 'none' }}>
                                        <option>Mobile / Emergency Repair</option>
                                        <option>CNC Plasma Cutting</option>
                                        <option>Commercial Structural</option>
                                        <option>Residential Gates/Iron</option>
                                    </select>
                                </div>
                                <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                    <label htmlFor="timeline" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Preferred Timeline</label>
                                    <select id="timeline" style={{ padding: '0.8rem 1rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', appearance: 'none' }}>
                                        <option>Emergency / ASAP</option>
                                        <option>Within 1 Week</option>
                                        <option>Within 1 Month</option>
                                        <option>Flexible</option>
                                    </select>
                                </div>
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="photos" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Upload Reference Photos <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>(Optional, helps with accurate quoting)</span></label>
                                <input type="file" id="photos" multiple accept="image/*" style={{ padding: '0.8rem 1rem', borderRadius: 'var(--border-radius)', border: '1px dashed var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', cursor: 'pointer' }} />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="message" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Project Description</label>
                                <textarea id="message" rows={5} style={{ padding: '0.8rem 1rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)', resize: 'vertical' }} placeholder="Describe the materials and what needs to be welded..."></textarea>
                            </div>

                            <button type="button" className="btn btn-primary" style={{ marginTop: '1rem', width: '100%' }}>Send Request</button>
                        </form>
                    </div>

                    {/* Contact Info */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '3rem' }}>
                        <div>
                            <h3 style={{ marginBottom: '1.5rem' }}>Direct Contact</h3>
                            <p style={{ color: 'var(--text-secondary)', marginBottom: '2rem' }}>If you have an emergency that requires immediate mobile dispatch, please call us directly rather than using the form.</p>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                    <div className="icon-badge-round">
                                        <Phone className="text-accent" size={24} />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Phone / Text</div>
                                        <a href="tel:7027670695" style={{ fontSize: '1.2rem', fontWeight: 600 }}>(702) 767-0695</a>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                    <div className="icon-badge-round">
                                        <Mail className="text-accent" size={24} />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Email</div>
                                        <a href="mailto:info@hoodwelding.com" style={{ fontSize: '1.2rem', fontWeight: 600 }}>info@hoodwelding.com</a>
                                    </div>
                                </div>

                                <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
                                    <div className="icon-badge-round">
                                        <MapPin className="text-accent" size={24} />
                                    </div>
                                    <div>
                                        <div style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Headquarters</div>
                                        <a
                                            href="https://www.google.com/maps/dir/?api=1&destination=3017+Country+Dancer+Ave+N,+Las+Vegas,+NV+89081"
                                            target="_blank"
                                            rel="noopener noreferrer"
                                            style={{ fontSize: '1.1rem', color: 'var(--text-primary)', textDecoration: 'none', display: 'block' }}
                                            title="Get directions via Google Maps"
                                        >
                                            3017 Country Dancer Ave N<br />Las Vegas, NV 89081
                                        </a>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <div style={{ backgroundColor: 'var(--accent-glow)', border: '1px solid rgba(245, 196, 0, 0.3)', padding: '2rem', borderRadius: 'var(--border-radius)', borderLeft: '4px solid var(--accent-primary)' }}>
                            <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>Emergency Services</h4>
                            <p style={{ color: 'var(--text-primary)', fontSize: '0.95rem', margin: 0 }}>We prioritize emergency commercial and fleet repairs to minimize your downtime. Call our dispatch number for immediate assistance anywhere in the Las Vegas valley.</p>
                        </div>
                    </div>

                </div>
            </section>
        </div>
    );
}
