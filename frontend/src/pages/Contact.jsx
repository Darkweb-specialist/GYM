import { Mail, Phone, MapPin } from 'lucide-react';

const Contact = () => {
  return (
    <div className="container" style={{ padding: '6rem 2rem', minHeight: 'calc(100vh - 80px)' }}>
      <div className="section-title animate-fade-in">
        <h2>GET IN <span className="text-primary">TOUCH</span></h2>
        <p>Have questions about memberships or our facilities? Drop us a message and our team will get back to you.</p>
      </div>

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '4rem', maxWidth: '1000px', margin: '0 auto' }}>
        <div className="card animate-fade-in" style={{ animationDelay: '0.2s', padding: '3rem' }}>
          <h3 style={{ marginBottom: '2rem', fontSize: '1.5rem' }}>Send Us A Message</h3>
          <form onSubmit={(e) => { e.preventDefault(); alert('Message sent!'); }}>
            <div className="input-group">
              <label>Name</label>
              <input type="text" placeholder="Your Name" required />
            </div>
            <div className="input-group">
              <label>Email</label>
              <input type="email" placeholder="Your Email" required />
            </div>
            <div className="input-group">
              <label>Message</label>
              <textarea placeholder="How can we help you?" rows="5" required></textarea>
            </div>
            <button className="btn btn-primary w-100" type="submit" style={{ width: '100%' }}>Send Message</button>
          </form>
        </div>

        <div className="animate-fade-in" style={{ animationDelay: '0.4s', display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem' }}>
            <div style={{ background: 'rgba(255, 42, 42, 0.1)', padding: '1rem', borderRadius: '50%' }}>
              <MapPin className="text-primary" size={32} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>Location</h4>
              <p className="text-muted">123 Fitness Avenue<br/>Mumbai, MU 400001</p>
            </div>
          </div>
          
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem' }}>
            <div style={{ background: 'rgba(255, 42, 42, 0.1)', padding: '1rem', borderRadius: '50%' }}>
              <Phone className="text-primary" size={32} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>Phone</h4>
              <p className="text-muted">+91 7800005840<br/>Mon-Sun: 6am - 11pm</p>
            </div>
          </div>
          
          <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', padding: '2rem' }}>
            <div style={{ background: 'rgba(255, 42, 42, 0.1)', padding: '1rem', borderRadius: '50%' }}>
              <Mail className="text-primary" size={32} />
            </div>
            <div>
              <h4 style={{ fontSize: '1.2rem', marginBottom: '0.25rem' }}>Email</h4>
              <p className="text-muted">support@flexgym.com<br/>info@flexgym.com</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
