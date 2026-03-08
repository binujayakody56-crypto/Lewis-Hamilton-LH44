import Image from 'next/image';
import Link from 'next/link';

export default function Cars() {
    return (
        <div className="container">
            <div className="feature-header animate-fade-in">
                <h1 className="title-glow">The Machines</h1>
                <p className="text-muted">Exploring the legendary #44 race cars.</p>
            </div>

            <div className="feature-image-container animate-fade-in">
                <Image
                    src="/images/hamilton_car.png"
                    alt="Lewis Hamilton F1 Car"
                    fill
                    style={{ objectFit: 'cover', objectPosition: 'center' }}
                />
            </div>

            <div className="content-section glass-panel" style={{ padding: '3rem' }}>
                <h2>Engineering Excellence</h2>
                <p>Throughout his career, Lewis has driven some of the most dominant cars in F1 history. The synergy between his driving style and the engineering perfection of his teams has resulted in unprecedented success.</p>

                <br />
                <h2>The W11 EQ Performance</h2>
                <p>Widely regarded as one of the fastest Formula 1 cars ever built, the 2020 W11 allowed Lewis to equal Michael Schumacher's record of 7 World Championships. Its iconic black livery stood as a powerful statement for diversity.</p>

                <div style={{ marginTop: '2rem', textAlign: 'center' }}>
                    <Link href="/engineering" className="btn-outline">View Engineering Specs</Link>
                </div>
            </div>
        </div>
    );
}
