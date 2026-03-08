import Image from 'next/image';

const images = [
    { src: '/images/register_hero.png', alt: 'Night Track' },
    { src: '/images/hamilton_car.png', alt: 'W11 In Action' },
    { src: '/images/hamilton_portrait.png', alt: 'Portrait' },
    { src: '/images/signin_hero.png', alt: 'Garage Setup' },
    { src: '/images/engineering_schematic.png', alt: 'W11 Schematic' },
    { src: '/images/f1_drivers.png', alt: 'The Grid' },
    { src: '/images/hamilton_car.png', alt: 'Race Day' },
    { src: '/images/register_hero.png', alt: 'Neon Lights' },
    { src: '/images/hamilton_portrait.png', alt: 'Focus' },
    { src: '/images/f1_drivers.png', alt: 'Action' }
];

export default function Gallery() {
    return (
        <div className="container">
            <div className="feature-header animate-fade-in">
                <h1 className="title-glow">The Gallery</h1>
                <p className="text-muted">A curated collection capturing the essence of Sir Lewis Hamilton.</p>
            </div>

            <div className="gallery-grid animate-fade-in">
                {images.map((img, idx) => (
                    <div key={idx} className="gallery-item glass-panel">
                        <Image
                            src={img.src}
                            alt={img.alt}
                            fill
                            style={{ objectFit: 'cover' }}
                        />
                        <div className="gallery-overlay">
                            {img.alt}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
