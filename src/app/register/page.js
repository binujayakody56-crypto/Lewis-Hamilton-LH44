import Image from 'next/image';
import Link from 'next/link';

export default function Register() {
    return (
        <div className="auth-page">
            <div className="auth-bg">
                <Image src="/images/register_hero.png" alt="F1 Track Night" fill style={{ objectFit: 'cover' }} priority />
                <div className="auth-overlay"></div>
            </div>

            <div className="auth-container container">
                <div className="auth-card glass-panel animate-fade-in">
                    <h2 className="title-glow">Join the Team</h2>
                    <p className="text-muted text-center">Gain exclusive access to the LH44 fan club.</p>

                    <form className="auth-form">
                        <div className="form-group">
                            <label>Full Name</label>
                            <input type="text" placeholder="Sir Lewis" required />
                        </div>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input type="email" placeholder="44@example.com" required />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input type="password" placeholder="••••••••" required />
                        </div>
                        <button type="submit" className="btn-primary w-100">Register</button>
                    </form>

                    <div className="auth-links text-center mt-3">
                        <p className="text-muted">Already a member? <Link href="/signin" className="text-primary hover-glow">Sign In</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
