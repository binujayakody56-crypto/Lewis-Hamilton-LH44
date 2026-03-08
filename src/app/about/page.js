import Image from 'next/image';

export default function About() {
    return (
        <div className="container">
            <div className="feature-header animate-fade-in">
                <h1 className="title-glow">About Sir Lewis Hamilton</h1>
                <p className="text-muted">A biographical look at the 7-time World Champion.</p>
            </div>

            <div className="feature-image-container animate-fade-in">
                <Image
                    src="/images/hamilton_portrait.png"
                    alt="Lewis Hamilton Portrait"
                    fill
                    style={{ objectFit: 'cover', objectPosition: 'center top' }}
                    priority
                />
            </div>

            <div className="content-section glass-panel" style={{ padding: '3rem' }}>
                <h2>The Boy from Stevenage</h2>
                <p>From humble beginnings pursuing karting championships, Lewis Hamilton's rise to the pinnacle of motorsport is a testament to raw talent, unwavering dedication, and the belief that anything is possible. Knighted for his services to motorsports, Sir Lewis continues to redefine what it means to be a Formula 1 driver.</p>

                <br />
                <h2>Breaking Records</h2>
                <p>Holding the record for the most wins, pole positions, and podium finishes in Formula 1 history, Lewis has cemented his legacy. With 7 World Drivers' Championship titles, he stands tied with Michael Schumacher, dominating the turbo-hybrid era.</p>

                <br />
                <h2>Mission 44</h2>
                <p>Off the track, Hamilton is a passionate advocate for diversity and inclusion. His foundations, including Mission 44, strive to empower young people from underrepresented groups to succeed in STEM, motorsports, and creative industries.</p>
            </div>
        </div>
    );
}
