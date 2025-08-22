import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import SalesForm from './SalesForm';
import SalesTable from './SalesTable';
import SalesReports from './SalesReports';

const Dashboard = () => {
  const { currentUser, logout, isManager, isSalesRep } = useAuth();
  const [activeTab, setActiveTab] = useState('transactions');

  const tabs = [
    { id: 'transactions', name: 'Sales Transactions', icon: '📊' },
    ...(isManager() ? [{ id: 'reports', name: 'Reports', icon: '📈' }] : []),
    ...(isSalesRep() ? [{ id: 'new-sale', name: 'New Sale', icon: '➕' }] : [])
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="h-8 w-8 bg-indigo-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-sm">PS</span>
                </div>
              </div>
              <div className="ml-4">
                <h1 className="text-2xl font-bold text-gray-900">
                  Pharmaceutical Sales Tracker
                </h1>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <div className="text-right">
                <p className="text-sm font-medium text-gray-900">{currentUser.name}</p>
                <p className="text-xs text-gray-500 capitalize">
                  {currentUser.role.replace('_', ' ')} • {currentUser.territory}
                </p>
              </div>
              <button
                onClick={logout}
                className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-md text-sm font-medium"
              >
                Logout
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8" aria-label="Tabs">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`${
                  activeTab === tab.id
                    ? 'border-indigo-500 text-indigo-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                } whitespace-nowrap py-4 px-1 border-b-2 font-medium text-sm flex items-center space-x-2`}
              >
                <span>{tab.icon}</span>
                <span>{tab.name}</span>
              </button>
            ))}
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {activeTab === 'transactions' && <SalesTable />}
        {activeTab === 'reports' && isManager() && <SalesReports />}
        {activeTab === 'new-sale' && isSalesRep() && (
          <div className="bg-white shadow rounded-lg">
            <div className="px-4 py-5 sm:p-6">
              <h3 className="text-lg leading-6 font-medium text-gray-900 mb-4">
                Record New Sale
              </h3>
              <SalesForm />
            </div>
          </div>
        )}
      </main>
    </div>
  );
};

export default Dashboard;
