"use client";

import { ReactNode } from 'react';
import { Search, BarChart3, Plus, User } from 'lucide-react';

interface AppShellProps {
  children: ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export default function AppShell({ children, activeTab, onTabChange }: AppShellProps) {
  const tabs = [
    { id: 'discover', label: 'Discover', icon: Search },
    { id: 'campaigns', label: 'Campaigns', icon: BarChart3 },
    { id: 'create', label: 'Create', icon: Plus },
    { id: 'profile', label: 'Profile', icon: User }
  ];

  return (
    <div className="min-h-screen bg-bg">
      <div className="container-layout">
        <header className="py-4 border-b border-gray-200 bg-surface">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="display-text text-primary">InfluencerMatch AI</h1>
              <p className="text-sm text-text-secondary">Connect with verified micro-influencers</p>
            </div>
          </div>
        </header>

        <nav className="bg-surface border-b border-gray-100">
          <div className="flex space-x-1 p-2">
            {tabs.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => onTabChange(tab.id)}
                  className={`flex items-center space-x-2 px-4 py-2 rounded-md transition-colors duration-200 ${
                    activeTab === tab.id
                      ? 'bg-primary text-white'
                      : 'text-text-secondary hover:bg-bg hover:text-text-primary'
                  }`}
                >
                  <Icon size={16} />
                  <span className="text-sm font-medium">{tab.label}</span>
                </button>
              );
            })}
          </div>
        </nav>

        <main className="py-6 animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
