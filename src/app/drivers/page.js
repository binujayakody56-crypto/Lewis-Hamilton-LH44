import Image from 'next/image';

export default function Drivers() {
    return (
        <div className="container">
            <div className="feature-header animate-fade-in">
                <h1 className="title-glow">F1 Drivers Grid</h1>
                <p className="text-muted">The elite group of 20 drivers competing in the pinnacle of motorsport.</p>
            </div>

            <div className="gallery-grid animate-fade-in" style={{ gridTemplateColumns: 'repeat(2, 1fr)', gap: '20px', marginBottom: '3rem' }}>
                <div className="gallery-item glass-panel" style={{ height: '400px' }}>
                    <Image src="/images/f1_drivers.png" alt="Driver Grid" fill style={{ objectFit: 'cover', objectPosition: 'top' }} />
                </div>
                <div className="gallery-item glass-panel" style={{ height: '400px' }}>
                    <Image src="/images/hamilton_portrait.png" alt="Driver Focus" fill style={{ objectFit: 'cover', objectPosition: 'center top' }} />
                </div>
                <div className="gallery-item glass-panel" style={{ height: '400px' }}>
                    <Image src="/images/signin_hero.png" alt="Garage Prep" fill style={{ objectFit: 'cover' }} />
                </div>
                <div className="gallery-item glass-panel" style={{ height: '400px' }}>
                    <Image src="/images/hamilton_car.png" alt="Car on Track" fill style={{ objectFit: 'cover' }} />
                </div>
            </div>

            <div className="content-section glass-panel" style={{ padding: '3rem' }}>
                <h2>The Grid</h2>
                <p>Being one of only 20 individuals chosen to race in Formula 1 requires superhuman reflexes, supreme fitness, and absolute dedication. Drivers endure up to 5G of lateral force while executing millisecond-perfect maneuvers at 300+ km/h.</p>
            </div>
        </div>
    );
}
