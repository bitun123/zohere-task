
import { TrendingUp, Mail, Lock, Eye, EyeOff, ArrowRight, BarChart3, Shield, Wallet, Sparkles } from 'lucide-react';

import InputField from '../ui/InputField';
import { useLogin } from '../../hooks/useLogin';
import { Link } from 'react-router-dom';

// ─── Decorative blobs ─────────────────────────────────────────────────────────
function Blobs() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-brand-500/20 blur-3xl animate-pulse" />
      <div className="absolute -bottom-40 -left-40 w-96 h-96 rounded-full bg-violet-500/15 blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 rounded-full bg-emerald-500/10 blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
    </div>
  );
}

// ─── Feature pill ─────────────────────────────────────────────────────────────
function FeaturePill({ icon: Icon, label }) {
  return (
    <div className="flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 text-sm text-white/80">
      <Icon size={14} className="text-white" />
      {label}
    </div>
  );
}

// ─── Spinner ──────────────────────────────────────────────────────────────────
function Spinner() {
  return (
    <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v8H4z" />
    </svg>
  );
}

// ─── LoginPage ────────────────────────────────────────────────────────────────
export default function LoginPage({ onGoToRegister }) {
  const {
    fields,
    showPassword,
    error,
    loading,
    setEmail,
    setPassword,
    toggleShowPassword,
    handleSubmit,
  } = useLogin();

  return (
    <div className="min-h-screen flex dark:bg-gray-950 bg-slate-50">

      {/* ── Left hero panel ── */}
      <div className="hidden lg:flex lg:w-1/2 relative items-center justify-center bg-gradient-to-br from-brand-600 via-brand-700 to-violet-700 overflow-hidden">
        <Blobs />
        <div className="relative z-10 max-w-md px-12 text-center space-y-8">
          <div className="flex items-center justify-center gap-3">
            <div className="w-12 h-12 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center shadow-lg">
              <TrendingUp size={24} className="text-white" />
            </div>
            <span className="text-2xl font-bold text-white">FinanceDashboard</span>
          </div>

          <div className="space-y-4">
            <h1 className="text-4xl font-bold text-white leading-tight">
              Welcome back.<br />
              <span className="text-brand-200">Your finances await.</span>
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Track spending, analyze trends, and make smarter financial decisions — all in one beautiful dashboard.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 justify-center">
            <FeaturePill icon={BarChart3} label="Smart Analytics" />
            <FeaturePill icon={Shield} label="Role-Based Access" />
            <FeaturePill icon={Wallet} label="Transaction Tracking" />
            <FeaturePill icon={Sparkles} label="AI Insights" />
          </div>

          <div className="bg-white/15 backdrop-blur-md border border-white/25 rounded-2xl p-5 text-left shadow-2xl">
            <p className="text-white/60 text-xs font-medium uppercase tracking-wider mb-3">Monthly Overview</p>
            <div className="flex justify-between items-end">
              <div>
                <p className="text-3xl font-bold text-white">$24,680</p>
                <p className="text-emerald-300 text-sm flex items-center gap-1 mt-1">
                  <TrendingUp size={12} /> +12.5% from last month
                </p>
              </div>
              <div className="flex gap-1 items-end">
                {[40, 65, 45, 80, 60, 90, 70].map((h, i) => (
                  <div key={i} className="w-4 rounded-sm bg-white/30 hover:bg-white/50 transition-colors" style={{ height: `${h * 0.6}px` }} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Right form panel ── */}
      <div className="flex-1 flex items-center justify-center p-6 sm:p-12">
        <div className="w-full max-w-md space-y-8">

          {/* Mobile brand */}
          <div className="lg:hidden flex items-center gap-2 justify-center">
            <div className="w-9 h-9 bg-gradient-to-br from-brand-500 to-brand-700 rounded-xl flex items-center justify-center shadow">
              <TrendingUp size={18} className="text-white" />
            </div>
            <span className="text-xl font-bold text-gray-900 dark:text-white">
              Finance<span className="text-brand-600">Dashboard</span>
            </span>
          </div>

          <div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white">Welcome back</h2>
            <p className="text-gray-500 dark:text-gray-400 text-sm mt-1">Sign in to your account to continue</p>
          </div>
          <form id="login-form" onSubmit={handleSubmit} className="space-y-4">
            <InputField
              id="login-email"
              label="Email"
              type="email"
              icon={Mail}
              value={fields.email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
            />

            <InputField
              id="login-password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              icon={Lock}
              value={fields.password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              right={
                <button
                  type="button"
                  id="login-toggle-pw"
                  onClick={toggleShowPassword}
                  className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 transition-colors"
                >
                  {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              }
            />

            {error && (
              <div id="login-error" role="alert" className="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl px-4 py-3 text-sm text-red-600 dark:text-red-400">
                {error}
              </div>
            )}

            <button
              id="login-submit-btn"
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-gradient-to-r from-brand-600 to-brand-700 hover:from-brand-700 hover:to-brand-800 text-white font-semibold py-3 rounded-xl transition-all duration-200 shadow-lg shadow-brand-500/25 hover:shadow-brand-500/40 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 disabled:cursor-not-allowed disabled:transform-none"
            >
              {loading ? <Spinner /> : <> Sign In <ArrowRight size={16} /> </>}
            </button>
          </form>

          <p className="text-center text-sm text-gray-500 dark:text-gray-400">
            Don't have an account?{' '}
            <Link
            to={"/register"}
              id="login-go-register"
              onClick={onGoToRegister}
              className="text-brand-600 font-semibold hover:underline"
            >
              Create one free
           </Link>
          </p>

          <p className="text-center text-xs text-gray-400 dark:text-gray-600">
            Your data is stored locally on this device.
          </p>
        </div>
      </div>
    </div>
  );
}
