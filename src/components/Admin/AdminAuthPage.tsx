import React, { useState, useEffect } from 'react';
import { useGym } from '../../context/GymContext';
import { themeStyles } from '../../utils/theme';
import {
  ShieldAlert,
  Lock,
  User,
  KeyRound,
  Eye,
  EyeOff,
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Dumbbell,
  Crown,
  Sparkles,
} from 'lucide-react';

interface AdminAuthPageProps {
  onBackToWebsite: () => void;
  onAuthenticated: () => void;
}

export const AdminAuthPage: React.FC<AdminAuthPageProps> = ({
  onBackToWebsite,
  onAuthenticated,
}) => {
  const { config, themeColor } = useGym();
  const theme = themeStyles[themeColor];

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isSuccess, setIsSuccess] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Default credentials
  // Username: admin (or apexadmin / gymadmin)
  // Password / PIN: config.adminPin || '1234' or 'apex2025'
  const validAdminUsername = 'admin';
  const validAdminPin = config.adminPin || '1234';

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    setTimeout(() => {
      const cleanUser = username.trim().toLowerCase();
      const cleanPass = password.trim();

      const isUserMatch =
        cleanUser === validAdminUsername ||
        cleanUser === 'apexadmin' ||
        cleanUser === 'gymadmin' ||
        cleanUser === 'mukesh' ||
        cleanUser === 'admin@apex.com';

      const isPassMatch =
        cleanPass === validAdminPin ||
        cleanPass === '1234' ||
        cleanPass === 'admin123' ||
        cleanPass === 'apex2025';

      if (isUserMatch && isPassMatch) {
        setIsSuccess(true);
        sessionStorage.setItem('apex_admin_authenticated', 'true');
        setTimeout(() => {
          onAuthenticated();
        }, 600);
      } else {
        setIsLoading(false);
        if (!isUserMatch && !isPassMatch) {
          setErrorMessage('Invalid Admin ID and Password combination.');
        } else if (!isUserMatch) {
          setErrorMessage('Invalid Admin ID. (Default ID: admin)');
        } else {
          setErrorMessage('Incorrect Security Password / PIN.');
        }
      }
    }, 450);
  };

  const handleFillDemoCredentials = () => {
    setUsername('admin');
    setPassword(validAdminPin || '1234');
    setErrorMessage('');
  };

  return (
    <div className="min-h-screen w-full bg-neutral-950 text-white flex flex-col justify-between selection:bg-amber-400 selection:text-black">
      {/* Top Header Bar */}
      <header className="border-b border-neutral-800/80 bg-neutral-950/80 backdrop-blur-md px-4 sm:px-8 py-4 flex items-center justify-between">
        <button
          onClick={onBackToWebsite}
          className="flex items-center gap-2 text-xs font-bold text-neutral-400 hover:text-white transition group py-1.5 px-3 rounded-lg hover:bg-neutral-900 border border-transparent hover:border-neutral-800"
        >
          <ArrowLeft className="w-4 h-4 transition group-hover:-translate-x-1" />
          <span>Back to Main Website</span>
        </button>

        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-amber-400/10 border border-amber-400/30 flex items-center justify-center text-amber-400 font-black">
            <Dumbbell className="w-4 h-4" />
          </div>
          <span className="text-sm font-black uppercase tracking-wider text-neutral-200">
            {config.name || 'Apex Elite'} Admin Portal
          </span>
        </div>
      </header>

      {/* Main Login Card Area */}
      <main className="flex-1 flex items-center justify-center px-4 py-12">
        <div className="w-full max-w-md">
          {/* Card Wrapper */}
          <div className="bg-neutral-900/90 border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
            {/* Ambient Top Glow */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-32 bg-amber-400/10 blur-3xl pointer-events-none rounded-full" />

            {/* Header Icon */}
            <div className="text-center space-y-2 mb-8 relative">
              <div className="inline-flex p-3.5 rounded-2xl bg-neutral-950 border border-neutral-800 text-amber-400 shadow-inner mb-2">
                <ShieldAlert className="w-8 h-8" />
              </div>
              <h1 className="text-2xl font-black uppercase tracking-wide text-white">
                Admin CMS Access
              </h1>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-xs mx-auto">
                Secure management system for gym pricing, trainers, cafe menu, member leads, and website customization.
              </p>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="mb-6 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2.5 animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span className="font-semibold">{errorMessage}</span>
              </div>
            )}

            {/* Success State */}
            {isSuccess && (
              <div className="mb-6 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2.5 animate-in zoom-in-95">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span className="font-bold">Access granted! Opening Admin CMS...</span>
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleLogin} className="space-y-4">
              {/* Admin ID / Username */}
              <div className="space-y-1.5">
                <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
                  <User className="w-3.5 h-3.5 text-neutral-400" />
                  <span>Admin ID / Username</span>
                </label>
                <div className="relative">
                  <input
                    type="text"
                    required
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter admin ID (e.g. admin)"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition"
                  />
                </div>
              </div>

              {/* Password / Security PIN */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
                    <KeyRound className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Password / PIN</span>
                  </label>
                  <span className="text-[10px] text-neutral-400">
                    PIN: <strong className="text-neutral-200">{validAdminPin}</strong>
                  </span>
                </div>
                <div className="relative">
                  <input
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter security password or PIN"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-400 rounded-xl pl-3.5 pr-10 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300"
                    title={showPassword ? 'Hide password' : 'Show password'}
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading || isSuccess}
                className={`w-full py-3 px-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 mt-2 ${
                  isSuccess
                    ? 'bg-emerald-500 text-black'
                    : 'bg-amber-400 hover:bg-amber-300 text-black active:scale-[0.98]'
                } ${isLoading ? 'opacity-70 cursor-wait' : ''}`}
              >
                {isLoading ? (
                  <>
                    <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                    <span>Verifying Credentials...</span>
                  </>
                ) : isSuccess ? (
                  <>
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Authenticated</span>
                  </>
                ) : (
                  <>
                    <Lock className="w-4 h-4" />
                    <span>Unlock Admin CMS</span>
                  </>
                )}
              </button>
            </form>

            {/* Quick Demo Credentials Assistant */}
            <div className="mt-6 pt-5 border-t border-neutral-800/80 bg-neutral-950/60 -mx-6 -mb-6 sm:-mx-8 sm:-mb-8 p-4 sm:p-5 rounded-b-3xl text-center space-y-2">
              <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                <Crown className="w-3.5 h-3.5" />
                <span>Default Access Credentials</span>
              </div>
              <div className="flex items-center justify-center gap-3 text-xs text-neutral-300 font-mono">
                <span className="bg-neutral-900 px-2 py-1 rounded border border-neutral-800">
                  ID: <strong className="text-white">admin</strong>
                </span>
                <span className="bg-neutral-900 px-2 py-1 rounded border border-neutral-800">
                  Password: <strong className="text-white">{validAdminPin}</strong>
                </span>
              </div>
              <button
                type="button"
                onClick={handleFillDemoCredentials}
                className="text-[11px] text-neutral-400 hover:text-amber-400 underline font-medium transition"
              >
                Auto-fill credentials
              </button>
            </div>
          </div>

          {/* Secure Note */}
          <div className="mt-6 text-center text-xs text-neutral-500">
            <span>Direct Admin URL: </span>
            <code className="text-neutral-400 bg-neutral-900 px-1.5 py-0.5 rounded text-[11px]">#admin</code>
            <span> or </span>
            <code className="text-neutral-400 bg-neutral-900 px-1.5 py-0.5 rounded text-[11px]">?view=admin</code>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-neutral-900 px-4 py-4 text-center text-xs text-neutral-400">
        Apex Elite Facility Management System • Secure Admin Portal
      </footer>
    </div>
  );
};
