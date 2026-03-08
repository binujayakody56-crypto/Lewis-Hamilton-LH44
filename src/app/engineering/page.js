import Image from 'next/image';

export default function Engineering() {
    return (
        <div className="container">
            <div className="feature-header animate-fade-in">
                <h1 className="title-glow">Precision Engineering</h1>
                <p className="text-muted">The technical mastery behind a Formula 1 car.</p>
            </div>

            <div className="feature-image-container animate-fade-in" style={{ height: '600px' }}>
                <Image
                    src="/images/engineering_schematic.png"
                    alt="F1 Engineering Schematic"
                    fill
                    style={{ objectFit: 'contain', backgroundColor: '#050505' }}
                />
            </div>

            <div className="grid-3">
                <div className="card glass-panel">
                    <h3>Aerodynamics</h3>
                    <p className="text-muted">Precision crafted wings and underbody tunnels generate immense downforce, allowing cornering at 5G+ lateral forces.</p>
                </div>
                <div className="card glass-panel">
                    <h3>Power Unit</h3>
                    <p className="text-muted">1.6L V6 Turbo Hybrid engines producing over 1000 horsepower, with extraordinary thermal efficiency.</p>
                </div>
                <div className="card glass-panel">
                    <h3>Telemetry</h3>
                    <p className="text-muted">Hundreds of sensors stream live data from the car to the pit wall, analyzing tire degradation, temps, and optimal performance windows.</p>
                </div>
            </div>
        </div>
    );
}
