import Link from 'next/link';
import { Instagram, Facebook } from 'lucide-react';

export default function Footer() {
    return (
        <footer style={{
            backgroundColor: 'var(--bg-color)',
            padding: '4rem 0 2rem 0',
            borderTop: '1px solid var(--border-color)',
            marginTop: '6rem'
        }}>
            <div className="container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))',
                    gap: '3rem',
                    marginBottom: '3rem'
                }}>

                    {/* Brand */}
                    <div>
                        <Link href="/" style={{ fontSize: '1.5rem', fontWeight: 800, letterSpacing: '-0.02em', display: 'block', marginBottom: '1rem' }}>
                            HOOD<span className="text-accent">WELDING</span>
                        </Link>
                        <p>Expert mobile welding and custom metal fabrication serving the greater Las Vegas, NV area.</p>
                        <div style={{ display: 'flex', gap: '1rem', marginTop: '1rem' }}>
                            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} title="Follow us on Instagram">
                                <Instagram size={24} />
                            </a>
                            <a href="https://facebook.com" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--text-secondary)' }} title="Like us on Facebook">
                                <Facebook size={24} />
                            </a>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h4 style={{ color: 'var(--text-primary)' }}>Contact Us</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '0.8rem' }}>
                                <a href="tel:7027670695" style={{ color: 'var(--text-secondary)' }}>(702) 767-0695</a>
                            </li>
                            <li style={{ marginBottom: '0.8rem' }}>
                                <a href="mailto:info@hoodwelding.com" style={{ color: 'var(--text-secondary)' }}>info@hoodwelding.com</a>
                            </li>
                            <li>
                                <a
                                    href="https://www.google.com/maps/dir/?api=1&destination=3017+Country+Dancer+Ave+N,+Las+Vegas,+NV+89081"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    style={{ color: 'var(--text-secondary)', textDecoration: 'none' }}
                                    title="Get directions via Google Maps"
                                >
                                    3017 Country Dancer Ave N<br />
                                    Las Vegas, NV 89081
                                </a>
                            </li>
                            <li style={{ marginTop: '1rem' }}>
                                <Link href="/pay" style={{ color: 'var(--accent-primary)', fontWeight: 600, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                                    Pay Deposit / Invoice &rarr;
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Services */}
                    <div>
                        <h4 style={{ color: 'var(--text-primary)' }}>Services</h4>
                        <ul style={{ listStyle: 'none', padding: 0 }}>
                            <li style={{ marginBottom: '0.5rem' }}><Link href="/services#mobile" style={{ color: 'var(--text-secondary)' }}>Mobile Welding</Link></li>
                            <li style={{ marginBottom: '0.5rem' }}><Link href="/services#cnc" style={{ color: 'var(--text-secondary)' }}>CNC Plasma Cutting</Link></li>
                            <li style={{ marginBottom: '0.5rem' }}><Link href="/services#commercial" style={{ color: 'var(--text-secondary)' }}>Commercial Fabrication</Link></li>
                            <li style={{ marginBottom: '0.5rem' }}><Link href="/services#residential" style={{ color: 'var(--text-secondary)' }}>Residential Gates & Iron</Link></li>
                        </ul>
                    </div>
                </div>

                <div style={{
                    borderTop: '1px solid var(--border-color)',
                    paddingTop: '2rem',
                    textAlign: 'center',
                    color: 'var(--text-muted)',
                    fontSize: '0.9rem'
                }}>
                    &copy; {new Date().getFullYear()} Hood Welding LLC. All rights reserved.
                </div>
            </div>
        </footer>
    );
}
