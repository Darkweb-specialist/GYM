import { useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Check } from 'lucide-react';
import './Plans.css';

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchPlans = async () => {
      try {
        const { data } = await axios.get('http://localhost:5000/api/user/plans');
        // If empty add fallback or just use what backend provides
        setPlans(data);
      } catch (error) {
        console.error('Failed to load plans', error);
      } finally {
        setLoading(false);
      }
    };
    fetchPlans();
  }, []);

  const handleJoin = async (planId) => {
    if (!user) {
      navigate('/login');
      return;
    }
    
    try {
      const config = {
        headers: {
          Authorization: `Bearer ${user.token}`
        }
      };
      await axios.post('http://localhost:5000/api/user/join-plan', { planId }, config);
      alert('Successfully joined the plan!');
      navigate(user.role === 'admin' ? '/admin-dashboard' : '/user-dashboard');
    } catch (error) {
      alert(error.response?.data?.message || 'Failed to join plan');
    }
  };

  return (
    <div className="plans-page">
      <div className="container" style={{ padding: '4rem 2rem' }}>
        <div className="section-title">
          <h2>MEMBERSHIP <span className="text-primary">PLANS</span></h2>
          <p>Choose the perfect plan to match your fitness goals. Upgrade, downgrade, or cancel anytime.</p>
        </div>

        {loading ? (
          <div className="text-center"><p>Loading plans...</p></div>
        ) : plans.length === 0 ? (
          <div className="text-center">
            <p>No plans available at the moment.</p>
          </div>
        ) : (
          <div className="plans-grid">
            {plans.map((plan, index) => (
              <div className={`card plan-card animate-fade-in ${index === 1 ? 'popular-plan' : ''}`} key={plan._id} style={{ animationDelay: `${index * 0.1}s` }}>
                {index === 1 && <div className="popular-badge">Most Popular</div>}
                
                <div className="plan-header text-center">
                  <h3>{plan.name}</h3>
                  <div className="plan-price">
                    <span className="currency">$</span>
                    <span className="amount">{plan.price}</span>
                    <span className="period">/{plan.durationMonths}mo</span>
                  </div>
                  <p className="plan-desc">{plan.description}</p>
                </div>

                <ul className="plan-features">
                  {plan.features.map((feature, idx) => (
                    <li key={idx}><Check className="text-primary mr-2" size={20} style={{ marginRight: '10px' }} /> {feature}</li>
                  ))}
                </ul>

                <button 
                  className={`btn w-100 ${index === 1 ? 'btn-primary' : 'btn-outline'}`}
                  style={{ marginTop: 'auto' }}
                  onClick={() => handleJoin(plan._id)}
                >
                  Choose Plan
                </button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Plans;
