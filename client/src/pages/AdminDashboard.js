import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { adminService, driverService } from '../services/api';
import Sidebar from '../components/Sidebar';

const AdminDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [drivers, setDrivers] = useState([]);
  const [showAddDriver, setShowAddDriver] = useState(false);
  const [newDriver, setNewDriver] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: ''
  });

  useEffect(() => {
    fetchStats();
    if (activeTab === 'drivers') {
      fetchDrivers();
    }
  }, [activeTab]);

  const fetchStats = async () => {
    try {
      const response = await adminService.getDashboardStats();
      setStats(response.data.stats);
    } catch (error) {
      console.error('Failed to fetch stats:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchDrivers = async () => {
    try {
      const response = await driverService.getAllDrivers();
      setDrivers(response.data.drivers);
    } catch (error) {
      console.error('Failed to fetch drivers:', error);
    }
  };

  const handleAddDriver = async (e) => {
    e.preventDefault();
    try {
      const driverData = {
        ...newDriver,
        role: 'driver'
      };
      // This would call an API endpoint to create the driver
      console.log('Adding driver:', driverData);
      setShowAddDriver(false);
      setNewDriver({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        password: ''
      });
      await fetchDrivers();
    } catch (error) {
      console.error('Failed to add driver:', error);
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-gray-900 text-white">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} />

      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-gray-800 border-b border-gray-700 px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Truck Management System</h1>
          <div className="flex items-center gap-4">
            <span className="text-cyan-400">{user?.firstName} {user?.lastName}</span>
            <span className="px-3 py-1 bg-cyan-500 rounded text-gray-900 font-semibold text-sm">Admin</span>
            <button
              onClick={handleLogout}
              className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded font-semibold transition"
            >
              Logout
            </button>
          </div>
        </div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto p-8">
          {activeTab === 'dashboard' && (
            <div>
              <h2 className="text-3xl font-bold mb-8">Admin Dashboard</h2>
              
              {loading ? (
                <div className="text-center py-8">Loading...</div>
              ) : stats ? (
                <>
                  {/* Stats Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                      <h3 className="text-gray-400 text-sm font-semibold mb-2">ORDERS</h3>
                      <p className="text-3xl font-bold">{stats.totalOrders}</p>
                      <p className="text-gray-500 text-xs mt-2">Orders visible in queue</p>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                      <h3 className="text-gray-400 text-sm font-semibold mb-2">TRUCKS</h3>
                      <p className="text-3xl font-bold">{stats.totalTrucks}</p>
                      <p className="text-gray-500 text-xs mt-2">Active fleet vehicles</p>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                      <h3 className="text-gray-400 text-sm font-semibold mb-2">DRIVERS</h3>
                      <p className="text-3xl font-bold">{stats.totalUsers - 2}</p>
                      <p className="text-gray-500 text-xs mt-2">Total drivers</p>
                    </div>
                    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                      <h3 className="text-gray-400 text-sm font-semibold mb-2">ACTIVE TRIPS</h3>
                      <p className="text-3xl font-bold">{stats.activeTrips}</p>
                      <p className="text-gray-500 text-xs mt-2">In-progress deliveries</p>
                    </div>
                  </div>

                  {/* Summary Stats */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    <div className="bg-gray-800 rounded-lg p-6 border border-gray-700">
                      <h3 className="text-cyan-400 font-semibold mb-4">Summary</h3>
                      <div className="space-y-3 text-sm">
                        <div className="flex justify-between">
                          <span>Completed Trips</span>
                          <span className="font-bold">{stats.completedTrips}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Pending Orders</span>
                          <span className="font-bold">{stats.pendingOrders}</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Total Revenue</span>
                          <span className="font-bold text-cyan-400">₹{stats.totalExpenses.toFixed(0)}</span>
                        </div>
                      </div>
                    </div>
                  </div>
                </>
              ) : null}
            </div>
          )}

          {activeTab === 'drivers' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold">Driver management</h2>
                <button
                  onClick={() => setShowAddDriver(true)}
                  className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded font-semibold transition"
                >
                  + Add Driver
                </button>
              </div>

              <p className="text-gray-400 mb-8">Create driver records, review assignments, and keep your dispatch team up to date.</p>

              {/* Add Driver Modal */}
              {showAddDriver && (
                <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
                  <div className="bg-gray-800 rounded-lg p-8 w-full max-w-md border border-gray-700">
                    <div className="flex justify-between items-center mb-6">
                      <h3 className="text-xl font-bold">Add Driver</h3>
                      <button
                        onClick={() => setShowAddDriver(false)}
                        className="text-gray-400 hover:text-white"
                      >
                        ✕
                      </button>
                    </div>
                    <p className="text-gray-400 text-sm mb-6">Create a new driver record.</p>

                    <form onSubmit={handleAddDriver} className="space-y-4">
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold mb-2">Name</label>
                          <input
                            type="text"
                            placeholder="First name"
                            value={newDriver.firstName}
                            onChange={(e) => setNewDriver({...newDriver, firstName: e.target.value})}
                            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                            required
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2">Last Name</label>
                          <input
                            type="text"
                            placeholder="Last name"
                            value={newDriver.lastName}
                            onChange={(e) => setNewDriver({...newDriver, lastName: e.target.value})}
                            className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                            required
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2">Email</label>
                        <input
                          type="email"
                          placeholder="abc@gmail.com"
                          value={newDriver.email}
                          onChange={(e) => setNewDriver({...newDriver, email: e.target.value})}
                          className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                          required
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-semibold mb-2">Phone</label>
                        <input
                          type="tel"
                          placeholder="1234567898"
                          value={newDriver.phone}
                          onChange={(e) => setNewDriver({...newDriver, phone: e.target.value})}
                          className="w-full bg-gray-700 border border-gray-600 rounded px-3 py-2 text-white focus:outline-none focus:border-cyan-500"
                          required
                        />
                      </div>

                      <div className="flex justify-end gap-4 pt-4">
                        <button
                          type="button"
                          onClick={() => setShowAddDriver(false)}
                          className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded font-semibold transition"
                        >
                          Cancel
                        </button>
                        <button
                          type="submit"
                          className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded font-semibold transition"
                        >
                          Save driver
                        </button>
                      </div>
                    </form>
                  </div>
                </div>
              )}

              {/* Drivers List */}
              <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                <p className="text-gray-400 text-sm mb-4">Drivers are loaded from the backend and refresh automatically after a new driver is added.</p>
                
                {drivers.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-400">No drivers found.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-700">
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">NAME</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">EMAIL</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">PHONE</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">STATUS</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">ACTION</th>
                        </tr>
                      </thead>
                      <tbody>
                        {drivers.map((driver) => (
                          <tr key={driver._id} className="border-b border-gray-700 hover:bg-gray-700">
                            <td className="py-3 px-4">{driver.firstName} {driver.lastName}</td>
                            <td className="py-3 px-4">{driver.email}</td>
                            <td className="py-3 px-4">{driver.phone}</td>
                            <td className="py-3 px-4">
                              <span className="px-2 py-1 bg-cyan-500 text-gray-900 rounded text-xs font-semibold">
                                Active
                              </span>
                            </td>
                            <td className="py-3 px-4">
                              <button className="text-cyan-400 hover:text-cyan-300 font-semibold text-sm">
                                View
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'trucks' && (
            <div>
              <div className="flex justify-between items-center mb-8">
                <h2 className="text-3xl font-bold">Fleet Management</h2>
                <button className="px-4 py-2 bg-cyan-500 hover:bg-cyan-600 rounded font-semibold transition">
                  + Add Truck
                </button>
              </div>

              <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                <p className="text-gray-400 text-center py-8">Trucks management page coming soon...</p>
              </div>
            </div>
          )}

          {activeTab === 'orders' && (
            <div>
              <h2 className="text-3xl font-bold mb-8">Orders</h2>
              <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                <p className="text-gray-400 text-center py-8">Orders management page coming soon...</p>
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div>
              <h2 className="text-3xl font-bold mb-8">Reports</h2>
              <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                <p className="text-gray-400 text-center py-8">Reports page coming soon...</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
