
import React, { useState } from 'react';
import { Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  LayoutDashboard, 
  Calendar, 
  CreditCard, 
  User as UserIcon, 
  Settings, 
  LogOut,
  Bell,
  Search,
  Plus,
  Clock,
  CheckCircle2,
  ChevronRight,
  Video
} from 'lucide-react';
import { User, UserRole } from '../types';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

interface DashboardProps {
  user: User;
  onLogout: () => void;
}

const data = [
  { name: 'Jan', value: 400 },
  { name: 'Feb', value: 300 },
  { name: 'Mar', value: 600 },
  { name: 'Apr', value: 800 },
  { name: 'May', value: 500 },
  { name: 'Jun', value: 900 },
];

const Dashboard: React.FC<DashboardProps> = ({ user, onLogout }) => {
  const location = useLocation();

  const SidebarItem = ({ icon: Icon, label, path }: { icon: any, label: string, path: string }) => {
    const active = location.pathname === path;
    return (
      <Link 
        to={path} 
        className={`flex items-center gap-3 px-4 py-3 rounded-xl font-medium transition-all ${active ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-200' : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'}`}
      >
        <Icon size={20} />
        {label}
      </Link>
    );
  };

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white border-r border-slate-200 hidden md:flex flex-col p-6">
        <Link to="/" className="flex items-center gap-2 mb-10 px-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <span className="text-white font-bold text-xl">N</span>
          </div>
          <span className="text-xl font-bold tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">NEXUS</span>
        </Link>
        
        <div className="flex-grow space-y-2">
          <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">Main Menu</p>
          <SidebarItem icon={LayoutDashboard} label="Overview" path="/dashboard" />
          <SidebarItem icon={Calendar} label="Bookings" path="/dashboard/bookings" />
          <SidebarItem icon={CreditCard} label="Billing" path="/dashboard/billing" />
          
          <div className="pt-6">
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest px-4 mb-2">Settings</p>
            <SidebarItem icon={UserIcon} label="Profile" path="/dashboard/profile" />
            <SidebarItem icon={Settings} label="App Settings" path="/dashboard/settings" />
          </div>
        </div>

        <button 
          onClick={onLogout}
          className="flex items-center gap-3 px-4 py-3 rounded-xl font-medium text-rose-500 hover:bg-rose-50 transition-all mt-auto"
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </aside>

      {/* Main Content Area */}
      <div className="flex-grow flex flex-col overflow-y-auto">
        <header className="h-20 bg-white border-b border-slate-200 px-8 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-4 bg-slate-100 px-4 py-2 rounded-full w-96">
            <Search size={18} className="text-slate-400" />
            <input 
              type="text" 
              placeholder="Search bookings, invoices..." 
              className="bg-transparent border-none outline-none text-sm w-full" 
            />
          </div>

          <div className="flex items-center gap-6">
            <button className="relative text-slate-400 hover:text-indigo-600 transition-colors">
              <Bell size={24} />
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 border-2 border-white rounded-full text-[10px] text-white flex items-center justify-center font-bold">2</span>
            </button>
            <div className="flex items-center gap-3 pl-6 border-l border-slate-200">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-bold text-slate-900">{user.name}</p>
                <p className="text-xs text-slate-500 capitalize">{user.role.toLowerCase()}</p>
              </div>
              <img 
                src={`https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=6366f1&color=fff`} 
                alt="Avatar" 
                className="w-10 h-10 rounded-full shadow-sm"
              />
            </div>
          </div>
        </header>

        <main className="p-8">
          <Routes>
            <Route path="/" element={
              <div className="space-y-8">
                <div className="flex justify-between items-center">
                  <div>
                    <h1 className="text-2xl font-bold text-slate-900">Welcome back, {user.name.split(' ')[0]}!</h1>
                    <p className="text-slate-500">Here's what's happening with your projects today.</p>
                  </div>
                  <div className="flex gap-4">
                    <Link to="/book" className="bg-emerald-600 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100">
                      <Video size={18} /> Book Strategy Session
                    </Link>
                    <button className="bg-indigo-600 text-white px-5 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-100">
                      <Plus size={20} /> New Request
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-emerald-50 text-emerald-600 p-2.5 rounded-xl">
                        <CheckCircle2 size={24} />
                      </div>
                      <span className="text-emerald-600 text-xs font-bold bg-emerald-50 px-2 py-1 rounded-lg">+12%</span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium mb-1">Active Projects</p>
                    <h3 className="text-2xl font-bold text-slate-900">4</h3>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-amber-50 text-amber-600 p-2.5 rounded-xl">
                        <Clock size={24} />
                      </div>
                      <span className="text-slate-400 text-xs font-bold">Stable</span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium mb-1">Upcoming Meetings</p>
                    <h3 className="text-2xl font-bold text-slate-900">2</h3>
                  </div>
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <div className="flex justify-between items-start mb-4">
                      <div className="bg-indigo-50 text-indigo-600 p-2.5 rounded-xl">
                        <BarChart size={24} />
                      </div>
                      <span className="text-indigo-600 text-xs font-bold bg-indigo-50 px-2 py-1 rounded-lg">+24%</span>
                    </div>
                    <p className="text-slate-500 text-sm font-medium mb-1">Service ROI</p>
                    <h3 className="text-2xl font-bold text-slate-900">$12.4k</h3>
                  </div>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-900 mb-6 flex justify-between items-center">
                      Performance Metrics
                      <select className="text-xs bg-slate-50 border-none outline-none font-medium px-2 py-1 rounded">
                        <option>Last 6 months</option>
                        <option>Last year</option>
                      </select>
                    </h3>
                    <div className="h-64">
                      <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data}>
                          <defs>
                            <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="5%" stopColor="#6366f1" stopOpacity={0.1}/>
                              <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                            </linearGradient>
                          </defs>
                          <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                          <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                          <YAxis axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 12}} />
                          <Tooltip 
                            contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgba(0,0,0,0.1)' }}
                          />
                          <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                        </AreaChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm">
                    <h3 className="font-bold text-slate-900 mb-6">Recent Activity</h3>
                    <div className="space-y-6">
                      {[
                        { title: 'Project Update', desc: 'SEO Report for May is ready for review.', time: '2 hours ago', icon: CheckCircle2, color: 'text-emerald-500', bg: 'bg-emerald-50' },
                        { title: 'Meeting Scheduled', desc: 'Web development sync with Jason.', time: 'Tomorrow, 10:00 AM', icon: Calendar, color: 'text-indigo-500', bg: 'bg-indigo-50' },
                        { title: 'Invoice Paid', desc: 'Payment for Invoice #0012 received.', time: 'Yesterday', icon: CreditCard, color: 'text-blue-500', bg: 'bg-blue-50' },
                      ].map((activity, i) => (
                        <div key={i} className="flex gap-4 group cursor-pointer">
                          <div className={`${activity.bg} ${activity.color} p-2.5 rounded-xl h-fit`}>
                            <activity.icon size={20} />
                          </div>
                          <div className="flex-grow">
                            <h4 className="text-sm font-bold text-slate-900 group-hover:text-indigo-600 transition-colors">{activity.title}</h4>
                            <p className="text-xs text-slate-500 mb-1">{activity.desc}</p>
                            <span className="text-[10px] text-slate-400 font-medium">{activity.time}</span>
                          </div>
                          <ChevronRight size={16} className="text-slate-300 mt-1" />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            } />
            <Route path="/bookings" element={<div className="p-12 text-center text-slate-500">Booking Management Interface coming soon...</div>} />
            <Route path="/billing" element={<div className="p-12 text-center text-slate-500">Invoices and Subscriptions coming soon...</div>} />
            <Route path="/profile" element={<div className="p-12 text-center text-slate-500">User Profile Settings coming soon...</div>} />
          </Routes>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
