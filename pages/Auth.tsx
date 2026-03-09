
import React, { useState } from 'react';
import { useNavigate, Link, useLocation } from 'react-router-dom';
import { Mail, Lock, User, Github, Chrome, ArrowRight, ArrowLeft, ShieldCheck } from 'lucide-react';
import { UserRole, User as UserType } from '../types';

interface AuthProps {
  onLogin: (user: UserType) => void;
}

const Auth: React.FC<AuthProps> = ({ onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const navigate = useNavigate();
  const location = useLocation();
  const from = location.state?.from || null;

  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError('');

    // Mock Authentication Logic
    setTimeout(() => {
      if (email && password) {
        const isAdmin = email.includes('admin');
        const user: UserType = {
          id: Math.random().toString(36).substr(2, 9),
          name: name || (isAdmin ? 'Root Admin' : 'Nexus User'),
          email: email,
          role: isAdmin ? UserRole.ADMIN : UserRole.USER
        };
        
        onLogin(user);
        localStorage.setItem('nexus_user', JSON.stringify(user));
        
        // Redirect to original destination if it exists
        if (from) {
          navigate(from);
        } else {
          navigate(user.role === UserRole.ADMIN ? '/admin' : '/dashboard');
        }
      } else {
        setError('Please enter valid credentials.');
      }
      setIsLoading(false);
    }, 1200);
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-0 left-0 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-indigo-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>
      <div className="absolute bottom-0 right-0 translate-x-1/2 translate-y-1/2 w-[400px] h-[400px] bg-violet-50 rounded-full blur-3xl opacity-50 pointer-events-none"></div>

      <div className="w-full max-w-md relative z-10">
        <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-indigo-600 mb-8 font-medium transition-colors group">
          <ArrowLeft size={18} className="group-hover:-translate-x-1 transition-transform" /> Back to home
        </Link>

        <div className="bg-white rounded-3xl shadow-2xl shadow-indigo-100 border border-slate-100 p-8 md:p-10">
          <div className="text-center mb-10">
            <div className="w-16 h-16 bg-indigo-600 text-white rounded-2xl flex items-center justify-center mx-auto mb-6 shadow-xl shadow-indigo-100">
              <span className="text-2xl font-bold">N</span>
            </div>
            <h1 className="text-3xl font-extrabold text-slate-900 mb-2">
              {isLogin ? 'Welcome Back' : 'Create Account'}
            </h1>
            <p className="text-slate-500">
              {from ? 'Please sign in to book your call' : isLogin ? 'Enter your details to access your dashboard' : 'Join thousands of brands scaling with Nexus'}
            </p>
          </div>

          <form onSubmit={handleAuth} className="space-y-6">
            {!isLogin && (
              <div className="space-y-2">
                <label className="text-sm font-bold text-slate-700 ml-1">Full Name</label>
                <div className="relative">
                  <User size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                  <input 
                    type="text" 
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="John Doe" 
                    className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-indigo-600 transition-all placeholder:text-slate-400 text-slate-900" 
                  />
                </div>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-sm font-bold text-slate-700 ml-1">Email Address</label>
              <div className="relative">
                <Mail size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@company.com" 
                  className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-indigo-600 transition-all placeholder:text-slate-400 text-slate-900" 
                />
              </div>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-sm font-bold text-slate-700">Password</label>
                {isLogin && <button type="button" className="text-xs font-bold text-indigo-600 hover:text-indigo-700">Forgot?</button>}
              </div>
              <div className="relative">
                <Lock size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input 
                  type="password" 
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••" 
                  className="w-full bg-slate-50 border-none rounded-2xl pl-12 pr-4 py-4 focus:ring-2 focus:ring-indigo-600 transition-all placeholder:text-slate-400 text-slate-900" 
                />
              </div>
            </div>

            {error && <p className="text-xs text-rose-500 font-bold ml-1">{error}</p>}

            <button 
              disabled={isLoading}
              className={`w-full bg-indigo-600 text-white py-4 rounded-2xl font-bold text-lg hover:bg-indigo-700 transition-all shadow-xl shadow-indigo-100 flex items-center justify-center gap-2 ${isLoading ? 'opacity-70 cursor-not-allowed' : ''}`}
            >
              {isLoading ? (
                <div className="w-6 h-6 border-4 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <> {isLogin ? 'Sign In' : 'Create Account'} <ArrowRight size={20} /> </>
              )}
            </button>
          </form>

          <div className="mt-8">
            <div className="relative flex items-center justify-center mb-8">
              <div className="border-t border-slate-100 w-full absolute"></div>
              <span className="bg-white px-4 text-xs font-bold text-slate-400 uppercase tracking-widest relative">Or continue with</span>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 font-semibold hover:bg-slate-50 transition-all text-sm text-slate-700">
                <Chrome size={18} /> Google
              </button>
              <button className="flex items-center justify-center gap-2 py-3 rounded-xl border border-slate-200 font-semibold hover:bg-slate-50 transition-all text-sm text-slate-700">
                <Github size={18} /> GitHub
              </button>
            </div>
          </div>

          <p className="text-center mt-10 text-sm font-medium text-slate-500">
            {isLogin ? "Don't have an account?" : "Already have an account?"} {' '}
            <button 
              onClick={() => setIsLogin(!isLogin)}
              className="text-indigo-600 font-bold hover:underline decoration-2"
            >
              {isLogin ? 'Sign up' : 'Login'}
            </button>
          </p>
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-xs font-medium text-slate-400">
          <ShieldCheck size={14} /> 
          Enterprise-grade 256-bit encryption
        </div>
      </div>
    </div>
  );
};

export default Auth;
