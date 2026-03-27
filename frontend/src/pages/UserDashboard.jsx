import { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { User, Calendar, Activity, Clock } from 'lucide-react';
import './Dashboard.css';

const UserDashboard = () => {
  const [profile, setProfile] = useState(null);
  const [memberships, setMemberships] = useState([]);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        
        const [profileRes, membershipsRes] = await Promise.all([
          axios.get('http://localhost:5000/api/user/profile', config),
          axios.get('http://localhost:5000/api/user/memberships', config)
        ]);

        setProfile(profileRes.data);
        setMemberships(membershipsRes.data);
      } catch (error) {
        console.error('Error fetching dashboard data', error);
      } finally {
        setLoading(false);
      }
    };

    if (user) {
      fetchData();
    }
  }, [user]);

  if (loading) return <div className="container text-center" style={{ padding: '4rem 0' }}>Loading Dashboard...</div>;

  const activeMembership = memberships.find(m => m.status === 'active' && new Date(m.endDate) > new Date());

  return (
    <div className="dashboard container">
      <div className="dashboard-header animate-fade-in">
        <h2>USER <span className="text-primary">DASHBOARD</span></h2>
        <p>Welcome back, {profile?.name}</p>
      </div>

      <div className="dashboard-grid">
        {/* Profile Card */}
        <div className="card dashboard-card">
          <div className="card-header">
            <User className="text-primary mr-2" /> <h3>Profile Info</h3>
          </div>
          <div className="card-body">
            <p><strong>Name:</strong> {profile?.name}</p>
            <p><strong>Email:</strong> {profile?.email}</p>
            <p><strong>Joined:</strong> {new Date(profile?.createdAt).toLocaleDateString()}</p>
          </div>
        </div>

        {/* Status Card */}
        <div className="card dashboard-card">
          <div className="card-header">
            <Activity className="text-primary mr-2" /> <h3>Membership Status</h3>
          </div>
          <div className="card-body">
            {activeMembership ? (
              <>
                <div className="status-badge active">Active</div>
                <p><strong>Plan:</strong> {activeMembership.plan.name}</p>
                <p><strong>Expires:</strong> {new Date(activeMembership.endDate).toLocaleDateString()}</p>
              </>
            ) : (
              <>
                <div className="status-badge expired">No Active Plan</div>
                <p>You don't have an active membership.</p>
                <a href="/plans" className="btn btn-primary" style={{ marginTop: '1rem' }}>View Plans</a>
              </>
            )}
          </div>
        </div>

        {/* Schedule Card (Mock) */}
        <div className="card dashboard-card">
          <div className="card-header">
            <Calendar className="text-primary mr-2" /> <h3>Next Workout</h3>
          </div>
          <div className="card-body text-center">
            <Clock size={48} className="text-muted" style={{ marginBottom: '1rem' }} />
            <p>Schedule your next session to stay on track!</p>
          </div>
        </div>
      </div>

      {/* History Table */}
      <div className="card dashboard-table-card animate-fade-in" style={{ animationDelay: '0.2s' }}>
        <h3>Membership History</h3>
        <div className="table-responsive">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Plan Name</th>
                <th>Start Date</th>
                <th>End Date</th>
                <th>Amount Paid</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {memberships.length > 0 ? memberships.map(m => (
                <tr key={m._id}>
                  <td>{m.plan?.name || 'Unknown'}</td>
                  <td>{new Date(m.startDate).toLocaleDateString()}</td>
                  <td>{new Date(m.endDate).toLocaleDateString()}</td>
                  <td>${m.amountPaid}</td>
                  <td>
                    <span className={`status-text ${m.status}`}>
                      {m.status.toUpperCase()}
                    </span>
                  </td>
                </tr>
              )) : (
                <tr>
                  <td colSpan="5" className="text-center text-muted">No history found.</td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default UserDashboard;
