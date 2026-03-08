import Image from 'next/image';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="page-wrapper">
      <section className="hero">
        <div className="hero-bg">
          <Image
            src="/images/hamilton_car.png"
            alt="Lewis Hamilton F1 Car"
            fill
            style={{ objectFit: 'cover', objectPosition: 'center' }}
            priority
          />
          <div className="hero-overlay"></div>
        </div>
        <div className="hero-content container animate-fade-in">
          <h1 className="title-glow">STILL I RISE</h1>
          <p className="hero-subtitle">Welcome to the premier fan portal for Lewis Hamilton.</p>
          <div className="hero-actions">
            <Link href="/gallery" className="btn-primary">Explore Gallery</Link>
            <Link href="/about" className="btn-outline">About LH44</Link>
          </div>
        </div>
      </section>

      <section className="highlights container">
        <h2 className="section-title title-glow">The Journey</h2>
        <div className="grid-3">
          <div className="card glass-panel">
            <h3>7 World Championships</h3>
            <p className="text-muted">A legacy of unrivaled dominance on the track.</p>
          </div>
          <div className="card glass-panel">
            <h3>100+ Wins</h3>
            <p className="text-muted">History etched in every corner, every lap.</p>
          </div>
          <div className="card glass-panel">
            <h3>Activism & Impact</h3>
            <p className="text-muted">Inspiring change beyond the circuit.</p>
          </div>
        </div>
      </section>
    </div>
  );
}
