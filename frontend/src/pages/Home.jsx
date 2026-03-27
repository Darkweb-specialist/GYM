import { Link } from 'react-router-dom';
import { ArrowRight, Activity, Users, Calendar } from 'lucide-react';
import './Home.css';

const Home = () => {
  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-content animate-fade-in">
          <h1>TRANSFORM YOUR <span className="text-primary">BODY</span><br/> TRANSFORM YOUR <span className="text-primary">LIFE</span></h1>
          <p>Join the ultimate fitness revolution. Get access to premium equipment, expert trainers, and personalized workout plans.</p>
          <div className="hero-buttons">
            <Link to="/plans" className="btn btn-primary hero-btn">
              Get Started <ArrowRight size={20} style={{ marginLeft: '10px' }} />
            </Link>
            <Link to="/about" className="btn btn-outline hero-btn">
              Learn More
            </Link>
          </div>
        </div>
        <div className="hero-overlay"></div>
      </section>

      {/* Features Section */}
      <section className="features container">
        <div className="section-title">
          <h2>WHY CHOOSE <span className="text-primary">US?</span></h2>
          <p>We provide everything you need to reach your fitness goals efficiently and safely.</p>
        </div>

        <div className="features-grid">
          <div className="card feature-card text-center">
            <Activity className="text-primary feature-icon" size={48} />
            <h3>Modern Equipment</h3>
            <p>Access state-of-the-art machines and free weights designed for every level of fitness.</p>
          </div>
          
          <div className="card feature-card text-center">
            <Users className="text-primary feature-icon" size={48} />
            <h3>Expert Trainers</h3>
            <p>Work with certified professionals who will guide you and keep you motivated.</p>
          </div>
          
          <div className="card feature-card text-center">
            <Calendar className="text-primary feature-icon" size={48} />
            <h3>Flexible Plans</h3>
            <p>Choose from a variety of membership plans that fit your lifestyle and budget.</p>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section text-center">
        <div className="container">
          <h2>READY TO START YOUR JOURNEY?</h2>
          <p>Join today and get your first week absolutely free. No commitment required.</p>
          <Link to="/register" className="btn btn-primary cta-btn">
            Join Now
          </Link>
        </div>
      </section>
    </div>
  );
};

export default Home;
