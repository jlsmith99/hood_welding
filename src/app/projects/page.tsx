export default function Projects() {
    return (
        <div style={{ paddingBottom: '6rem' }}>
            <section className="section" style={{ backgroundColor: 'var(--bg-elevated)', borderBottom: '1px solid var(--border-color)', paddingTop: '6rem' }}>
                <div className="container text-center">
                    <h1 style={{ marginBottom: '1rem', fontSize: 'clamp(2.5rem, 5vw, 3.5rem)' }}>Our <span className="text-accent">Work</span></h1>
                    <p style={{ maxWidth: '600px', margin: '0 auto', fontSize: '1.2rem' }}>
                        A gallery of our recent welding, fabrication, and structural repair projects across Las Vegas.
                    </p>
                </div>
            </section>

            <section className="section container">
                <div style={{
                    display: 'grid',
                    gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
                    gap: '2rem'
                }}>
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} style={{
                            backgroundColor: 'var(--bg-elevated)',
                            height: '250px',
                            borderRadius: 'var(--border-radius)',
                            border: '1px solid var(--border-color)',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            color: 'var(--text-muted)'
                        }}>
                            [Project Image #{i}]
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
}
