import { Lock, FileText, CheckCircle2 } from 'lucide-react';

export default function Pay() {
    return (
        <div style={{ paddingBottom: '6rem' }}>
            <section className="section" style={{ backgroundColor: 'var(--bg-elevated)', borderBottom: '1px solid var(--border-color)', paddingTop: '6rem' }}>
                <div className="container text-center">
                    <h1 style={{ marginBottom: '1rem', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)' }}>Secure <span className="text-accent">Payment</span></h1>
                    <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
                        Submit your scheduling deposit or pay an existing final invoice securely online.
                    </p>
                </div>
            </section>

            <section className="section container">
                <div style={{ display: 'grid', gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 400px)', gap: '4rem', alignItems: 'start' }}>

                    {/* Payment Form Area */}
                    <div style={{ backgroundColor: 'var(--bg-elevated)', padding: '3rem', borderRadius: 'var(--border-radius-lg)', border: '1px solid var(--border-color)' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '1rem', marginBottom: '2rem' }}>
                            <div className="icon-badge">
                                <Lock className="text-accent" size={28} />
                            </div>
                            <h3 style={{ margin: 0 }}>Payment Details</h3>
                        </div>

                        <form style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="invoice" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Invoice or Quote Number</label>
                                <input type="text" id="invoice" style={{ padding: '0.8rem 1rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }} placeholder="#HW-10023" />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="amount" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Payment Amount ($)</label>
                                <input type="number" id="amount" style={{ padding: '0.8rem 1rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }} placeholder="500.00" />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label htmlFor="name" style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Name on Card</label>
                                <input type="text" id="name" style={{ padding: '0.8rem 1rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-primary)' }} />
                            </div>

                            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                                <label style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Card Details</label>
                                {/* Stripe Element Placeholder */}
                                <div style={{ padding: '0.8rem 1rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-color)', color: 'var(--text-muted)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                                    [Stripe Credit Card Input Field]
                                </div>
                            </div>

                            <button type="button" className="btn btn-primary" style={{ marginTop: '1.5rem', width: '100%', fontSize: '1.1rem', padding: '1rem' }}>
                                Process Secure Payment
                            </button>
                        </form>
                    </div>

                    {/* Info Sidebar */}
                    <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>

                        <div style={{ backgroundColor: 'var(--accent-glow)', border: '1px solid rgba(245, 196, 0, 0.3)', padding: '2rem', borderRadius: 'var(--border-radius)', borderLeft: '4px solid var(--accent-primary)' }}>
                            <h4 style={{ color: 'var(--accent-primary)', marginBottom: '0.5rem' }}>Scheduling Deposits</h4>
                            <p style={{ color: 'var(--text-primary)', fontSize: '0.95rem', margin: 0 }}>
                                A standard scheduling deposit of $500 is required to dispatch a mobile rig or begin custom fabrication. This deposit is fully applied to your final invoice.
                            </p>
                        </div>

                        <div style={{ padding: '2rem', borderRadius: 'var(--border-radius)', border: '1px solid var(--border-color)', backgroundColor: 'var(--bg-elevated)' }}>
                            <h4 style={{ marginBottom: '1.5rem' }}>Payment Policies</h4>
                            <ul style={{ listStyle: 'none', padding: 0 }}>
                                {[
                                    'All transactions are securely encrypted via Stripe.',
                                    'Final invoices are due immediately upon project completion.',
                                    'We accept all major credit cards and commercial accounts.',
                                    'Deposits for custom materials are non-refundable once materials are cut.'
                                ].map((item, i) => (
                                    <li key={i} style={{ display: 'flex', alignItems: 'start', gap: '0.8rem', marginBottom: '1rem', color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                                        <CheckCircle2 size={16} className="text-accent" style={{ flexShrink: 0, marginTop: '4px' }} /> {item}
                                    </li>
                                ))}
                            </ul>
                        </div>

                    </div>
                </div>
            </section>
        </div>
    );
}
