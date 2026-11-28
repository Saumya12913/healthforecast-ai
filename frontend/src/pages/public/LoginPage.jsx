import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth, DEMO_CREDENTIALS } from '../../context/AuthContext';
import { Activity, Lock, Mail, ArrowRight, ShieldCheck, Stethoscope, Building2, Microscope, UserCog } from 'lucide-react';

export const LoginPage = () => {
  const { login, demoLogin } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const getRoleDestination = (role) => {
    switch (role) {
      case 'DOCTOR': return '/doctor';
      case 'HOSPITAL_ADMIN': return '/hospital';
      case 'RESEARCHER': return '/researcher';
      case 'SYSTEM_ADMIN': return '/admin';
      default: return '/';
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    const res = await login(email, password);
    setLoading(false);
    if (res.success) {
      navigate(getRoleDestination(res.user.role));
    } else {
      setError(res.message);
    }
  };

  const handleDemoSelect = async (roleKey) => {
    setError('');
    setLoading(true);
    const res = await demoLogin(roleKey);
    setLoading(false);
    if (res?.success) {
      navigate(getRoleDestination(res.user.role));
    } else {
      setError('Demo login failed.');
    }
  };

  return (
    <div className="min-h-screen bg-[#070C1A] text-slate-100 flex flex-col justify-center items-center px-4 py-12 relative overflow-hidden">
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[300px] bg-teal-500/10 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="w-full max-w-md">
        {/* Brand Header */}
        <div className="text-center mb-8">
          <Link to="/" className="inline-flex items-center gap-2.5 mb-3 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-teal-500/20">
              <Activity className="w-5 h-5 text-white" />
            </div>
            <span className="font-bold text-xl text-white tracking-tight">HealthForecast <span className="text-teal-400 font-mono text-sm">AI</span></span>
          </Link>
          <h2 className="text-xl font-bold text-white">Clinical Intelligence Portal</h2>
          <p className="text-xs text-slate-400 mt-1">Sign in with authorized clinical or administrative credentials</p>
        </div>

        {/* Login Card */}
        <div className="bg-navy-900/70 border border-white/10 rounded-2xl p-6 md:p-8 backdrop-blur-xl shadow-2xl">
          {error && (
            <div className="mb-4 p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 text-xs text-rose-300">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Email Address</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@healthforecast.ai"
                  required
                  className="w-full bg-navy-950/80 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/50 transition-colors"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-medium text-slate-300 mb-1.5">Password</label>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••••••"
                  required
                  className="w-full bg-navy-950/80 border border-white/10 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-teal-500/50 transition-colors"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-2.5 bg-teal-600 hover:bg-teal-500 text-white font-semibold text-xs rounded-xl shadow-md shadow-teal-500/20 transition-all flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {loading ? 'Authenticating...' : 'Sign In to Workspace'}
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>

          {/* Quick Demo Access Buttons */}
          <div className="mt-6 pt-6 border-t border-white/10">
            <div className="text-[11px] uppercase tracking-wider text-slate-400 font-semibold mb-3 text-center">
              Quick 1-Click Role Login
            </div>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleDemoSelect('DOCTOR')}
                className="p-2 rounded-xl bg-navy-950/60 border border-white/5 hover:border-emerald-500/30 text-left transition-all text-xs"
              >
                <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px]">
                  <Stethoscope className="w-3.5 h-3.5" /> Doctor
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5 truncate">Dr. Sarah Chen, MD</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoSelect('HOSPITAL_ADMIN')}
                className="p-2 rounded-xl bg-navy-950/60 border border-white/5 hover:border-blue-500/30 text-left transition-all text-xs"
              >
                <div className="flex items-center gap-1.5 text-blue-400 font-semibold text-[11px]">
                  <Building2 className="w-3.5 h-3.5" /> Hospital Admin
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5 truncate">Marcus Vance, MHA</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoSelect('RESEARCHER')}
                className="p-2 rounded-xl bg-navy-950/60 border border-white/5 hover:border-purple-500/30 text-left transition-all text-xs"
              >
                <div className="flex items-center gap-1.5 text-purple-400 font-semibold text-[11px]">
                  <Microscope className="w-3.5 h-3.5" /> Researcher
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5 truncate">Dr. Elena Rostova</div>
              </button>

              <button
                type="button"
                onClick={() => handleDemoSelect('SYSTEM_ADMIN')}
                className="p-2 rounded-xl bg-navy-950/60 border border-white/5 hover:border-amber-500/30 text-left transition-all text-xs"
              >
                <div className="flex items-center gap-1.5 text-amber-400 font-semibold text-[11px]">
                  <UserCog className="w-3.5 h-3.5" /> System Admin
                </div>
                <div className="text-[10px] text-slate-400 mt-0.5 truncate">Alex Rivera</div>
              </button>
            </div>
          </div>
        </div>

        <div className="text-center mt-6 text-xs text-slate-400">
          New healthcare practitioner?{' '}
          <Link to="/register" className="text-teal-400 hover:underline font-medium">
            Register Account
          </Link>
        </div>
      </div>
    </div>
  );
};
