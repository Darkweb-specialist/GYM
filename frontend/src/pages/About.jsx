import { Link } from 'react-router-dom';
import { Target, Award, Shield, ArrowRight } from 'lucide-react';

const About = () => {
  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero" style={{ 
        background: 'linear-gradient(rgba(11, 11, 15, 0.9), rgba(11, 11, 15, 0.9)), url("https://images.unsplash.com/photo-1540497077202-7c8a3999166f?q=80&w=2070&auto=format&fit=crop") center/cover', 
        padding: '8rem 0', 
        textAlign: 'center',
        borderBottom: '1px solid var(--border-color)'
      }}>
        <div className="container animate-fade-in">
          <h1 style={{ fontSize: '3.5rem', marginBottom: '1.5rem' }}>ABOUT <span className="text-primary">FLEX GYM</span></h1>
          <p style={{ fontSize: '1.2rem', color: 'var(--text-muted)', maxWidth: '700px', margin: '0 auto' }}>
            We're more than just a gym. We're a community dedicated to helping you achieve your ultimate fitness potential through expert guidance, cutting-edge equipment, and an unwavering commitment to your success.
          </p>
        </div>
      </section>

      {/* Values Section */}
      <section className="container" style={{ padding: '6rem 2rem' }}>
        <div className="section-title">
          <h2>OUR CORE <span className="text-primary">VALUES</span></h2>
          <p>What drives us every single day to provide the best fitness experience.</p>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '3rem' }}>
          <div className="card text-center animate-fade-in" style={{ padding: '3rem 2rem' }}>
            <Target className="text-primary mx-auto" size={48} style={{ marginBottom: '1.5rem', margin: '0 auto' }} />
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Commitment</h3>
            <p className="text-muted">We are fully committed to your fitness journey, providing the tools and support needed for radical transformation.</p>
          </div>
          
          <div className="card text-center animate-fade-in" style={{ padding: '3rem 2rem', animationDelay: '0.2s' }}>
            <Award className="text-primary mx-auto" size={48} style={{ marginBottom: '1.5rem', margin: '0 auto' }} />
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Excellence</h3>
            <p className="text-muted">From our facilities to our personal trainers, we maintain the highest standards of excellence in everything we do.</p>
          </div>
          
          <div className="card text-center animate-fade-in" style={{ padding: '3rem 2rem', animationDelay: '0.4s' }}>
            <Shield className="text-primary mx-auto" size={48} style={{ marginBottom: '1.5rem', margin: '0 auto' }} />
            <h3 style={{ marginBottom: '1rem', fontSize: '1.5rem' }}>Safety</h3>
            <p className="text-muted">A secure and hygienic environment is our priority, ensuring you can focus completely on your workouts.</p>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section style={{ background: 'var(--bg-card)', padding: '5rem 0', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', textAlign: 'center' }}>
        <div className="container">
          <h2 style={{ fontSize: '2.5rem', marginBottom: '1.5rem' }}>BECOME PART OF <span className="text-primary">OUR COMMUNITY</span></h2>
          <p style={{ fontSize: '1.1rem', color: 'var(--text-muted)', marginBottom: '2.5rem', maxWidth: '600px', margin: '0 auto 2.5rem' }}>
            Take the first step towards a healthier, stronger you. Join Flex Gym today.
          </p>
          <Link to="/plans" className="btn btn-primary" style={{ padding: '1rem 2.5rem', fontSize: '1.1rem' }}>
            View Plans <ArrowRight size={20} style={{ marginLeft: '10px' }} />
          </Link>
        </div>
      </section>
    </div>
  );
};

export default About;
