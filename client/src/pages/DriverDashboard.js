import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { tripService } from '../services/api';

const DriverDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('overview');
  const [trips, setTrips] = useState([]);
  const [stats, setStats] = useState({
    totalTrips: 0,
    completedTrips: 0,
    activeTrips: 0,
    totalEarnings: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDriverStats();
  }, []);

  const fetchDriverStats = async () => {
    try {
      // Fetch driver's trips
      const tripsResponse = await tripService.getTripsByDriver();
      setTrips(tripsResponse.data.trips || []);

      // Calculate stats
      const completed = tripsResponse.data.trips?.filter(t => t.status === 'completed').length || 0;
      const active = tripsResponse.data.trips?.filter(t => t.status === 'active').length || 0;

      setStats({
        totalTrips: tripsResponse.data.trips?.length || 0,
        completedTrips: completed,
        activeTrips: active,
        totalEarnings: (tripsResponse.data.trips || []).reduce((sum, trip) => sum + (trip.earnings || 0), 0),
      });
    } catch (error) {
      console.error('Failed to fetch driver stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex min-h-screen bg-gray-900 text-white">
      {/* Sidebar */}
      <div className="w-56 bg-gray-800 border-r border-gray-700 p-6 flex flex-col">
        <div className="mb-8">
          <h1 className="text-cyan-400 text-lg font-bold">DRIVER HUB</h1>
          <p className="text-gray-400 text-xs mt-1">Delivery Management</p>
          <p className="text-gray-500 text-xs mt-3 leading-relaxed">
            Track your trips, manage expenses, and monitor your performance metrics in real-time.
          </p>
        </div>

        <nav className="space-y-2 flex-1 mb-8">
          <button
            onClick={() => setActiveTab('overview')}
            className={`w-full text-left px-4 py-2 rounded font-semibold transition ${
              activeTab === 'overview'
                ? 'bg-cyan-500 text-gray-900'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => setActiveTab('trips')}
            className={`w-full text-left px-4 py-2 rounded font-semibold transition ${
              activeTab === 'trips'
                ? 'bg-cyan-500 text-gray-900'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            My Trips
          </button>
          <button
            onClick={() => setActiveTab('expenses')}
            className={`w-full text-left px-4 py-2 rounded font-semibold transition ${
              activeTab === 'expenses'
                ? 'bg-cyan-500 text-gray-900'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            Expenses
          </button>
          <button
            onClick={() => setActiveTab('performance')}
            className={`w-full text-left px-4 py-2 rounded font-semibold transition ${
              activeTab === 'performance'
                ? 'bg-cyan-500 text-gray-900'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            Performance
          </button>
        </nav>

        <div className="space-y-3 text-xs">
          <div className="bg-gray-700 rounded-lg p-3">
            <h3 className="text-gray-400 font-semibold uppercase text-xs mb-2">ACTIVE TRIPS</h3>
            <p className="text-2xl font-bold">{stats.activeTrips}</p>
            <p className="text-gray-500 text-xs">In-progress deliveries</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-3">
            <h3 className="text-gray-400 font-semibold uppercase text-xs mb-2">EARNINGS</h3>
            <p className="text-2xl font-bold">₹{stats.totalEarnings.toFixed(0)}</p>
            <p className="text-gray-500 text-xs">Total earnings</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-3">
            <h3 className="text-gray-400 font-semibold uppercase text-xs mb-2">COMPLETED</h3>
            <p className="text-2xl font-bold">{stats.completedTrips}</p>
            <p className="text-gray-500 text-xs">Completed trips</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-gray-800 border-b border-gray-700 px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Driver Dashboard</h1>
          <div className="flex items-center gap-4">
            <span className="text-cyan-400">{user?.firstName} {user?.lastName}</span>
            <span className="px-3 py-1 bg-gray-700 rounded text-gray-300 font-semibold text-sm">Driver</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded font-semibold transition"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-1 overflow-auto p-8">
          {loading ? (
            <div className="text-center py-8">Loading...</div>
          ) : activeTab === 'overview' ? (
            <div>
              <h2 className="text-3xl font-bold mb-8">Dashboard Overview</h2>

              {/* Stats Grid */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                  <h3 className="text-gray-400 text-sm font-semibold mb-2">TOTAL TRIPS</h3>
                  <p className="text-3xl font-bold">{stats.totalTrips}</p>
                  <p className="text-gray-500 text-xs mt-2">All-time trips</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                  <h3 className="text-gray-400 text-sm font-semibold mb-2">ACTIVE TRIPS</h3>
                  <p className="text-3xl font-bold text-cyan-400">{stats.activeTrips}</p>
                  <p className="text-gray-500 text-xs mt-2">In-progress deliveries</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                  <h3 className="text-gray-400 text-sm font-semibold mb-2">COMPLETED</h3>
                  <p className="text-3xl font-bold">{stats.completedTrips}</p>
                  <p className="text-gray-500 text-xs mt-2">Finished deliveries</p>
                </div>
                <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                  <h3 className="text-gray-400 text-sm font-semibold mb-2">TOTAL EARNINGS</h3>
                  <p className="text-3xl font-bold text-green-400">₹{stats.totalEarnings.toFixed(0)}</p>
                  <p className="text-gray-500 text-xs mt-2">Total income</p>
                </div>
              </div>

              {/* Quick Info */}
              <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                <h3 className="text-xl font-bold mb-4">Quick Info</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-gray-400 text-sm mb-2">License Number</p>
                    <p className="text-lg font-semibold">DL-2024-{Math.floor(Math.random() * 10000)}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Vehicle Assigned</p>
                    <p className="text-lg font-semibold">Not Assigned</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Contact</p>
                    <p className="text-lg font-semibold">{user?.phone}</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Member Since</p>
                    <p className="text-lg font-semibold">2024</p>
                  </div>
                </div>
              </div>
            </div>
          ) : activeTab === 'trips' ? (
            <div>
              <h2 className="text-3xl font-bold mb-8">My Trips</h2>
              <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                {trips.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-400">No trips assigned yet.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-700">
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">TRIP ID</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">PICKUP</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">DROP</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">STATUS</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">EARNINGS</th>
                        </tr>
                      </thead>
                      <tbody>
                        {trips.map((trip) => (
                          <tr key={trip._id} className="border-b border-gray-700 hover:bg-gray-700">
                            <td className="py-3 px-4">{trip._id?.slice(-6)}</td>
                            <td className="py-3 px-4">{trip.pickupLocation}</td>
                            <td className="py-3 px-4">{trip.dropLocation}</td>
                            <td className="py-3 px-4">
                              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                trip.status === 'completed' ? 'bg-green-900 text-green-200' :
                                trip.status === 'active' ? 'bg-cyan-900 text-cyan-200' :
                                'bg-yellow-900 text-yellow-200'
                              }`}>
                                {trip.status?.charAt(0).toUpperCase() + trip.status?.slice(1)}
                              </span>
                            </td>
                            <td className="py-3 px-4 font-semibold">₹{trip.earnings || 0}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          ) : activeTab === 'expenses' ? (
            <div>
              <h2 className="text-3xl font-bold mb-8">Expenses</h2>
              <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                <div className="text-center py-8">
                  <p className="text-gray-400">No expenses recorded yet.</p>
                </div>
              </div>
            </div>
          ) : (
            <div>
              <h2 className="text-3xl font-bold mb-8">Performance Metrics</h2>
              <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Average Rating</p>
                    <p className="text-3xl font-bold text-yellow-400">4.8/5</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2">On-Time Delivery Rate</p>
                    <p className="text-3xl font-bold text-green-400">95%</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Total Miles</p>
                    <p className="text-3xl font-bold">1,250 km</p>
                  </div>
                  <div>
                    <p className="text-gray-400 text-sm mb-2">Safety Score</p>
                    <p className="text-3xl font-bold text-cyan-400">98/100</p>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default DriverDashboard;
