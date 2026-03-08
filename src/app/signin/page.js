import Image from 'next/image';
import Link from 'next/link';

export default function SignIn() {
    return (
        <div className="auth-page">
            <div className="auth-bg">
                <Image src="/images/signin_hero.png" alt="F1 Garage" fill style={{ objectFit: 'cover' }} priority />
                <div className="auth-overlay"></div>
            </div>

            <div className="auth-container container">
                <div className="auth-card glass-panel animate-fade-in">
                    <h2 className="title-glow">Welcome Back</h2>
                    <p className="text-muted text-center">Enter the paddock.</p>

                    <form className="auth-form">
                        <div className="form-group">
                            <label>Email Address</label>
                            <input type="email" placeholder="44@example.com" required />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input type="password" placeholder="••••••••" required />
                        </div>
                        <div className="form-options">
                            <label className="checkbox-label text-muted">
                                <input type="checkbox" /> Remember me
                            </label>
                            <a href="#" className="forgot-password text-muted">Forgot password?</a>
                        </div>
                        <button type="submit" className="btn-primary w-100">Sign In</button>
                    </form>

                    <div className="auth-links text-center mt-3">
                        <p className="text-muted">New here? <Link href="/register" className="text-primary hover-glow">Join the Team</Link></p>
                    </div>
                </div>
            </div>
        </div>
    );
}
