import React from 'react';

const Sidebar = ({ activeTab, setActiveTab }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: '📊' },
    { id: 'trucks', label: 'Trucks', icon: '🚚' },
    { id: 'drivers', label: 'Drivers', icon: '👤' },
    { id: 'orders', label: 'Orders', icon: '📦' },
    { id: 'trips', label: 'Trips', icon: '🛣️' },
    { id: 'reports', label: 'Reports', icon: '📈' },
    { id: 'livemap', label: 'Live Map', icon: '🗺️' },
  ];

  return (
    <div className="w-56 bg-gray-800 border-r border-gray-700 p-6 flex flex-col">
      <div className="mb-8">
        <h1 className="text-cyan-400 text-lg font-bold">TMS ADMIN</h1>
        <p className="text-gray-400 text-xs mt-1">Logistics control</p>
        <p className="text-gray-500 text-xs mt-2 leading-relaxed">
          Authentication, orders, expenses, reviews, and admin management in one workspace.
        </p>
      </div>

      <nav className="space-y-2 flex-1">
        {menuItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`w-full text-left px-4 py-2 rounded font-semibold transition ${
              activeTab === item.id
                ? 'bg-cyan-500 text-gray-900'
                : 'text-gray-300 hover:bg-gray-700'
            }`}
          >
            {item.label}
          </button>
        ))}
      </nav>

      <div className="border-t border-gray-700 pt-4">
        <div className="text-xs space-y-3">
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
    </div>
  );
};

export default Sidebar;
