'use client';

import { useState, useCallback } from 'react';
import ExpenseForm from './components/ExpenseForm';
import Dashboard from './components/Dashboard';
import ExpenseList from './components/ExpenseList';
import PrintView from './components/PrintView';

type Tab = 'add' | 'dashboard' | 'print';

export default function Home() {
  const [activeTab, setActiveTab] = useState<Tab>('add');
  const [refreshKey, setRefreshKey] = useState(0);

  const triggerRefresh = useCallback(() => {
    setRefreshKey((k) => k + 1);
    window.dispatchEvent(new Event('storage-updated'));
  }, []);

  const tabs: { id: Tab; label: string }[] = [
    { id: 'add', label: 'Add Expense' },
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'print', label: 'Print Report' },
  ];

  return (
    <div className="app-container">
      {/* Header */}
      <header className="app-header">
        <div className="header-content">
          <h1 className="app-title">
            ExpenseTracker
          </h1>
          <p className="app-subtitle">Track every rupee, master your money</p>
        </div>
      </header>

      {/* Tab Navigation */}
      <nav className="tab-nav">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => setActiveTab(tab.id)}
          >
            <span className="tab-label">{tab.label}</span>
          </button>
        ))}
      </nav>

      {/* Content */}
      <main className="app-main">
        <div className="content-grid" key={refreshKey}>
          {activeTab === 'add' && (
            <div className="content-panel fade-in">
              <ExpenseForm onExpenseAdded={triggerRefresh} />
              <ExpenseList onExpenseDeleted={triggerRefresh} />
            </div>
          )}
          {activeTab === 'dashboard' && (
            <div className="content-panel fade-in">
              <Dashboard />
            </div>
          )}
          {activeTab === 'print' && (
            <div className="content-panel fade-in">
              <PrintView />
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
