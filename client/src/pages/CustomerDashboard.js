import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { orderService } from '../services/api';

const CustomerDashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('dashboard');
  const [orders, setOrders] = useState([]);
  const [formData, setFormData] = useState({
    customerName: user?.firstName + ' ' + user?.lastName || '',
    customerPhone: '',
    goodsDescription: '',
    pickupLocation: '',
    destinationLocation: '',
    weight: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [notifications, setNotifications] = useState([]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const fetchOrders = async () => {
    try {
      const response = await orderService.getAllOrders();
      setOrders(response.data.orders || []);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    }
  };

  const handleSubmitOrder = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');

    try {
      const orderData = {
        customerName: formData.customerName,
        customerPhone: formData.customerPhone,
        description: formData.goodsDescription,
        pickupLocation: formData.pickupLocation,
        destinationLocation: formData.destinationLocation,
        weight: parseFloat(formData.weight),
        status: 'pending',
      };

      const response = await orderService.createOrder(orderData);
      setSuccess('Order created successfully! Awaiting admin approval.');
      setFormData({
        customerName: user?.firstName + ' ' + user?.lastName || '',
        customerPhone: '',
        goodsDescription: '',
        pickupLocation: '',
        destinationLocation: '',
        weight: '',
      });
      
      // Add notification
      setNotifications(prev => [{
        id: Date.now(),
        message: 'Order placed successfully. Waiting for admin approval.',
        type: 'success',
        time: new Date().toLocaleTimeString()
      }, ...prev]);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to create order');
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
          <h1 className="text-cyan-400 text-lg font-bold">LOGISTICS</h1>
          <p className="text-gray-400 text-xs mt-1">Customer Portal</p>
          <p className="text-gray-500 text-xs mt-3 leading-relaxed">
            Authentication, orders, expenses, reviews, and admin management in one workspace.
          </p>
        </div>

        <nav className="space-y-2 flex-1 mb-8">
          <button 
            onClick={() => setActiveTab('dashboard')}
            className={`w-full text-left px-4 py-2 rounded font-semibold ${
              activeTab === 'dashboard'
                ? 'bg-cyan-500 text-gray-900'
                : 'text-gray-300 hover:bg-gray-700'
            } transition`}
          >
            Dashboard
          </button>
          <button 
            onClick={() => {
              setActiveTab('orders');
              fetchOrders();
            }}
            className={`w-full text-left px-4 py-2 rounded font-semibold ${
              activeTab === 'orders'
                ? 'bg-cyan-500 text-gray-900'
                : 'text-gray-300 hover:bg-gray-700'
            } transition`}
          >
            Orders
          </button>
          <button 
            onClick={() => setActiveTab('reports')}
            className={`w-full text-left px-4 py-2 rounded font-semibold ${
              activeTab === 'reports'
                ? 'bg-cyan-500 text-gray-900'
                : 'text-gray-300 hover:bg-gray-700'
            } transition`}
          >
            Reports
          </button>
        </nav>

        <div className="space-y-3 text-xs">
          <div className="bg-gray-700 rounded-lg p-3">
            <h3 className="text-gray-400 font-semibold uppercase text-xs mb-2">ORDERS</h3>
            <p className="text-2xl font-bold">0</p>
            <p className="text-gray-500 text-xs">Orders visible in your workspace</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-3">
            <h3 className="text-gray-400 font-semibold uppercase text-xs mb-2">EXPENSES</h3>
            <p className="text-2xl font-bold">0</p>
            <p className="text-gray-500 text-xs">Recorded trip expenses</p>
          </div>
          <div className="bg-gray-700 rounded-lg p-3">
            <h3 className="text-gray-400 font-semibold uppercase text-xs mb-2">USERS</h3>
            <p className="text-2xl font-bold">0</p>
            <p className="text-gray-500 text-xs">Accounts currently available</p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <div className="bg-gray-800 border-b border-gray-700 px-8 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold">Customer Portal</h1>
          <div className="flex items-center gap-4">
            <span className="text-cyan-400">{user?.firstName} {user?.lastName}</span>
            <span className="px-3 py-1 bg-gray-700 rounded text-gray-300 font-semibold text-sm">Customer</span>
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
          {activeTab === 'dashboard' && (
            <>
              {/* Place Order Section */}
              <div className="bg-gray-800 rounded-lg border border-gray-700 p-8 mb-8">
                <h2 className="text-3xl font-bold mb-2">Place order</h2>
                <p className="text-gray-400 mb-8">Create a delivery request. New orders now wait for admin approval before any truck is assigned.</p>

                {error && (
                  <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded mb-6">
                    {error}
                  </div>
                )}
                {success && (
                  <div className="bg-cyan-900 border border-cyan-700 text-cyan-200 px-4 py-3 rounded mb-6">
                    {success}
                  </div>
                )}

                <form onSubmit={handleSubmitOrder} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Customer name</label>
                      <input
                        type="text"
                        name="customerName"
                        value={formData.customerName}
                        onChange={handleChange}
                        placeholder="Customer name"
                        className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Customer phone</label>
                      <input
                        type="tel"
                        name="customerPhone"
                        value={formData.customerPhone}
                        onChange={handleChange}
                        placeholder="+91 98765 12345"
                        className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Goods description</label>
                    <input
                      type="text"
                      name="goodsDescription"
                      value={formData.goodsDescription}
                      onChange={handleChange}
                      placeholder="Electronics shipment"
                      className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Pickup location</label>
                      <input
                        type="text"
                        name="pickupLocation"
                        value={formData.pickupLocation}
                        onChange={handleChange}
                        placeholder="Pune"
                        className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Destination location</label>
                      <input
                        type="text"
                        name="destinationLocation"
                        value={formData.destinationLocation}
                        onChange={handleChange}
                        placeholder="Mumbai"
                        className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Weight (kg)</label>
                    <input
                      type="number"
                      name="weight"
                      value={formData.weight}
                      onChange={handleChange}
                      placeholder="850"
                      className="w-full bg-gray-700 border border-gray-600 rounded px-4 py-2 text-white focus:outline-none focus:border-cyan-500"
                      required
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={loading}
                    className="px-6 py-2 bg-cyan-500 hover:bg-cyan-600 disabled:bg-gray-600 rounded font-semibold transition inline-block"
                  >
                    {loading ? 'Submitting...' : 'Submit order'}
                  </button>
                </form>
              </div>

              {/* Notifications Section */}
              <div className="bg-gray-800 rounded-lg border border-gray-700 p-8">
                <h2 className="text-2xl font-bold mb-2">Notifications</h2>
                <p className="text-gray-400 mb-6">See approval decisions, truck assignment updates, and delivery progress notifications.</p>

                {notifications.length === 0 ? (
                  <div className="bg-gray-700 rounded p-4">
                    <p className="text-gray-400">No order notifications yet.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {notifications.map(notif => (
                      <div key={notif.id} className="bg-gray-700 rounded p-4 border-l-4 border-cyan-500">
                        <p className="text-white">{notif.message}</p>
                        <p className="text-gray-500 text-xs mt-1">{notif.time}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </>
          )}

          {activeTab === 'orders' && (
            <div>
              <h2 className="text-3xl font-bold mb-8">Your Orders</h2>
              <div className="bg-gray-800 rounded-lg border border-gray-700 overflow-hidden">
                <div className="p-6 border-b border-gray-700">
                  <p className="text-gray-400">Track all your placed orders and their status.</p>
                </div>
                {orders.length === 0 ? (
                  <div className="p-8 text-center">
                    <p className="text-gray-400">No orders placed yet.</p>
                  </div>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full text-sm">
                      <thead>
                        <tr className="border-b border-gray-700 bg-gray-700">
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">ORDER ID</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">PICKUP</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">DROP</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">WEIGHT</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">STATUS</th>
                          <th className="text-left py-3 px-4 font-semibold text-gray-300">ACTION</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((order) => (
                          <tr key={order._id} className="border-b border-gray-700 hover:bg-gray-700">
                            <td className="py-3 px-4 font-semibold">{order._id?.slice(-6)}</td>
                            <td className="py-3 px-4">{order.pickupLocation}</td>
                            <td className="py-3 px-4">{order.destinationLocation}</td>
                            <td className="py-3 px-4">{order.weight} kg</td>
                            <td className="py-3 px-4">
                              <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                order.status === 'completed' ? 'bg-green-900 text-green-200' :
                                order.status === 'assigned' ? 'bg-cyan-900 text-cyan-200' :
                                order.status === 'approved' ? 'bg-blue-900 text-blue-200' :
                                'bg-yellow-900 text-yellow-200'
                              }`}>
                                {order.status?.charAt(0).toUpperCase() + order.status?.slice(1)}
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

          {activeTab === 'reports' && (
            <div>
              <h2 className="text-3xl font-bold mb-8">Reports</h2>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
                <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                  <h3 className="text-gray-400 text-sm font-semibold mb-2">TOTAL ORDERS</h3>
                  <p className="text-3xl font-bold">{orders.length}</p>
                  <p className="text-gray-500 text-xs mt-2">All-time orders</p>
                </div>
                <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                  <h3 className="text-gray-400 text-sm font-semibold mb-2">COMPLETED</h3>
                  <p className="text-3xl font-bold text-green-400">{orders.filter(o => o.status === 'completed').length}</p>
                  <p className="text-gray-500 text-xs mt-2">Finished orders</p>
                </div>
                <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                  <h3 className="text-gray-400 text-sm font-semibold mb-2">PENDING</h3>
                  <p className="text-3xl font-bold text-yellow-400">{orders.filter(o => o.status === 'pending').length}</p>
                  <p className="text-gray-500 text-xs mt-2">Awaiting approval</p>
                </div>
                <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                  <h3 className="text-gray-400 text-sm font-semibold mb-2">TOTAL WEIGHT</h3>
                  <p className="text-3xl font-bold">{orders.reduce((sum, o) => sum + (o.weight || 0), 0)} kg</p>
                  <p className="text-gray-500 text-xs mt-2">Shipped weight</p>
                </div>
              </div>

              <div className="bg-gray-800 rounded-lg border border-gray-700 p-6">
                <h3 className="text-xl font-bold mb-4">Order Status Breakdown</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-400">Pending</span>
                      <span className="font-semibold">{orders.filter(o => o.status === 'pending').length}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-yellow-500 h-2 rounded-full"
                        style={{
                          width: `${orders.length > 0 ? (orders.filter(o => o.status === 'pending').length / orders.length) * 100 : 0}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-400">Approved</span>
                      <span className="font-semibold">{orders.filter(o => o.status === 'approved').length}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-blue-500 h-2 rounded-full"
                        style={{
                          width: `${orders.length > 0 ? (orders.filter(o => o.status === 'approved').length / orders.length) * 100 : 0}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-400">Assigned</span>
                      <span className="font-semibold">{orders.filter(o => o.status === 'assigned').length}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-cyan-500 h-2 rounded-full"
                        style={{
                          width: `${orders.length > 0 ? (orders.filter(o => o.status === 'assigned').length / orders.length) * 100 : 0}%`,
                        }}
                      ></div>
                    </div>
                  </div>
                  <div>
                    <div className="flex justify-between mb-2">
                      <span className="text-gray-400">Completed</span>
                      <span className="font-semibold">{orders.filter(o => o.status === 'completed').length}</span>
                    </div>
                    <div className="w-full bg-gray-700 rounded-full h-2">
                      <div
                        className="bg-green-500 h-2 rounded-full"
                        style={{
                          width: `${orders.length > 0 ? (orders.filter(o => o.status === 'completed').length / orders.length) * 100 : 0}%`,
                        }}
                      ></div>
                    </div>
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

export default CustomerDashboard;
