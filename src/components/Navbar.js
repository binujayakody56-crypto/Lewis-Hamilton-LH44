import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className="navbar glass-panel">
      <div className="container nav-container">
        <Link href="/" className="logo title-glow">
          LH<span>44</span>
        </Link>
        <div className="nav-links">
          <Link href="/about">About</Link>
          <Link href="/cars">Cars</Link>
          <Link href="/engineering">Engineering</Link>
          <Link href="/drivers">Drivers</Link>
          <Link href="/teams">Teams</Link>
          <Link href="/gallery">Gallery</Link>
        </div>
        <div className="nav-auth">
          <Link href="/signin" className="btn-outline">Sign In</Link>
          <Link href="/register" className="btn-primary">Register</Link>
        </div>
      </div>
    </nav>
  );
}
