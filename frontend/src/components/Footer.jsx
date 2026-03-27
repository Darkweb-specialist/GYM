import { Link } from 'react-router-dom';
import { Dumbbell } from 'lucide-react';

const Footer = () => {
  return (
    <footer style={{ background: 'var(--bg-card)', padding: '4rem 0 2rem', borderTop: '1px solid var(--border-color)', marginTop: 'auto' }}>
      <div className="container" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem' }}>
        <div>
          <Link to="/" style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', fontSize: '1.5rem', fontWeight: 800, color: 'white', marginBottom: '1rem' }}>
            <Dumbbell className="text-primary" size={32} />
            <span>FLEX<span className="text-primary">GYM</span></span>
          </Link>
          <p style={{ color: 'var(--text-muted)' }}>
            Elevate your fitness journey with our modern gym management system. Experience the best in class workouts designed for you.
          </p>
        </div>
        
        <div>
          <h3 style={{ marginBottom: '1rem' }}>Quick Links</h3>
          <ul style={{ listStyle: 'none', display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
            <li><Link to="/about" style={{ color: 'var(--text-muted)' }}>About Us</Link></li>
            <li><Link to="/plans" style={{ color: 'var(--text-muted)' }}>Membership Plans</Link></li>
            <li><Link to="/contact" style={{ color: 'var(--text-muted)' }}>Contact</Link></li>
          </ul>
        </div>

        <div>
          <h3 style={{ marginBottom: '1rem' }}>Follow Us</h3>
          <div style={{ display: 'flex', gap: '1rem' }}>
            <a href="#" style={{ color: 'var(--text-muted)' }}>Instagram</a>
            <a href="#" style={{ color: 'var(--text-muted)' }}>Facebook</a>
            <a href="#" style={{ color: 'var(--text-muted)' }}>Twitter</a>
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', padding: '2rem 0 0', marginTop: '2rem', borderTop: '1px solid var(--border-color)', color: 'var(--text-muted)' }}>
        <p>&copy; {new Date().getFullYear()} Flex Gym Management System. All rights reserved.</p>
      </div>
    </footer>
  );
};

export default Footer;
