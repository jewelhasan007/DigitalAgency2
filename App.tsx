
import React, { useState, useEffect } from 'react';
import { Routes, Route, Navigate, Link, useLocation } from 'react-router-dom';
import { Menu, X, User, ChevronRight, LogOut, LayoutDashboard, Settings, Calendar, CreditCard, Users, BarChart } from 'lucide-react';
import Home from './pages/Home';
import ServiceDetail from './pages/ServiceDetail';
import Dashboard from './pages/Dashboard';
import Admin from './pages/Admin';
import Auth from './pages/Auth';
import Booking from './pages/Booking';
import { UserRole, User as UserType } from './types';

const App: React.FC = () => {
  const [user, setUser] = useState<UserType | null>(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  // Mock initial session
  useEffect(() => {
    const savedUser = localStorage.getItem('nexus_user');
    if (savedUser) setUser(JSON.parse(savedUser));
  }, []);

  const logout = () => {
    setUser(null);
    localStorage.removeItem('nexus_user');
  };

  const isDashboard = location.pathname.startsWith('/dashboard') || location.pathname.startsWith('/admin');

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {!isDashboard && (
        <nav className="fixed top-0 w-full z-50 glass-effect border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex justify-between h-20 items-center">
              <Link to="/" className="flex items-center gap-2 group">
                <div className="bg-indigo-600 p-2 rounded-lg group-hover:rotate-12 transition-transform">
                  <span className="text-white font-bold text-xl">N</span>
                </div>
                <span className="text-2xl font-extrabold tracking-tight bg-gradient-to-r from-indigo-600 to-violet-600 bg-clip-text text-transparent">NEXUS</span>
              </Link>
              
              <div className="hidden md:flex items-center space-x-8">
                <Link to="/" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Home</Link>
                <div className="relative group">
                  <span className="text-slate-600 hover:text-indigo-600 font-medium transition-colors cursor-pointer">Services</span>
                  <div className="absolute top-full left-0 w-64 pt-4 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300">
                    <div className="bg-white rounded-xl shadow-2xl border border-slate-100 p-2">
                      <Link to="/services/digital-marketing" className="block p-3 hover:bg-slate-50 rounded-lg transition-colors">
                        <p className="font-semibold text-sm">Digital Marketing</p>
                      </Link>
                      <Link to="/services/seo" className="block p-3 hover:bg-slate-50 rounded-lg transition-colors">
                        <p className="font-semibold text-sm">SEO Services</p>
                      </Link>
                      <Link to="/services/web-development" className="block p-3 hover:bg-slate-50 rounded-lg transition-colors">
                        <p className="font-semibold text-sm">Web Development</p>
                      </Link>
                      <Link to="/services/app-development" className="block p-3 hover:bg-slate-50 rounded-lg transition-colors">
                        <p className="font-semibold text-sm">App Development</p>
                      </Link>
                    </div>
                  </div>
                </div>
                <Link to="/#testimonials" className="text-slate-600 hover:text-indigo-600 font-medium transition-colors">Success Stories</Link>
                
                {user ? (
                  <div className="flex items-center gap-4">
                    <Link 
                      to="/book"
                      className="bg-emerald-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-emerald-700 transition-all shadow-lg shadow-emerald-100"
                    >
                      Book a Call
                    </Link>
                    <Link 
                      to={user.role === UserRole.ADMIN ? '/admin' : '/dashboard'} 
                      className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                    >
                      Dashboard
                    </Link>
                  </div>
                ) : (
                  <div className="flex items-center gap-4">
                    <Link to="/auth" className="text-slate-600 hover:text-indigo-600 font-semibold transition-colors">Login</Link>
                    <Link 
                      to="/auth"
                      className="bg-indigo-600 text-white px-6 py-2.5 rounded-full font-semibold hover:bg-indigo-700 transition-all shadow-lg shadow-indigo-200"
                    >
                      Get Started
                    </Link>
                  </div>
                )}
              </div>

              <button className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </button>
            </div>
          </div>
          
          {/* Mobile Menu */}
          {isMenuOpen && (
            <div className="md:hidden bg-white border-b border-slate-100 py-4 px-4 space-y-4 animate-in slide-in-from-top">
              <Link to="/" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-slate-700">Home</Link>
              <Link to="/services/digital-marketing" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-slate-700">Services</Link>
              <Link to={user ? "/book" : "/auth"} onClick={() => setIsMenuOpen(false)} className="block w-full text-left text-lg font-medium text-indigo-600">Book a Call</Link>
              <Link to="/auth" onClick={() => setIsMenuOpen(false)} className="block text-lg font-medium text-slate-700">Client Login</Link>
            </div>
          )}
        </nav>
      )}

      <main className={`flex-grow ${!isDashboard ? 'pt-20' : ''}`}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/services/:slug" element={<ServiceDetail />} />
          <Route path="/auth" element={<Auth onLogin={(u) => setUser(u)} />} />
          
          {/* Protected Booking Route */}
          <Route path="/book" element={
            user ? <Booking user={user} /> : <Navigate to="/auth" state={{ from: '/book' }} />
          } />
          
          {/* Dashboard Layouts with Sidebar */}
          <Route path="/dashboard/*" element={
            user ? <Dashboard user={user} onLogout={logout} /> : <Navigate to="/auth" />
          } />
          
          <Route path="/admin/*" element={
            user?.role === UserRole.ADMIN ? <Admin user={user} onLogout={logout} /> : <Navigate to="/dashboard" />
          } />
        </Routes>
      </main>

      {!isDashboard && (
        <footer className="bg-slate-900 text-white py-16">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
              <div className="col-span-1 md:col-span-1">
                <div className="flex items-center gap-2 mb-6">
                  <div className="bg-indigo-600 p-2 rounded-lg">
                    <span className="text-white font-bold text-xl">N</span>
                  </div>
                  <span className="text-2xl font-bold tracking-tight">NEXUS</span>
                </div>
                <p className="text-slate-400 leading-relaxed">
                  Empowering brands to achieve digital excellence through cutting-edge technology and data-driven marketing.
                </p>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-6">Solutions</h4>
                <ul className="space-y-4 text-slate-400">
                  <li><Link to="/services/seo" className="hover:text-white transition-colors">Search Engine Optimization</Link></li>
                  <li><Link to="/services/digital-marketing" className="hover:text-white transition-colors">Digital Marketing</Link></li>
                  <li><Link to="/services/web-development" className="hover:text-white transition-colors">Web Development</Link></li>
                  <li><Link to="/services/app-development" className="hover:text-white transition-colors">App Development</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-6">Company</h4>
                <ul className="space-y-4 text-slate-400">
                  <li><a href="#" className="hover:text-white transition-colors">About Us</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Case Studies</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Blog</a></li>
                  <li><a href="#" className="hover:text-white transition-colors">Contact</a></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold text-lg mb-6">Newsletter</h4>
                <p className="text-slate-400 mb-4 text-sm">Get the latest digital trends delivered to your inbox.</p>
                <form className="flex">
                  <input 
                    type="email" 
                    placeholder="Email address" 
                    className="bg-slate-800 border-none rounded-l-lg px-4 py-2 w-full focus:ring-2 focus:ring-indigo-500 text-sm" 
                  />
                  <button className="bg-indigo-600 px-4 py-2 rounded-r-lg font-semibold hover:bg-indigo-700 transition-colors">
                    Join
                  </button>
                </form>
              </div>
            </div>
            <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500 text-sm">
              &copy; {new Date().getFullYear()} Nexus Digital Agency. All rights reserved. Built with Next.js & TypeScript.
            </div>
          </div>
        </footer>
      )}
    </div>
  );
};

export default App;
