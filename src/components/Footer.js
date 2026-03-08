import Link from 'next/link';

export default function Footer() {
    return (
        <footer className="footer">
            <div className="container footer-content">
                <div className="footer-brand">
                    <h2 className="title-glow">LH<span>44</span></h2>
                    <p className="text-muted">The ultimate fan experience dedicated to Sir Lewis Hamilton and the world of Formula 1.</p>
                </div>
                <div className="footer-links">
                    <h3>Quick Links</h3>
                    <ul>
                        <li><Link href="/about">About LH44</Link></li>
                        <li><Link href="/gallery">Gallery</Link></li>
                        <li><Link href="/engineering">Engineering</Link></li>
                    </ul>
                </div>
                <div className="footer-social">
                    <h3>Connect</h3>
                    <div className="social-icons">
                        <a href="#" className="text-muted">Twitter</a>
                        <a href="#" className="text-muted">Instagram</a>
                    </div>
                </div>
            </div>
            <div className="footer-bottom text-muted">
                <p>&copy; {new Date().getFullYear()} LH44 Fan Site. Built with Next.js.</p>
            </div>
        </footer>
    );
}
