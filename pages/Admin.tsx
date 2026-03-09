
import React from 'react';
import { User, UserRole } from '../types';
import { 
  Users, 
  Settings, 
  BarChart3, 
  Layers, 
  Shield, 
  LogOut, 
  Bell, 
  Search,
  CheckCircle,
  XCircle,
  MoreVertical,
  Activity
} from 'lucide-react';
import { Link } from 'react-router-dom';

interface AdminProps {
  user: User;
  onLogout: () => void;
}

const Admin: React.FC<AdminProps> = ({ user, onLogout }) => {
  return (
    <div className="flex h-screen bg-slate-900 text-white">
      {/* Admin Sidebar */}
      <aside className="w-64 border-r border-slate-800 flex flex-col p-6 dark-glass">
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="bg-indigo-600 p-2 rounded-lg">
            <span className="text-white font-bold text-xl">N</span>
          </div>
          <span className="text-xl font-bold tracking-tight">ADMIN PANEL</span>
        </div>

        <div className="space-y-1">
          <Link to="/admin" className="flex items-center gap-3 px-4 py-3 bg-indigo-600 rounded-xl font-semibold text-white">
            <Activity size={20} /> Overview
          </Link>
          <Link to="/admin/users" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
            <Users size={20} /> User Management
          </Link>
          <Link to="/admin/services" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
            <Layers size={20} /> Services
          </Link>
          <Link to="/admin/finances" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
            <BarChart3 size={20} /> Revenue
          </Link>
          <Link to="/admin/security" className="flex items-center gap-3 px-4 py-3 text-slate-400 hover:text-white hover:bg-slate-800 rounded-xl transition-all">
            <Shield size={20} /> Security
          </Link>
        </div>

        <button 
          onClick={onLogout}
          className="mt-auto flex items-center gap-3 px-4 py-3 text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 rounded-xl transition-all"
        >
          <LogOut size={20} /> Logout
        </button>
      </aside>

      {/* Admin Content */}
      <div className="flex-grow flex flex-col overflow-y-auto">
        <header className="h-20 border-b border-slate-800 px-8 flex items-center justify-between sticky top-0 bg-slate-900 z-30">
          <div className="flex items-center gap-4 bg-slate-800 px-4 py-2 rounded-xl w-80">
            <Search size={18} className="text-slate-500" />
            <input type="text" placeholder="Global search..." className="bg-transparent border-none outline-none text-sm w-full" />
          </div>
          <div className="flex items-center gap-6">
            <button className="text-slate-400 hover:text-white"><Bell size={22} /></button>
            <div className="flex items-center gap-3">
              <span className="text-sm font-medium text-slate-300">Root Admin</span>
              <div className="w-10 h-10 bg-indigo-500 rounded-full flex items-center justify-center font-bold">RA</div>
            </div>
          </div>
        </header>

        <main className="p-8">
          <div className="mb-10">
            <h1 className="text-3xl font-bold mb-2">Systems Overview</h1>
            <p className="text-slate-400">Manage global settings, users, and platform performance.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Total Users</p>
              <h3 className="text-3xl font-bold">1,429</h3>
              <p className="text-emerald-400 text-xs font-medium mt-2">+12% vs last month</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Platform Revenue</p>
              <h3 className="text-3xl font-bold">$124.5k</h3>
              <p className="text-emerald-400 text-xs font-medium mt-2">+8% vs last month</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Active Services</p>
              <h3 className="text-3xl font-bold">42</h3>
              <p className="text-slate-400 text-xs font-medium mt-2">No changes</p>
            </div>
            <div className="bg-slate-800 p-6 rounded-2xl border border-slate-700">
              <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-2">Support Tickets</p>
              <h3 className="text-3xl font-bold">12</h3>
              <p className="text-rose-400 text-xs font-medium mt-2">Requires attention</p>
            </div>
          </div>

          <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
            <div className="p-6 border-b border-slate-700 flex justify-between items-center">
              <h3 className="font-bold text-lg">Recent Users</h3>
              <button className="text-sm text-indigo-400 font-bold">View All</button>
            </div>
            <table className="w-full text-left">
              <thead>
                <tr className="text-slate-500 text-xs font-bold uppercase tracking-wider">
                  <th className="px-6 py-4">User</th>
                  <th className="px-6 py-4">Role</th>
                  <th className="px-6 py-4">Status</th>
                  <th className="px-6 py-4">Registered</th>
                  <th className="px-6 py-4">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-700">
                {[
                  { name: 'Alex Thompson', email: 'alex@example.com', role: 'USER', status: 'Active', date: '2 days ago' },
                  { name: 'Sarah Miller', email: 'sarah@design.co', role: 'USER', status: 'Pending', date: '3 days ago' },
                  { name: 'David Chen', email: 'david@tech.net', role: 'ADMIN', status: 'Active', date: '1 week ago' },
                  { name: 'Emma Wilson', email: 'emma@agency.com', role: 'USER', status: 'Suspended', date: '2 weeks ago' },
                ].map((u, i) => (
                  <tr key={i} className="hover:bg-slate-700/50 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-slate-700 rounded-full"></div>
                        <div>
                          <p className="text-sm font-bold text-white">{u.name}</p>
                          <p className="text-xs text-slate-500">{u.email}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className={`text-[10px] font-extrabold px-2 py-1 rounded-lg ${u.role === 'ADMIN' ? 'bg-indigo-500/20 text-indigo-400' : 'bg-slate-700 text-slate-400'}`}>
                        {u.role}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {u.status === 'Active' ? <CheckCircle size={14} className="text-emerald-500" /> : <XCircle size={14} className="text-rose-500" />}
                        <span className="text-sm text-slate-300">{u.status}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-sm text-slate-400">{u.date}</td>
                    <td className="px-6 py-4">
                      <button className="text-slate-500 hover:text-white"><MoreVertical size={18} /></button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Admin;
