import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowLeft, CheckCircle2, KeyRound, Lock, Mail, Moon, RefreshCw, ShieldCheck, Sun, User } from 'lucide-react';
import { useStore } from '../../store/StoreContext';
import { LiveAmbientBackdrop } from './LiveAmbientBackdrop';
import { BrandLogo } from './BrandLogo';
import { DigitalFlowShowcase } from './DigitalFlowShowcase';
import { CircularIntroSplash } from './CircularMotionPrimitives';

const GoogleIcon: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
    <path
      fill="#4285F4"
      d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
    />
    <path
      fill="#34A853"
      d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
    />
    <path
      fill="#FBBC05"
      d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
    />
    <path
      fill="#EA4335"
      d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
    />
  </svg>
);

export const StoreAuth: React.FC = () => {
  const {
    storePage,
    navigateStore,
    loginUser,
    sendAuthOtp,
    registerUser,
    resetPasswordWithOtp,
    loginWithGoogle,
    googleAuthConfig,
    emailOtpConfig,
    theme,
    toggleTheme,
  } = useStore();
  const isDark = theme === 'dark';

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPass, setLoginPass] = useState('');
  const [loginErr, setLoginErr] = useState('');
  const [loginLoading, setLoginLoading] = useState(false);

  const [forgotMode, setForgotMode] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [resetOtp, setResetOtp] = useState('');
  const [resetPass, setResetPass] = useState('');
  const [resetOtpSent, setResetOtpSent] = useState(false);
  const [resetCooldown, setResetCooldown] = useState(0);
  const [resetSending, setResetSending] = useState(false);
  const [resetLoading, setResetLoading] = useState(false);
  const [resetErr, setResetErr] = useState('');

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPass, setRegPass] = useState('');
  const [regOtp, setRegOtp] = useState('');
  const [regOtpSent, setRegOtpSent] = useState(false);
  const [regCooldown, setRegCooldown] = useState(0);
  const [regSendingOtp, setRegSendingOtp] = useState(false);
  const [regErr, setRegErr] = useState('');
  const [regLoading, setRegLoading] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  useEffect(() => {
    if (regCooldown <= 0) return;
    const t = window.setInterval(() => {
      setRegCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [regCooldown]);

  useEffect(() => {
    if (resetCooldown <= 0) return;
    const t = window.setInterval(() => {
      setResetCooldown((prev) => (prev <= 1 ? 0 : prev - 1));
    }, 1000);
    return () => window.clearInterval(t);
  }, [resetCooldown]);

  const handleGoogleAuth = async (target: 'login' | 'register') => {
    setLoginErr('');
    setRegErr('');
    setGoogleLoading(true);
    const res = await loginWithGoogle();
    setGoogleLoading(false);
    if (!res.ok && res.error) {
      if (target === 'login') setLoginErr(res.error);
      else setRegErr(res.error);
    }
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginErr('');
    setLoginLoading(true);
    const res = await loginUser(loginEmail, loginPass);
    setLoginLoading(false);
    if (!res.ok && res.error) setLoginErr(res.error);
  };

  const handleSendResetOtp = async () => {
    setResetErr('');
    if (!resetEmail.trim() || !resetEmail.includes('@')) {
      setResetErr('Enter your registered Gmail / email address first.');
      return;
    }
    setResetSending(true);
    const res = await sendAuthOtp(resetEmail.trim(), 'reset');
    setResetSending(false);
    if (!res.ok) {
      setResetErr(res.error || 'Could not send reset OTP');
      return;
    }
    setResetOtpSent(true);
    setResetCooldown(res.resendAfterSec || 45);
  };

  const handleResetPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setResetErr('');
    if (!resetOtpSent) {
      await handleSendResetOtp();
      return;
    }
    setResetLoading(true);
    const res = await resetPasswordWithOtp(resetEmail.trim(), resetOtp.trim(), resetPass);
    setResetLoading(false);
    if (!res.ok && res.error) setResetErr(res.error);
  };

  const handleSendRegisterOtp = async () => {
    setRegErr('');
    if (!regEmail.trim() || !regEmail.includes('@')) {
      setRegErr('Enter a valid Gmail address first.');
      return;
    }
    if (regPass.length < 6) {
      setRegErr('Password must be at least 6 characters.');
      return;
    }
    setRegSendingOtp(true);
    const res = await sendAuthOtp(regEmail.trim(), 'register');
    setRegSendingOtp(false);
    if (!res.ok) {
      setRegErr(res.error || 'Could not send verification OTP');
      return;
    }
    setRegOtpSent(true);
    setRegCooldown(res.resendAfterSec || 45);
  };

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setRegErr('');
    if (emailOtpConfig.requireOnRegister && !regOtpSent) {
      await handleSendRegisterOtp();
      return;
    }
    setRegLoading(true);
    const res = await registerUser(
      regName,
      regEmail,
      regPass,
      emailOtpConfig.requireOnRegister ? regOtp.trim() : undefined,
    );
    setRegLoading(false);
    if (!res.ok && res.error) setRegErr(res.error);
  };

  const scrollToSection = (id: string) => {
    if (storePage !== 'landing') {
      navigateStore('landing');
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 120);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="relative min-h-screen text-slate-900 dark:text-slate-100 flex flex-col">
      <CircularIntroSplash />
      <LiveAmbientBackdrop variant="ambient" theme={theme} className="fixed inset-0 -z-10" />

      <header className="sticky top-0 z-30 glass-header">
        <div className="max-w-6xl mx-auto px-5 h-16 flex items-center justify-between gap-4 sm:gap-8">
          <button
            type="button"
            onClick={() => navigateStore('landing')}
            aria-label="AadityaTg.Store"
            className="inline-flex items-center bg-transparent whitespace-nowrap shrink-0 cursor-pointer group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-amber-500/60 rounded-lg"
          >
            <BrandLogo />
          </button>

          <nav className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600 dark:text-slate-300">
            <button
              type="button"
              onClick={() => scrollToSection('flow-showcase')}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Infrastructure
            </button>
            <button
              type="button"
              onClick={() => navigateStore('register')}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Create Account
            </button>
            <button
              type="button"
              onClick={() => navigateStore('login')}
              className="hover:text-slate-950 dark:hover:text-white transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Sign In
            </button>
          </nav>

          <div className="flex items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Switch to White Mode' : 'Switch to Dark Mode'}
              title={isDark ? 'Switch to White Mode' : 'Switch to Dark Mode'}
              className="min-h-[40px] px-2.5 sm:px-3 rounded-xl border border-slate-200 dark:border-slate-700/80 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-800 dark:text-amber-300 inline-flex items-center justify-center gap-1.5 text-xs font-semibold whitespace-nowrap shrink-0 shadow-xs active:scale-[0.96] transition-all cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4 text-amber-300" />
                  <span className="hidden sm:inline text-slate-200">White</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-slate-900" />
                  <span className="hidden sm:inline text-slate-800">Dark</span>
                </>
              )}
            </button>
            <button
              type="button"
              onClick={() => navigateStore(storePage === 'register' ? 'login' : 'register')}
              className="min-h-[40px] px-4 py-2 rounded-xl btn-premium text-sm font-semibold whitespace-nowrap shrink-0 cursor-pointer"
            >
              {storePage === 'register' ? 'Sign In' : 'Get Started'}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 flex flex-col justify-center">
        <AnimatePresence mode="wait">
          {storePage === 'landing' && (
            <motion.div
              key="landing"
              id="flow-showcase"
              initial={{ opacity: 0, scale: 0.97, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -8 }}
              transition={{ type: 'spring', stiffness: 420, damping: 32, mass: 0.8 }}
              className="max-w-6xl mx-auto w-full px-4 sm:px-6 py-6 sm:py-8 space-y-10"
            >
              <DigitalFlowShowcase
                onSelectService={() => navigateStore('register')}
                onPrimaryAction={() => navigateStore('register')}
                onOpenReseller={() => navigateStore('register')}
                primaryLabel="Create Account"
                isDark={isDark}
              />

              <footer className="pt-4 pb-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500 dark:text-slate-400">
                <div>AadityaTg.Store · Telegram Accounts, WhatsApp, App OTP &amp; SMM</div>
                <div className="flex items-center gap-5">
                  <button
                    type="button"
                    onClick={() => navigateStore('login')}
                    className="hover:text-slate-950 dark:hover:text-white font-medium cursor-pointer"
                  >
                    Sign In
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateStore('register')}
                    className="hover:text-slate-950 dark:hover:text-white font-medium cursor-pointer"
                  >
                    Create Account
                  </button>
                </div>
              </footer>
            </motion.div>
          )}

          {storePage === 'login' && (
            <motion.section
              key="login"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-md mx-auto w-full px-5 py-10"
            >
              <button
                type="button"
                onClick={() => navigateStore('landing')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to overview
              </button>

              <div className="glass-card rounded-3xl p-6 sm:p-8">
                {forgotMode ? (
                  <>
                    <div className="flex items-center justify-between gap-2">
                      <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Reset Password</h1>
                      <button
                        type="button"
                        onClick={() => {
                          setForgotMode(false);
                          setResetErr('');
                        }}
                        className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                      >
                        Back to Sign In
                      </button>
                    </div>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                      Verify your Gmail with a 6-digit OTP to set a new password.
                    </p>

                    <form onSubmit={handleResetPassword} className="mt-6 space-y-4">
                      {resetErr && (
                        <div className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
                          {resetErr}
                        </div>
                      )}

                      <div>
                        <label htmlFor="reset-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                          Registered Gmail / Email
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="reset-email"
                            type="email"
                            required
                            value={resetEmail}
                            onChange={(e) => {
                              setResetEmail(e.target.value);
                              setResetOtpSent(false);
                              setResetOtp('');
                            }}
                            placeholder="you@gmail.com"
                            className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      {resetOtpSent && (
                        <>
                          <div className="px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-1.5 font-medium">
                              <CheckCircle2 className="w-4 h-4 shrink-0" />
                              OTP sent to {resetEmail.trim()}
                            </span>
                            <button
                              type="button"
                              disabled={resetCooldown > 0 || resetSending}
                              onClick={() => void handleSendResetOtp()}
                              className="font-semibold underline disabled:no-underline disabled:opacity-60 cursor-pointer shrink-0"
                            >
                              {resetSending
                                ? 'Sending…'
                                : resetCooldown > 0
                                  ? `Resend in ${resetCooldown}s`
                                  : 'Resend OTP'}
                            </button>
                          </div>

                          <div>
                            <label htmlFor="reset-otp" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                              6-Digit Gmail OTP
                            </label>
                            <div className="relative">
                              <ShieldCheck className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <input
                                id="reset-otp"
                                type="text"
                                inputMode="numeric"
                                maxLength={6}
                                required
                                value={resetOtp}
                                onChange={(e) => setResetOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                placeholder="Enter 6-digit code"
                                className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm font-mono tracking-[0.25em] focus:outline-none transition-colors"
                              />
                            </div>
                          </div>

                          <div>
                            <label htmlFor="reset-new-pass" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                              New Password
                            </label>
                            <div className="relative">
                              <KeyRound className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                              <input
                                id="reset-new-pass"
                                type="password"
                                required
                                minLength={6}
                                value={resetPass}
                                onChange={(e) => setResetPass(e.target.value)}
                                placeholder="Minimum 6 characters"
                                className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm focus:outline-none transition-colors"
                              />
                            </div>
                          </div>
                        </>
                      )}

                      <button
                        type="submit"
                        disabled={resetSending || resetLoading}
                        className="w-full min-h-[48px] py-3 rounded-xl btn-premium disabled:opacity-60 text-white font-semibold text-sm cursor-pointer"
                      >
                        {!resetOtpSent
                          ? resetSending
                            ? 'Sending Gmail OTP…'
                            : 'Send Gmail OTP'
                          : resetLoading
                            ? 'Verifying & Resetting…'
                            : 'Verify OTP & Reset Password'}
                      </button>
                    </form>
                  </>
                ) : (
                  <>
                    <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Welcome back</h1>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">Sign in to access your wallet and orders.</p>

                    {googleAuthConfig.enabled ? (
                      <div className="mt-6">
                        <button
                          type="button"
                          disabled={googleLoading || loginLoading}
                          onClick={() => handleGoogleAuth('login')}
                          className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 disabled:opacity-60 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm inline-flex items-center justify-center gap-3 transition-all active:scale-[0.98] shadow-2xs cursor-pointer"
                        >
                          <GoogleIcon className="w-5 h-5 shrink-0" />
                          <span>{googleLoading ? 'Connecting Google…' : 'Continue with Google'}</span>
                        </button>

                        <div className="relative my-5 flex items-center">
                          <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
                          <span className="mx-3 text-xs font-medium text-slate-400 dark:text-slate-500">or sign in with email</span>
                          <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
                        </div>
                      </div>
                    ) : (
                      <div className="mt-6" />
                    )}

                    <form onSubmit={handleLogin} className="space-y-4">
                      {loginErr && (
                        <div className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
                          {loginErr}
                        </div>
                      )}

                      <div>
                        <label htmlFor="login-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                          Email / Gmail address
                        </label>
                        <div className="relative">
                          <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="login-email"
                            type="email"
                            required
                            value={loginEmail}
                            onChange={(e) => setLoginEmail(e.target.value)}
                            placeholder="you@gmail.com"
                            autoComplete="email"
                            className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label htmlFor="login-pass" className="block text-sm font-medium text-slate-700 dark:text-slate-300">
                            Password
                          </label>
                          <button
                            type="button"
                            onClick={() => {
                              setResetEmail(loginEmail);
                              setForgotMode(true);
                              setResetErr('');
                            }}
                            className="text-xs font-semibold text-emerald-700 dark:text-emerald-400 hover:underline cursor-pointer"
                          >
                            Forgot password?
                          </button>
                        </div>
                        <div className="relative">
                          <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="login-pass"
                            type="password"
                            required
                            value={loginPass}
                            onChange={(e) => setLoginPass(e.target.value)}
                            placeholder="••••••••"
                            autoComplete="current-password"
                            className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={loginLoading}
                        className="w-full min-h-[48px] py-3 rounded-xl btn-premium disabled:opacity-60 text-white font-semibold text-sm cursor-pointer"
                      >
                        {loginLoading ? 'Signing in…' : 'Sign In'}
                      </button>
                    </form>

                    <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 text-center">
                      <p className="text-sm text-slate-600 dark:text-slate-400">
                        New here?{' '}
                        <button
                          type="button"
                          onClick={() => navigateStore('register')}
                          className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
                        >
                          Create an account
                        </button>
                      </p>
                    </div>
                  </>
                )}
              </div>
            </motion.section>
          )}

          {storePage === 'register' && (
            <motion.section
              key="register"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              className="max-w-md mx-auto w-full px-5 py-10"
            >
              <button
                type="button"
                onClick={() => navigateStore('landing')}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white mb-6 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                Back to overview
              </button>

              <div className="glass-card rounded-3xl p-6 sm:p-8">
                <h1 className="font-display text-2xl font-bold text-slate-900 dark:text-white">Create account</h1>
                <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
                  Join AadityaTg.Store to access OTP numbers, accounts, and digital services.
                </p>

                {googleAuthConfig.enabled ? (
                  <div className="mt-6">
                    <button
                      type="button"
                      disabled={googleLoading || regLoading}
                      onClick={() => handleGoogleAuth('register')}
                      className="w-full min-h-[48px] px-4 py-3 rounded-xl bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700/80 disabled:opacity-60 border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-100 font-semibold text-sm inline-flex items-center justify-center gap-3 transition-all active:scale-[0.98] shadow-2xs cursor-pointer"
                    >
                      <GoogleIcon className="w-5 h-5 shrink-0" />
                      <span>{googleLoading ? 'Connecting Google…' : 'Continue with Google'}</span>
                    </button>

                    <div className="relative my-5 flex items-center">
                      <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
                      <span className="mx-3 text-xs font-medium text-slate-400 dark:text-slate-500">or register with email</span>
                      <div className="flex-grow border-t border-slate-200 dark:border-slate-700" />
                    </div>
                  </div>
                ) : (
                  <div className="mt-6" />
                )}

                <form onSubmit={handleRegister} className="space-y-4">
                  {regErr && (
                    <div className="px-4 py-3 rounded-xl bg-red-50 dark:bg-red-950/60 border border-red-200 dark:border-red-800 text-red-700 dark:text-red-300 text-sm">
                      {regErr}
                    </div>
                  )}

                  <div>
                    <label htmlFor="reg-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Full name
                    </label>
                    <div className="relative">
                      <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="reg-name"
                        type="text"
                        required
                        value={regName}
                        onChange={(e) => setRegName(e.target.value)}
                        placeholder="Your name"
                        className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  <div>
                    <label htmlFor="reg-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Email / Gmail address
                    </label>
                    <div className="relative">
                      <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="reg-email"
                        type="email"
                        required
                        value={regEmail}
                        onChange={(e) => {
                          setRegEmail(e.target.value);
                          if (regOtpSent) {
                            setRegOtpSent(false);
                            setRegOtp('');
                          }
                        }}
                        placeholder="you@gmail.com"
                        className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm focus:outline-none transition-colors"
                      />
                    </div>
                    {emailOtpConfig.requireOnRegister && !regOtpSent && (
                      <p className="mt-1.5 text-[11px] text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                        <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                        Gmail OTP verification required before account creation
                      </p>
                    )}
                  </div>

                  <div>
                    <label htmlFor="reg-pass" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                      Password
                    </label>
                    <div className="relative">
                      <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                      <input
                        id="reg-pass"
                        type="password"
                        required
                        minLength={6}
                        value={regPass}
                        onChange={(e) => setRegPass(e.target.value)}
                        placeholder="Minimum 6 characters"
                        className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm focus:outline-none transition-colors"
                      />
                    </div>
                  </div>

                  {emailOtpConfig.requireOnRegister && regOtpSent && (
                    <div className="space-y-2.5 pt-1">
                      <div className="px-3.5 py-2.5 rounded-xl bg-emerald-500/10 border border-emerald-500/25 text-emerald-700 dark:text-emerald-300 text-xs flex items-center justify-between gap-2">
                        <span className="inline-flex items-center gap-1.5 font-medium truncate">
                          <CheckCircle2 className="w-4 h-4 shrink-0" />
                          OTP sent to {regEmail.trim()}
                        </span>
                        <button
                          type="button"
                          disabled={regCooldown > 0 || regSendingOtp}
                          onClick={() => void handleSendRegisterOtp()}
                          className="font-semibold underline disabled:no-underline disabled:opacity-60 cursor-pointer shrink-0 inline-flex items-center gap-1"
                        >
                          <RefreshCw className={`w-3 h-3 ${regSendingOtp ? 'animate-spin' : ''}`} />
                          {regCooldown > 0 ? `${regCooldown}s` : 'Resend'}
                        </button>
                      </div>

                      <div>
                        <label htmlFor="reg-otp" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                          Gmail Verification OTP (6 digits)
                        </label>
                        <div className="relative">
                          <ShieldCheck className="w-4 h-4 text-emerald-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="reg-otp"
                            type="text"
                            inputMode="numeric"
                            maxLength={6}
                            required
                            value={regOtp}
                            onChange={(e) => setRegOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                            placeholder="Enter 6-digit OTP"
                            className="w-full min-h-[46px] pl-10 pr-4 py-2.5 rounded-xl glass-input text-sm font-mono tracking-[0.25em] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>
                    </div>
                  )}

                  <button
                    type="submit"
                    disabled={regLoading || regSendingOtp}
                    className="w-full min-h-[48px] py-3 rounded-xl btn-premium disabled:opacity-60 text-white font-semibold text-sm cursor-pointer"
                  >
                    {emailOtpConfig.requireOnRegister
                      ? !regOtpSent
                        ? regSendingOtp
                          ? 'Sending Verification OTP…'
                          : 'Send Gmail OTP & Continue'
                        : regLoading
                          ? 'Verifying & Creating Account…'
                          : 'Verify OTP & Create Account'
                      : regLoading
                        ? 'Creating account…'
                        : 'Register'}
                  </button>
                </form>

                <div className="mt-5 pt-5 border-t border-slate-100 dark:border-slate-800 text-center">
                  <p className="text-sm text-slate-600 dark:text-slate-400">
                    Already registered?{' '}
                    <button
                      type="button"
                      onClick={() => navigateStore('login')}
                      className="text-emerald-700 dark:text-emerald-400 font-semibold hover:underline"
                    >
                      Sign in
                    </button>
                  </p>
                </div>
              </div>
            </motion.section>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
};
