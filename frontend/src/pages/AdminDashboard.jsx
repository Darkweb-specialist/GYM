import { useState, useEffect, useContext } from 'react';
import { Routes, Route, Link, useNavigate, useLocation } from 'react-router-dom';
import axios from 'axios';
import { AuthContext } from '../context/AuthContext';
import { Users, BarChart, Settings, Plus, Edit, Trash2 } from 'lucide-react';
import { BarChart as RechartsBarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import './Dashboard.css';

const AdminOverview = ({ data }) => {
  const chartData = [
    { name: 'Jan', revenue: 0 },
    { name: 'Feb', revenue: 0 },
    { name: 'Mar', revenue: 0 },
    { name: 'Apr', revenue: data?.totalRevenue || 0 }, // Mock current month
    { name: 'May', revenue: 0 },
  ];

  return (
    <div className="admin-overview animate-fade-in">
      <div className="dashboard-grid">
        <div className="card dashboard-card">
          <div className="card-header"><Users className="text-primary mr-2" /> <h3>Total Members</h3></div>
          <div className="card-body">
            <h2 style={{ fontSize: '3rem', margin: 0 }}>{data?.totalMembers || 0}</h2>
          </div>
        </div>
        <div className="card dashboard-card">
          <div className="card-header"><BarChart className="text-primary mr-2" /> <h3>Total Plans</h3></div>
          <div className="card-body">
            <h2 style={{ fontSize: '3rem', margin: 0 }}>{data?.totalPlans || 0}</h2>
          </div>
        </div>
        <div className="card dashboard-card">
          <div className="card-header"><Settings className="text-primary mr-2" /> <h3>Total Revenue</h3></div>
          <div className="card-body">
            <h2 style={{ fontSize: '3rem', margin: 0 }}>${data?.totalRevenue || 0}</h2>
          </div>
        </div>
      </div>

      <div className="card mt-4 p-4">
        <h3 className="mb-4">Revenue Analytics</h3>
        <div style={{ width: '100%', height: 300 }}>
          <ResponsiveContainer>
            <RechartsBarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#2c2c36" />
              <XAxis dataKey="name" stroke="#a0a0b0" />
              <YAxis stroke="#a0a0b0" />
              <Tooltip cursor={{ fill: '#1f1f2a' }} contentStyle={{ backgroundColor: '#16161d', border: '1px solid #ff2a2a' }} />
              <Bar dataKey="revenue" fill="#ff2a2a" radius={[4, 4, 0, 0]} />
            </RechartsBarChart>
          </ResponsiveContainer>
        </div>
      </div>

      <div className="card mt-4 p-4">
        <h3 className="mb-4">Recent Memberships</h3>
        <div className="table-responsive">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {data?.recentMemberships?.map(m => (
                <tr key={m._id}>
                  <td>{m.user?.name}</td>
                  <td>{m.plan?.name}</td>
                  <td>${m.amountPaid}</td>
                  <td><span className={`status-text ${m.status}`}>{m.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ManagePlans = () => {
  const [plans, setPlans] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchPlans();
  }, []);

  const fetchPlans = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('http://localhost:5000/api/admin/plans', config);
      setPlans(data);
    } catch (e) {
      console.error(e);
    }
  };

  const handleDelete = async (id) => {
    if (window.confirm('Delete this plan?')) {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        await axios.delete(`http://localhost:5000/api/admin/plans/${id}`, config);
        fetchPlans();
      } catch (e) {
        alert('Failed to delete');
      }
    }
  };

  return (
    <div className="manage-plans animate-fade-in">
      <div className="flex-between mb-4" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
        <h3>Membership Plans</h3>
        {/* Mock Add Plan button - requires full form in ideal app */}
        <button className="btn btn-primary btn-sm" onClick={() => alert('Add Plan Modal/Page to be implemented')}><Plus size={16} className="mr-2" style={{ marginRight: '5px' }} /> Add Plan</button>
      </div>

      <div className="card dashboard-table-card">
        <div className="table-responsive">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>Name</th>
                <th>Duration (Mo)</th>
                <th>Price</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {plans.map(p => (
                <tr key={p._id}>
                  <td>{p.name}</td>
                  <td>{p.durationMonths}</td>
                  <td>${p.price}</td>
                  <td>
                    <button className="icon-btn text-muted"><Edit size={18} /></button>
                    <button className="icon-btn text-primary" onClick={() => handleDelete(p._id)} style={{ marginLeft: '10px' }}><Trash2 size={18} /></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ManageUsers = () => {
  const [memberships, setMemberships] = useState([]);
  const { user } = useContext(AuthContext);

  useEffect(() => {
    fetchMembers();
  }, []);

  const fetchMembers = async () => {
    try {
      const config = { headers: { Authorization: `Bearer ${user.token}` } };
      const { data } = await axios.get('http://localhost:5000/api/admin/memberships', config);
      setMemberships(data);
    } catch (e) {
      console.error(e);
    }
  };

  return (
    <div className="manage-users animate-fade-in">
      <h3 className="mb-4">User Memberships</h3>
      <div className="card dashboard-table-card">
        <div className="table-responsive">
          <table className="dashboard-table">
            <thead>
              <tr>
                <th>User</th>
                <th>Email</th>
                <th>Plan</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {memberships.map(m => (
                <tr key={m._id}>
                  <td>{m.user?.name}</td>
                  <td>{m.user?.email}</td>
                  <td>{m.plan?.name}</td>
                  <td><span className={`status-text ${m.status}`}>{m.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const AdminDashboard = () => {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (user?.role !== 'admin') {
      navigate('/');
      return;
    }

    const fetchDashData = async () => {
      try {
        const config = { headers: { Authorization: `Bearer ${user.token}` } };
        const res = await axios.get('http://localhost:5000/api/admin/dashboard', config);
        setData(res.data);
      } catch (error) {
        console.error('Error fetching admin data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashData();
  }, [user, navigate]);

  if (loading) return <div className="container text-center" style={{ padding: '4rem 0' }}>Loading Admin Dashboard...</div>;

  const currentPath = location.pathname.split('/').pop();

  return (
    <div className="admin-layout container">
      <div className="admin-sidebar card">
        <h3 className="sidebar-title">ADMIN PANEL</h3>
        <ul className="sidebar-menu">
          <li>
            <Link to="/admin-dashboard" className={currentPath === 'admin-dashboard' ? 'active' : ''}>Overview</Link>
          </li>
          <li>
            <Link to="/admin-dashboard/plans" className={currentPath === 'plans' ? 'active' : ''}>Manage Plans</Link>
          </li>
          <li>
            <Link to="/admin-dashboard/users" className={currentPath === 'users' ? 'active' : ''}>Memberships</Link>
          </li>
        </ul>
      </div>

      <div className="admin-content">
        <Routes>
          <Route path="/" element={<AdminOverview data={data} />} />
          <Route path="/plans" element={<ManagePlans />} />
          <Route path="/users" element={<ManageUsers />} />
        </Routes>
      </div>
    </div>
  );
};

export default AdminDashboard;
