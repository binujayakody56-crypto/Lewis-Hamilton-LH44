import Image from 'next/image';

export default function Teams() {
    return (
        <div className="container">
            <div className="feature-header animate-fade-in">
                <h1 className="title-glow">F1 Constructors</h1>
                <p className="text-muted">The engineering powerhouses behind the drivers.</p>
            </div>

            <div className="feature-image-container animate-fade-in">
                <Image
                    src="/images/f1_drivers.png"
                    alt="F1 Constructors"
                    fill
                    style={{ objectFit: 'cover' }}
                />
            </div>

            <div className="grid-3 animate-fade-in" style={{ marginTop: '3rem' }}>
                <div className="card glass-panel">
                    <h3>Mercedes-AMG Petronas</h3>
                    <p className="text-muted">The team behind Lewis's most dominant championship years.</p>
                </div>
                <div className="card glass-panel">
                    <h3>Ferrari</h3>
                    <p className="text-muted">The Prancing Horse, the most historic team in Formula 1.</p>
                </div>
                <div className="card glass-panel">
                    <h3>McLaren</h3>
                    <p className="text-muted">Where it all began. The team that gave Lewis his F1 debut and first title.</p>
                </div>
            </div>
        </div>
    );
}
