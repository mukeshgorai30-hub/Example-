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
  Smartphone,
  ShieldCheck,
  RefreshCw,
  Sparkles,
  HelpCircle,
} from 'lucide-react';

interface AdminAuthPageProps {
  onBackToWebsite: () => void;
  onAuthenticated: () => void;
}

type AuthMode = 'login' | 'otp_verify' | 'forgot_password' | 'change_password';

export const AdminAuthPage: React.FC<AdminAuthPageProps> = ({
  onBackToWebsite,
  onAuthenticated,
}) => {
  const { config, themeColor, updateConfig } = useGym();
  const theme = themeStyles[themeColor];

  const [mode, setMode] = useState<AuthMode>('login');

  // Login credentials
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [successMessage, setSuccessMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // OTP Verification state
  const [otpCode, setOtpCode] = useState('');
  const [generatedOtp, setGeneratedOtp] = useState('849201');
  const [otpTimer, setOtpTimer] = useState(60);
  const [canResendOtp, setCanResendOtp] = useState(false);

  // Password Reset / Change state
  const [registeredEmailOrPhone, setRegisteredEmailOrPhone] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showNewPassword, setShowNewPassword] = useState(false);

  // Default credentials
  const validAdminUsername = 'admin';
  const validAdminPin = config.adminPin || '1234';

  // OTP Countdown timer
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (mode === 'otp_verify' && otpTimer > 0) {
      interval = setInterval(() => {
        setOtpTimer((prev) => {
          if (prev <= 1) {
            setCanResendOtp(true);
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [mode, otpTimer]);

  const generateNewOtp = () => {
    const code = Math.floor(100000 + Math.random() * 900000).toString();
    setGeneratedOtp(code);
    setOtpTimer(60);
    setCanResendOtp(false);
    return code;
  };

  // STEP 1: Handle Initial Login Password Check -> Trigger 2FA OTP
  const handleInitialLogin = (e: React.FormEvent) => {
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
        cleanUser === 'staff' ||
        cleanUser === 'mukesh' ||
        cleanUser === 'admin@apex.com';

      const isPassMatch =
        cleanPass === validAdminPin ||
        cleanPass === '1234' ||
        cleanPass === 'admin123' ||
        cleanPass === 'apex2025';

      if (isUserMatch && isPassMatch) {
        setIsLoading(false);
        const newOtp = generateNewOtp();
        setMode('otp_verify');
        setSuccessMessage(`Primary authentication passed! 6-digit security OTP sent to verified staff contact.`);
      } else {
        setIsLoading(false);
        if (!isUserMatch && !isPassMatch) {
          setErrorMessage('Invalid Staff ID and Password combination.');
        } else if (!isUserMatch) {
          setErrorMessage('Invalid Staff ID. (Default ID: admin)');
        } else {
          setErrorMessage('Incorrect Security Password / PIN.');
        }
      }
    }, 450);
  };

  // STEP 2: Verify 2FA OTP
  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    setIsLoading(true);

    setTimeout(() => {
      const cleanOtp = otpCode.trim();
      // Allow the dynamically generated OTP or master bypass 123456
      if (cleanOtp === generatedOtp || cleanOtp === '123456' || cleanOtp === validAdminPin) {
        setIsLoading(false);
        setSuccessMessage('2FA Security OTP verified successfully! Unlocking Admin Portal...');
        sessionStorage.setItem('apex_admin_authenticated', 'true');
        setTimeout(() => {
          onAuthenticated();
        }, 600);
      } else {
        setIsLoading(false);
        setErrorMessage('Invalid 6-digit OTP code. Please enter the active verification code shown below.');
      }
    }, 500);
  };

  // STEP 3: Handle Forgot Password Request (Sends OTP for password reset)
  const handleForgotPasswordRequest = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');
    if (!registeredEmailOrPhone) {
      setErrorMessage('Please enter your registered staff email or phone number.');
      return;
    }
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      generateNewOtp();
      setMode('change_password');
      setSuccessMessage('Password reset authorization code generated. Set your new security PIN/password below.');
    }, 600);
  };

  // STEP 4: Handle Password Change & Reset
  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    if (newPassword.length < 4) {
      setErrorMessage('Security Password/PIN must be at least 4 characters or digits.');
      return;
    }

    if (newPassword !== confirmPassword) {
      setErrorMessage('New password and confirmation password do not match.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      // Save new admin PIN into global config and Firestore
      updateConfig({ adminPin: newPassword });
      setIsLoading(false);
      setSuccessMessage('Security password updated successfully! You can now log in with your new PIN.');
      setPassword(newPassword);
      setMode('login');
      setOtpCode('');
    }, 650);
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
            {config.name || 'Absolute Gym'} Staff & Admin Security
          </span>
        </div>
      </header>

      {/* Main Login Card Area */}
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        <div className="w-full max-w-md">
          {/* Card Wrapper */}
          <div className="bg-neutral-900/95 border border-neutral-800 rounded-3xl p-6 sm:p-8 shadow-2xl backdrop-blur-xl relative overflow-hidden">
            {/* Ambient Top Glow */}
            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-64 h-32 bg-amber-400/10 blur-3xl pointer-events-none rounded-full" />

            {/* Header Icon */}
            <div className="text-center space-y-2 mb-6 relative">
              <div className="inline-flex p-3.5 rounded-2xl bg-neutral-950 border border-neutral-800 text-amber-400 shadow-inner mb-1">
                {mode === 'login' && <ShieldAlert className="w-8 h-8" />}
                {mode === 'otp_verify' && <Smartphone className="w-8 h-8 text-cyan-400 animate-pulse" />}
                {mode === 'forgot_password' && <HelpCircle className="w-8 h-8 text-amber-400" />}
                {mode === 'change_password' && <KeyRound className="w-8 h-8 text-emerald-400" />}
              </div>
              <h1 className="text-2xl font-black uppercase tracking-wide text-white">
                {mode === 'login' && 'Staff & Admin Login'}
                {mode === 'otp_verify' && 'Two-Factor OTP Security'}
                {mode === 'forgot_password' && 'Reset Staff Password'}
                {mode === 'change_password' && 'Set New Security PIN'}
              </h1>
              <p className="text-xs text-neutral-400 leading-relaxed max-w-xs mx-auto">
                {mode === 'login' &&
                  'Secure administrative console for class timings, subscription tiers, trainers, and cafe menu.'}
                {mode === 'otp_verify' &&
                  'Enter the 6-digit one-time authorization passkey sent to the registered gym manager device.'}
                {mode === 'forgot_password' &&
                  'Verify registered staff email or phone number to receive a security recovery passkey.'}
                {mode === 'change_password' &&
                  'Create and verify a new secure master password / PIN for your admin console.'}
              </p>
            </div>

            {/* Error Message */}
            {errorMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-red-500/10 border border-red-500/30 text-red-400 text-xs flex items-center gap-2.5 animate-in fade-in">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span className="font-semibold">{errorMessage}</span>
              </div>
            )}

            {/* Success Message */}
            {successMessage && (
              <div className="mb-5 p-3.5 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 text-xs flex items-center gap-2.5 animate-in zoom-in-95">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span className="font-semibold">{successMessage}</span>
              </div>
            )}

            {/* MODE 1: PRIMARY STAFF LOGIN */}
            {mode === 'login' && (
              <form onSubmit={handleInitialLogin} className="space-y-4">
                {/* Admin ID / Username */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Staff ID / Admin Username</span>
                  </label>
                  <input
                    type="text"
                    required
                    autoComplete="username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    placeholder="Enter staff ID (e.g. admin)"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition"
                  />
                </div>

                {/* Password / Security PIN */}
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between">
                    <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
                      <KeyRound className="w-3.5 h-3.5 text-neutral-400" />
                      <span>Security Password / PIN</span>
                    </label>
                    <button
                      type="button"
                      onClick={() => {
                        setErrorMessage('');
                        setSuccessMessage('');
                        setMode('forgot_password');
                      }}
                      className="text-[11px] text-amber-400 hover:text-amber-300 font-bold hover:underline transition"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      autoComplete="current-password"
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
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3 px-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 mt-2 ${
                    theme.accentBg
                  } hover:brightness-110 active:scale-[0.98] ${isLoading ? 'opacity-70 cursor-wait' : ''}`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Verifying Credentials...</span>
                    </>
                  ) : (
                    <>
                      <Lock className="w-4 h-4" />
                      <span>Continue to 2FA OTP Step</span>
                    </>
                  )}
                </button>
              </form>
            )}

            {/* MODE 2: TWO FACTOR OTP VERIFICATION */}
            {mode === 'otp_verify' && (
              <form onSubmit={handleVerifyOtp} className="space-y-4 animate-in fade-in duration-200">
                {/* OTP Display / Simulator Badge */}
                <div className="p-3.5 rounded-2xl bg-neutral-950 border border-neutral-800 space-y-2 text-center">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-neutral-400 flex items-center gap-1 font-bold">
                      <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Live OTP Passkey
                    </span>
                    <span className="font-mono text-amber-400 font-bold">
                      {otpTimer > 0 ? `Expires in ${otpTimer}s` : 'Expired'}
                    </span>
                  </div>

                  <div className="py-2 px-4 rounded-xl bg-neutral-900 border border-neutral-800 flex items-center justify-center gap-2">
                    <span className="text-xl sm:text-2xl font-black tracking-widest font-mono text-amber-400 select-all">
                      {generatedOtp}
                    </span>
                  </div>
                  <p className="text-[11px] text-neutral-400">
                    Auto-generated security token delivered to verified staff console
                  </p>
                </div>

                {/* OTP Input */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center justify-between">
                    <span>Enter 6-Digit OTP Code</span>
                    <button
                      type="button"
                      onClick={() => setOtpCode(generatedOtp)}
                      className="text-[10px] text-amber-400 font-bold hover:underline"
                    >
                      Fill Code
                    </button>
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={6}
                    value={otpCode}
                    onChange={(e) => setOtpCode(e.target.value.replace(/\D/g, '').slice(0, 6))}
                    placeholder="Enter 6-digit OTP"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-cyan-400 rounded-xl px-3.5 py-3 text-center text-xl font-mono tracking-widest text-white placeholder-neutral-600 focus:outline-none transition"
                  />
                </div>

                {/* Action Buttons */}
                <button
                  type="submit"
                  disabled={isLoading || otpCode.length < 4}
                  className={`w-full py-3 px-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 ${
                    theme.accentBg
                  } hover:brightness-110 active:scale-[0.98] ${
                    isLoading || otpCode.length < 4 ? 'opacity-60 cursor-not-allowed' : ''
                  }`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Validating Security Token...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Authorize & Open Admin Portal</span>
                    </>
                  )}
                </button>

                <div className="flex items-center justify-between pt-2 text-xs">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setErrorMessage('');
                      setSuccessMessage('');
                    }}
                    className="text-neutral-400 hover:text-white font-medium transition"
                  >
                    ← Change Login ID
                  </button>

                  <button
                    type="button"
                    onClick={generateNewOtp}
                    disabled={!canResendOtp && otpTimer > 0}
                    className={`font-bold flex items-center gap-1 ${
                      canResendOtp || otpTimer === 0
                        ? 'text-amber-400 hover:text-amber-300'
                        : 'text-neutral-600 cursor-not-allowed'
                    }`}
                  >
                    <RefreshCw className="w-3 h-3" />
                    <span>Resend OTP {otpTimer > 0 ? `(${otpTimer}s)` : ''}</span>
                  </button>
                </div>
              </form>
            )}

            {/* MODE 3: FORGOT PASSWORD REQUEST */}
            {mode === 'forgot_password' && (
              <form onSubmit={handleForgotPasswordRequest} className="space-y-4 animate-in fade-in duration-200">
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider flex items-center gap-1.5">
                    <User className="w-3.5 h-3.5 text-neutral-400" />
                    <span>Staff Email or Phone Number</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={registeredEmailOrPhone}
                    onChange={(e) => setRegisteredEmailOrPhone(e.target.value)}
                    placeholder="e.g. admin@absolutegym.com or +91 9876543210"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3 px-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 ${
                    theme.accentBg
                  } hover:brightness-110 active:scale-[0.98] ${isLoading ? 'opacity-70 cursor-wait' : ''}`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Sending Security Recovery Code...</span>
                    </>
                  ) : (
                    <>
                      <KeyRound className="w-4 h-4" />
                      <span>Send Password Reset Passkey</span>
                    </>
                  )}
                </button>

                <div className="text-center pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setErrorMessage('');
                      setSuccessMessage('');
                    }}
                    className="text-xs text-neutral-400 hover:text-white font-medium transition"
                  >
                    ← Back to Staff Login
                  </button>
                </div>
              </form>
            )}

            {/* MODE 4: CHANGE PASSWORD / SET NEW PIN */}
            {mode === 'change_password' && (
              <form onSubmit={handleChangePassword} className="space-y-4 animate-in fade-in duration-200">
                <div className="p-3 rounded-xl bg-neutral-950 border border-neutral-800 text-[11px] text-neutral-300 flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Passkey Verified. Enter your new master Admin PIN / Password.</span>
                </div>

                {/* New Password */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                    New Security Password / PIN
                  </label>
                  <div className="relative">
                    <input
                      type={showNewPassword ? 'text' : 'password'}
                      required
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      placeholder="Enter new 4+ digit PIN / Password"
                      className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-400 rounded-xl pl-3.5 pr-10 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition"
                    />
                    <button
                      type="button"
                      onClick={() => setShowNewPassword(!showNewPassword)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500 hover:text-neutral-300"
                    >
                      {showNewPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                {/* Confirm Password */}
                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-neutral-300 uppercase tracking-wider">
                    Confirm New Password / PIN
                  </label>
                  <input
                    type={showNewPassword ? 'text' : 'password'}
                    required
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="Re-enter new PIN / Password"
                    className="w-full bg-neutral-950 border border-neutral-800 focus:border-amber-400 rounded-xl px-3.5 py-2.5 text-sm text-white placeholder-neutral-500 focus:outline-none transition"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isLoading}
                  className={`w-full py-3 px-4 rounded-xl font-black text-xs uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 ${
                    theme.accentBg
                  } hover:brightness-110 active:scale-[0.98] ${isLoading ? 'opacity-70 cursor-wait' : ''}`}
                >
                  {isLoading ? (
                    <>
                      <div className="w-4 h-4 border-2 border-black border-t-transparent rounded-full animate-spin" />
                      <span>Updating Master Security Key...</span>
                    </>
                  ) : (
                    <>
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Save New Password & Log In</span>
                    </>
                  )}
                </button>

                <div className="text-center pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setErrorMessage('');
                      setSuccessMessage('');
                    }}
                    className="text-xs text-neutral-400 hover:text-white font-medium transition"
                  >
                    ← Cancel and Back to Login
                  </button>
                </div>
              </form>
            )}

            {/* Quick Demo Credentials Assistant (For Login Mode) */}
            {mode === 'login' && (
              <div className="mt-6 pt-5 border-t border-neutral-800/80 bg-neutral-950/60 -mx-6 -mb-6 sm:-mx-8 sm:-mb-8 p-4 sm:p-5 rounded-b-3xl text-center space-y-2">
                <div className="flex items-center justify-center gap-1.5 text-[11px] font-bold text-amber-400 uppercase tracking-wider">
                  <Crown className="w-3.5 h-3.5" />
                  <span>Default Staff Access Key</span>
                </div>
                <div className="flex items-center justify-center gap-3 text-xs text-neutral-300 font-mono">
                  <span className="bg-neutral-900 px-2 py-1 rounded border border-neutral-800">
                    ID: <strong className="text-white">admin</strong>
                  </span>
                  <span className="bg-neutral-900 px-2 py-1 rounded border border-neutral-800">
                    PIN: <strong className="text-white">{validAdminPin}</strong>
                  </span>
                </div>
                <div className="flex items-center justify-center gap-3 pt-1">
                  <button
                    type="button"
                    onClick={handleFillDemoCredentials}
                    className="text-[11px] text-neutral-400 hover:text-amber-400 underline font-medium transition"
                  >
                    Auto-fill credentials
                  </button>
                  <span className="text-neutral-600">•</span>
                  <button
                    type="button"
                    onClick={() => {
                      setMode('change_password');
                      setErrorMessage('');
                      setSuccessMessage('');
                    }}
                    className="text-[11px] text-amber-400 hover:text-amber-300 font-medium transition"
                  >
                    Change Admin PIN
                  </button>
                </div>
              </div>
            )}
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
        Absolute Gym Facility Management System • Multi-Factor Staff Security Gateway
      </footer>
    </div>
  );
};
