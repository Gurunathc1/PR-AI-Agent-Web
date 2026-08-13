import React from 'react';
import { Bot, GitPullRequest, LayoutDashboard, Ticket, Users, History, Settings, Play, ShieldAlert } from 'lucide-react';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onTriggerScan: () => void;
  isScanning: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  onTriggerScan,
  isScanning,
}) => {
  const tabs = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'prs', label: 'PR Reviews', icon: GitPullRequest },
    { id: 'kanban', label: 'Tickets Kanban', icon: Ticket },
    { id: 'assignment', label: 'Smart Assignment', icon: ShieldAlert },
    { id: 'developers', label: 'Dev Roster', icon: Users },
    { id: 'audit', label: 'Audit Logs', icon: History },
    { id: 'config', label: 'Settings', icon: Settings },
  ];

  return (
    <header className="glass-panel sticky top-0 z-50 mb-6 border-b border-slate-800 px-6 py-4">
      <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
        {/* Brand & Logo */}
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-tr from-sky-500 via-indigo-500 to-purple-600 shadow-lg shadow-sky-500/20">
            <Bot className="h-6 w-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h1 className="bg-gradient-to-r from-sky-400 via-indigo-300 to-purple-400 bg-clip-text text-xl font-extrabold text-transparent">
                PR AI Triage Agent
              </h1>
              <span className="rounded-full bg-emerald-500/10 px-2.5 py-0.5 text-xs font-semibold text-emerald-400 border border-emerald-500/20 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-emerald-400 animate-ping"></span>
                Listening
              </span>
            </div>
            <p className="text-xs text-slate-400">Autonomous Code Review, Ticket Raising & Smart Bug Assignment</p>
          </div>
        </div>

        {/* Trigger AI Scan & Repo Selector */}
        <div className="flex items-center gap-3">
          <select className="rounded-lg bg-slate-900/80 px-3 py-2 text-xs font-medium text-slate-300 border border-slate-700/80 focus:border-sky-500 focus:outline-none">
            <option value="acme/payment-gateway">acme/payment-gateway</option>
            <option value="acme/auth-service">acme/auth-service</option>
          </select>

          <button
            onClick={onTriggerScan}
            disabled={isScanning}
            className={`flex items-center gap-2 rounded-lg bg-gradient-to-r from-sky-500 to-indigo-600 px-4 py-2 text-xs font-bold text-white shadow-lg shadow-sky-500/25 transition hover:from-sky-400 hover:to-indigo-500 active:scale-95 disabled:opacity-50 ${
              isScanning ? 'animate-pulse' : ''
            }`}
          >
            <Play className={`h-3.5 w-3.5 ${isScanning ? 'animate-spin' : ''}`} />
            {isScanning ? 'Analyzing PR Diff...' : 'Run AI PR Scan'}
          </button>
        </div>
      </div>

      {/* Navigation Tabs */}
      <nav className="mx-auto mt-4 flex max-w-7xl gap-2 overflow-x-auto border-t border-slate-800/60 pt-3">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center gap-2 rounded-lg px-3.5 py-2 text-xs font-semibold transition ${
                isActive
                  ? 'bg-sky-500/15 text-sky-400 border border-sky-500/30'
                  : 'text-slate-400 hover:bg-slate-800/50 hover:text-slate-200'
              }`}
            >
              <Icon className="h-4 w-4" />
              {tab.label}
            </button>
          );
        })}
      </nav>
    </header>
  );
};