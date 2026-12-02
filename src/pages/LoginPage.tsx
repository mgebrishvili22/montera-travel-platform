import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { api } from '../services/api';
import { AuthRole } from '../types';
import { Seo } from '../components/Seo';
import { Eye, EyeOff, Lock, Mail, ArrowRight, UserCheck, ShieldCheck, Sparkles } from 'lucide-react';

interface LoginPageProps {
  initialRole?: AuthRole;
  navigate: (path: string) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({ initialRole = 'User', navigate }) => {
  const { loginUser, loginOperator, loginBusiness, loginAsDemoUser, loginAsDemoOperator, loginAsDemoBusiness } = useAuth();

  const [role, setRole] = useState<AuthRole>(initialRole);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);
    setLoading(true);

    try {
      if (role === 'User') {
        const session = await api.userLogin({ email, password });
        loginUser(session);
        navigate('/my-bookings');
      } else if (role === 'Business') {
        const session = await api.businessLogin({ email, password });
        loginBusiness(session);
        navigate('/business/dashboard');
      } else {
        const session = await api.operatorLogin({ email, password });
        loginOperator(session);
        navigate('/operator/dashboard');
      }
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Invalid credentials. Please try again.';
      setErrorMessage(msg);
    } finally {
      setLoading(false);
    }
  };

  const handleQuickDemo = (targetRole: AuthRole) => {
    if (targetRole === 'User') {
      loginAsDemoUser();
      navigate('/tours');
    } else if (targetRole === 'Business') {
      loginAsDemoBusiness();
      navigate('/business/dashboard');
    } else {
      loginAsDemoOperator();
      navigate('/operator/dashboard');
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-16">
      <Seo
        title={`Sign In — ${role === 'User' ? 'Hiker Portal' : 'Operator Suite'}`}
        description="Access your Montera account to manage departures, book adventures, or review guides."
      />
      <div className="bg-white dark:bg-[#1C1815] border border-[#ECE1D2] dark:border-[#2E2A25] rounded-3xl p-8 shadow-sm space-y-6">
        {/* Role Segmented Tabs per constitution */}
        <div className="flex p-1 bg-stone-100 dark:bg-stone-900 rounded-xl">
          <button
            type="button"
            onClick={() => {
              setRole('User');
              setErrorMessage(null);
            }}
            className={`flex-1 py-2 text-[11px] font-semibold rounded-lg transition-colors whitespace-nowrap ${
              role === 'User'
                ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-500 hover:text-stone-800 dark:hover:text-stone-200'
            }`}
          >
            Hiker Portal
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('Operator');
              setErrorMessage(null);
            }}
            className={`flex-1 py-2 text-[11px] font-semibold rounded-lg transition-colors whitespace-nowrap ${
              role === 'Operator'
                ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-500 hover:text-stone-800 dark:hover:text-stone-200'
            }`}
          >
            Operator Portal
          </button>
          <button
            type="button"
            onClick={() => {
              setRole('Business');
              setErrorMessage(null);
            }}
            className={`flex-1 py-2 text-[11px] font-semibold rounded-lg transition-colors whitespace-nowrap ${
              role === 'Business'
                ? 'bg-white dark:bg-stone-800 text-stone-900 dark:text-stone-100 shadow-xs'
                : 'text-stone-500 hover:text-stone-800 dark:hover:text-stone-200'
            }`}
          >
            Business Portal
          </button>
        </div>

        <div>
          <h1 className="font-display text-2xl font-bold text-stone-900 dark:text-stone-100">
            {role === 'User' ? 'Sign in to Montera' : role === 'Business' ? 'Business Access' : 'Operator Access'}
          </h1>
          <p className="text-xs text-stone-500 mt-1">
            {role === 'User'
              ? 'Access your guaranteed departures and review completed expeditions.'
              : role === 'Business'
              ? 'Manage your services and track bundles booked by certified guides.'
              : 'Manage experiences, departures, experience blocks, and payout ledgers.'}
          </p>
        </div>

        {errorMessage && (
          <div className="p-3 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-xl text-xs text-red-700 dark:text-red-400">
            {errorMessage}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Email Address
            </label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={role === 'User' ? 'hiker@example.com' : role === 'Business' ? 'business@mukhrani.ge' : 'operator@caucasus.ge'}
                className="w-full pl-9 pr-3 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />
              <Mail className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Password (min 8 chars)
            </label>
            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-9 pr-10 py-2.5 bg-stone-50 dark:bg-stone-900/60 border border-stone-200 dark:border-stone-800 rounded-xl text-xs sm:text-sm text-stone-900 dark:text-stone-100 focus:outline-none focus:border-[#E5590C]"
              />
              <Lock className="w-4 h-4 text-stone-400 absolute left-3 top-3.5" />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3 text-stone-400 hover:text-stone-600 focus:outline-none"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 rounded-xl bg-[#E5590C] hover:bg-[#C2470A] text-white text-xs sm:text-sm font-semibold transition-colors flex items-center justify-center gap-2 shadow-xs disabled:opacity-50"
          >
            <span>{loading ? 'Authenticating...' : 'Sign In'}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Quick Demo Switchers for evaluation convenience */}
        <div className="pt-4 border-t border-stone-100 dark:border-stone-800 space-y-2">
          <span className="text-[11px] font-mono uppercase tracking-wider text-stone-400 block text-center">
            One-Click Test Account Sign In
          </span>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleQuickDemo('User')}
              className="py-1.5 px-2.5 text-[11px] font-medium rounded-lg border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800/60 transition-colors"
            >
              Demo Hiker
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('Operator')}
              className="py-1.5 px-2.5 text-[11px] font-medium rounded-lg border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800/60 transition-colors"
            >
              Demo Guide
            </button>
            <button
              type="button"
              onClick={() => handleQuickDemo('Business')}
              className="py-1.5 px-2.5 text-[11px] font-medium rounded-lg border border-stone-200 dark:border-stone-800 text-stone-700 dark:text-stone-300 hover:bg-stone-50 dark:hover:bg-stone-800/60 transition-colors"
            >
              Demo Business
            </button>
          </div>
        </div>

        <div className="text-center text-xs text-stone-500 pt-2">
          Don't have an account?{' '}
          <button
            onClick={() => navigate(role === 'Operator' ? '/register?role=Operator' : role === 'Business' ? '/register?role=Business' : '/register?role=User')}
            className="text-[#E5590C] font-semibold hover:underline cursor-pointer"
          >
            Create an Account
          </button>
        </div>
      </div>
    </div>
  );
};
