/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, User, Users, Globe, CheckCircle2, Lock, 
  ChevronRight, Sparkles, AlertCircle, RefreshCw, Sun, Moon 
} from 'lucide-react';
import { UserRole, UserProfile } from './types';
import { getActiveSession, logoutSession, isUsingMockFirebase, setUseMockFirebase } from './firebase';
import OtpModal from './components/OtpModal';

// Role Dashboards imports
import AdminDashboard from './components/AdminDashboard';
import TeacherDashboard from './components/TeacherDashboard';
import ParentDashboard from './components/ParentDashboard';

export default function App() {
  const [activeUser, setActiveUser] = useState<UserProfile | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserRole>('PARENT');
  const [toastMessage, setToastMessage] = useState('');
  const [lang, setLang] = useState('EN');
  const [showLanguageAlert, setShowLanguageAlert] = useState(false);
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    return (localStorage.getItem('phoenix_erp_theme') as 'light' | 'dark') || 'light';
  });

  // Sync theme class to document element
  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    const nextTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(nextTheme);
    localStorage.setItem('phoenix_erp_theme', nextTheme);
  };

  // Check active session on boot
  useEffect(() => {
    const session = getActiveSession();
    if (session) {
      setActiveUser(session);
    }
  }, []);

  const handleOpenOtpModal = (role: UserRole) => {
    setSelectedRole(role);
    setIsModalOpen(true);
  };

  const handleLoginSuccess = (user: UserProfile) => {
    setIsModalOpen(false);
    setActiveUser(user);
    
    // Fire beautiful success toast
    setToastMessage(`Welcome back, ${user.name}! Accessing ${user.role} Dashboard...`);
    setTimeout(() => {
      setToastMessage('');
    }, 4000);
  };

  const handleLogout = () => {
    logoutSession();
    setActiveUser(null);
    setToastMessage('Signed out of Phoenix ERP safely.');
    setTimeout(() => {
      setToastMessage('');
    }, 3000);
  };

  const toggleLanguage = () => {
    const nextLang = lang === 'EN' ? 'HI' : lang === 'HI' ? 'ES' : 'EN';
    setLang(nextLang);
    setShowLanguageAlert(true);
    setTimeout(() => setShowLanguageAlert(false), 2500);
  };

  // If there is an active logged-in session, direct to the appropriate ERP module!
  if (activeUser) {
    if (activeUser.role === 'ADMIN') {
      return <AdminDashboard user={activeUser} onLogout={handleLogout} theme={theme} toggleTheme={toggleTheme} />;
    } else if (activeUser.role === 'TEACHER') {
      return <TeacherDashboard user={activeUser} onLogout={handleLogout} theme={theme} toggleTheme={toggleTheme} />;
    } else {
      return <ParentDashboard user={activeUser} onLogout={handleLogout} theme={theme} toggleTheme={toggleTheme} />;
    }
  }

  return (
    <div className={`min-h-screen flex flex-col justify-between font-sans selection:bg-maroon-500/20 selection:text-maroon-900 transition-colors duration-300 ${
      theme === 'dark' ? 'bg-zinc-950 text-zinc-100' : 'bg-slate-50 text-slate-900'
    }`} id="main-application-frame">
      
      {/* Toast Alert overlay */}
      {toastMessage && (
        <div 
          className="fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-2xl border border-gold-200 bg-white/95 backdrop-blur-md py-4 px-6 text-maroon-900 shadow-xl flex items-center gap-3 animate-fade-in shrink-0" 
          id="global-success-toast"
        >
          <div className="p-1 h-7 w-7 rounded-full bg-gold-50 text-gold-700 flex items-center justify-center">
            <CheckCircle2 className="w-5 h-5 flex-shrink-0" />
          </div>
          <span className="font-semibold text-sm tracking-tight">{toastMessage}</span>
        </div>
      )}

      {/* Language Switch Overlay Toast */}
      {showLanguageAlert && (
        <div className="fixed top-24 right-6 z-50 rounded-xl bg-white border border-slate-200 p-3.5 text-xs text-slate-700 shadow-md" id="language-switcher-indicator">
          🌐 Dashboard set to: <strong>{lang === 'EN' ? 'English (Global)' : lang === 'HI' ? 'Hindi (हिन्दी)' : 'Spanish (Español)'}</strong>
        </div>
      )}

      {/* Left/Right Container */}
      <div className="flex-grow flex flex-col lg:flex-row w-full h-full min-h-screen" id="split-layout-grid">
        
        {/* =========================================================
            LEFT PANEL: GRADIENT SIDE
            ========================================================= */}
        <section 
          className="w-full lg:w-1/2 bg-maroon-950 p-8 md:p-14 lg:p-20 flex flex-col justify-between relative overflow-hidden shrink-0 border-r border-gold-950/20"
          id="left-gradient-panel"
        >
          {/* Subtle cosmic background glow effects */}
          <div className="absolute -bottom-40 -left-40 h-96 w-96 rounded-full bg-gold-400/5 blur-[120px] pointer-events-none" />
          <div className="absolute top-40 right-20 h-80 w-80 rounded-full bg-maroon-800/15 blur-[100px] pointer-events-none" />

          {/* Part 1: Top School Identity Brand */}
          <div className="relative z-10 flex items-center gap-4.5" id="school-logo-identity">
            {/* Elegant Geometric Phoenix Logo Square */}
            <div className="h-14 w-14 rounded-2xl bg-maroon-850 p-2.5 flex items-center justify-center border border-gold-500/30 shadow-lg shadow-maroon-950/50">
              <svg className="w-full h-full text-gold-300 animate-pulse" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 2L2 7l10 5 10-5-10-5z" />
                <path d="M2 17l10 5 10-5M2 12l10 5 10-5" />
              </svg>
            </div>
            <div>
              <p className="text-base font-bold text-white tracking-wider leading-none uppercase">
                Phoenix Public School
              </p>
              <p className="text-[10px] text-gold-250 font-mono tracking-widest mt-1 uppercase font-bold leading-none">
                Institutional Management Suite
              </p>
            </div>
          </div>

          {/* Part 2: Main Captivating Editorial Headings */}
          <div className="relative z-10 my-16 lg:my-0 space-y-6 max-w-lg" id="left-center-editorial">
            {/* Security Pill Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-gold-500/20 bg-gold-500/10 px-4 py-1.5 text-xs font-semibold text-gold-300">
              <Lock className="w-3.5 h-3.5 text-gold-400" />
              <span>SECURE PHONE LOGIN</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-extrabold tracking-tight text-white leading-[1.1]" id="hero-gradient-text">
              Elevate your
              <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400 font-extrabold">
                Educational
              </span>
              <br />
              Ecosystem.
            </h2>

            <p className="text-sm md:text-base text-gold-50/60 leading-relaxed max-w-md font-sans">
              One platform for admissions, finance, attendance, academics and parent engagement — secured entirely with state-of-the-art OTP verification.
            </p>

            {/* Read-only Role Overview List */}
            <div className="pt-6 space-y-3 hidden sm:block" id="left-role-overview-list font-sans">
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm">
                <div className="p-1.5 rounded-lg bg-gold-500/10 text-gold-400">
                  <Shield className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-none">Administrator Portal</p>
                  <p className="text-[11px] text-gold-100/50 mt-1">Full access to enrollment statistics and finance dashboards.</p>
                </div>
              </div>
              
              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm">
                <div className="p-1.5 rounded-lg bg-maroon-500/20 text-maroon-300">
                  <User className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-none">Classroom Faculty</p>
                  <p className="text-[11px] text-gold-100/50 mt-1">Manage roll-call rosters and release homework guidelines.</p>
                </div>
              </div>

              <div className="flex items-center gap-3 p-3 rounded-xl bg-white/5 border border-white/5 backdrop-blur-sm">
                <div className="p-1.5 rounded-lg bg-gold-500/15 text-gold-300">
                  <Users className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-bold text-white leading-none">Parent & Guardian Gate</p>
                  <p className="text-[11px] text-gold-100/50 mt-1">Directly monitor grades, trace attendance, and settle tuition fee invoices.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Part 3: Lower branding metadata */}
          <div className="relative z-10 text-[11px] text-maroon-300/40 font-mono mt-8 lg:mt-0" id="left-footer-copyright">
            © 2026 Phoenix Public School • Secure & Encrypted
          </div>
        </section>

        {/* =========================================================
            RIGHT PANEL: HIGHLY COLORFUL & THEMED SIGN-IN
            ========================================================= */}
        <section 
          className={`w-full lg:w-1/2 p-8 md:p-14 lg:p-20 flex flex-col justify-between shrink-0 font-sans relative overflow-hidden transition-colors duration-300 ${
            theme === 'dark' 
              ? 'bg-zinc-950 text-zinc-100' 
              : 'bg-gradient-to-tr from-rose-50/45 via-sky-50/25 to-amber-50/45'
          }`}
          id="right-signin-panel"
        >
          {/* Decorative glowing ambient colorful blobs */}
          <div className={`absolute top-1/4 left-1/3 h-72 w-72 rounded-full blur-[100px] pointer-events-none opacity-40 transition-all duration-700 ${
            theme === 'dark' ? 'bg-maroon-800/20' : 'bg-rose-300/30'
          }`} />
          <div className={`absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full blur-[120px] pointer-events-none opacity-45 transition-all duration-700 ${
            theme === 'dark' ? 'bg-gold-600/10' : 'bg-amber-200/40'
          }`} />
          <div className={`absolute top-10 right-10 h-48 w-48 rounded-full blur-[80px] pointer-events-none opacity-30 transition-all duration-700 ${
            theme === 'dark' ? 'bg-emerald-600/10' : 'bg-pink-100/30'
          }`} />

          {/* Top-Right Controls */}
          <div className="flex justify-between items-center gap-4 relative z-20" id="controls-top-right">
            {/* Database / Sandbox Mode Toggle */}
            <div className="flex items-center gap-2" id="database-mode-container">
              <span className={`text-[10px] font-mono uppercase tracking-wider font-extrabold ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-550'}`}>ERP Engine:</span>
              <button
                onClick={() => {
                  setUseMockFirebase(!isUsingMockFirebase);
                }}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[11px] font-mono font-bold transition-all border ${
                  isUsingMockFirebase 
                    ? 'bg-gold-50 text-gold-800 border-gold-200 hover:bg-gold-100 cursor-pointer shadow-sm' 
                    : 'bg-maroon-50 text-maroon-800 border-maroon-200 hover:bg-maroon-100 cursor-pointer shadow-sm'
                }`}
                title="Toggle Live Firebase connection vs Frictionless Offline Simulation"
                id="firebase-sandbox-toggle"
              >
                <span className={`w-1.5 h-1.5 rounded-full ${isUsingMockFirebase ? 'bg-gold-505 animate-pulse' : 'bg-maroon-555'}`} />
                <span>{isUsingMockFirebase ? 'Sandbox Demo Mode' : 'Live Firebase Cloud'}</span>
              </button>
            </div>

            <div className="flex items-center gap-2" id="language-switcher-bar">
              {/* Theme Switcher Button */}
              <button
                onClick={toggleTheme}
                className={`flex items-center justify-center p-2 rounded-xl border transition-all pointer-events-auto cursor-pointer shadow-sm ${
                  theme === 'dark' 
                    ? 'border-zinc-700 bg-zinc-900 text-gold-300 hover:bg-zinc-800' 
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
                title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
                id="theme-toggle-btn"
              >
                {theme === 'light' ? (
                  <Moon className="w-4 h-4 text-maroon-700" />
                ) : (
                  <Sun className="w-4 h-4 text-gold-300 animate-pulse" />
                )}
              </button>

              <button
                onClick={toggleLanguage}
                className={`flex items-center gap-1.5 rounded-xl border py-2 px-3 text-xs font-semibold transition-all font-mono pointer-events-auto cursor-pointer shadow-sm ${
                  theme === 'dark'
                    ? 'border-zinc-700 bg-zinc-900 text-zinc-300 hover:bg-zinc-800'
                    : 'border-slate-200 bg-white text-slate-755 hover:bg-slate-100'
                }`}
                id="language-btn"
              >
                <Globe className={`w-3.5 h-3.5 ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-500'}`} />
                <span>{lang}</span>
              </button>
            </div>
          </div>

          {/* Center Sign In selection boxes */}
          <div className="my-auto max-w-md w-full mx-auto space-y-8 relative z-10" id="right-center-auth">
            <div className="space-y-1.5">
              <h3 className={`text-3xl font-extrabold tracking-tight ${
                theme === 'dark'
                  ? 'text-transparent bg-clip-text bg-gradient-to-r from-white via-gold-200 to-gold-400'
                  : 'text-transparent bg-clip-text bg-gradient-to-r from-maroon-900 via-rose-700 to-gold-600'
              }`}>Sign In</h3>
              <p className={`text-sm font-semibold font-sans ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-500'}`}>To access your educational ecosystem, select your role below.</p>
            </div>

            {/* Clickable list of roles */}
            <div className="space-y-4.5" id="role-selection-grid">
              
              {/* Option 1: School Administrator */}
              <button 
                onClick={() => handleOpenOtpModal('ADMIN')}
                className={`w-full text-left rounded-2xl border p-5 transition-all group flex items-start gap-4 cursor-pointer shadow-md hover:shadow-xl hover:scale-[1.01] relative overflow-hidden ${
                  theme === 'dark' 
                    ? 'border-zinc-800/80 bg-zinc-900/70 hover:bg-zinc-900/95 hover:border-maroon-500/50' 
                    : 'border-maroon-100/80 bg-white hover:bg-gradient-to-r hover:from-maroon-50/50 hover:to-gold-50/30'
                }`}
                id="role-card-admin"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-maroon-600/5 to-transparent rounded-full blur-xl pointer-events-none" />
                <div className={`p-3.5 rounded-2xl border transition-all ${
                  theme === 'dark'
                    ? 'bg-zinc-800/80 border-zinc-700 text-maroon-400 group-hover:bg-maroon-950/40 group-hover:text-maroon-305'
                    : 'bg-maroon-50 border-maroon-100 text-maroon-700 group-hover:bg-maroon-100 group-hover:border-maroon-200'
                }`}>
                  <Shield className="w-5.5 h-5.5" />
                </div>
                <div className="flex-grow space-y-1 relative z-10">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm font-extrabold transition-colors ${
                      theme === 'dark' ? 'text-zinc-100 group-hover:text-maroon-400' : 'text-maroon-950'
                    }`}>Administrator Portal</h4>
                    <ChevronRight className={`w-4 h-4 transition-all ${
                      theme === 'dark' ? 'text-zinc-650 group-hover:text-maroon-405 group-hover:translate-x-1' : 'text-slate-400 group-hover:text-maroon-750 group-hover:translate-x-1'
                    }`} />
                  </div>
                  <p className={`text-xs font-semibold leading-relaxed font-sans ${theme === 'dark' ? 'text-zinc-500' : 'text-slate-500'}`}>Demo Account Available (ending with 9999)</p>
                </div>
              </button>

              {/* Option 2: Teacher / Staff */}
              <button 
                onClick={() => handleOpenOtpModal('TEACHER')}
                className={`w-full text-left rounded-2xl border p-5 transition-all group flex items-start gap-4 cursor-pointer shadow-md hover:shadow-xl hover:scale-[1.01] relative overflow-hidden ${
                  theme === 'dark' 
                    ? 'border-zinc-800/80 bg-zinc-900/70 hover:bg-zinc-900/95 hover:border-gold-500/50' 
                    : 'border-gold-150/70 bg-white hover:bg-gradient-to-r hover:from-gold-50/50 hover:to-rose-50/30'
                }`}
                id="role-card-staff"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-gold-500/5 to-transparent rounded-full blur-xl pointer-events-none" />
                <div className={`p-3.5 rounded-2xl border transition-all ${
                  theme === 'dark'
                    ? 'bg-zinc-800/80 border-zinc-700 text-gold-400 group-hover:bg-gold-950/40 group-hover:text-gold-305'
                    : 'bg-gold-50 border-gold-150 text-gold-700 group-hover:bg-gold-100 group-hover:border-gold-200'
                }`}>
                  <User className="w-5.5 h-5.5" />
                </div>
                <div className="flex-grow space-y-1 relative z-10">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm font-extrabold transition-colors ${
                      theme === 'dark' ? 'text-zinc-100 group-hover:text-gold-400' : 'text-gold-850'
                    }`}>Teacher & Faculty</h4>
                    <ChevronRight className={`w-4 h-4 transition-all ${
                      theme === 'dark' ? 'text-zinc-650 group-hover:text-gold-405 group-hover:translate-x-1' : 'text-slate-400 group-hover:text-gold-750 group-hover:translate-x-1'
                    }`} />
                  </div>
                  <p className={`text-xs font-semibold leading-relaxed font-sans ${theme === 'dark' ? 'text-zinc-500' : 'text-slate-500'}`}>Demo Account Available (ending with 8888)</p>
                </div>
              </button>

              {/* Option 3: Parent / Guardian */}
              <button 
                onClick={() => handleOpenOtpModal('PARENT')}
                className={`w-full text-left rounded-2xl border p-5 transition-all group flex items-start gap-4 cursor-pointer shadow-md hover:shadow-xl hover:scale-[1.01] relative overflow-hidden ${
                  theme === 'dark' 
                    ? 'border-zinc-800/80 bg-zinc-900/70 hover:bg-zinc-900/95 hover:border-rose-500/50' 
                    : 'border-rose-100/80 bg-white hover:bg-gradient-to-r hover:from-rose-50/50 hover:to-gold-50/30'
                }`}
                id="role-card-parent"
              >
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-rose-500/5 to-transparent rounded-full blur-xl pointer-events-none" />
                <div className={`p-3.5 rounded-2xl border transition-all ${
                  theme === 'dark'
                    ? 'bg-zinc-800/80 border-zinc-700 text-rose-450 group-hover:bg-rose-950/40 group-hover:text-rose-350'
                    : 'bg-rose-50 border-rose-100 text-rose-700 group-hover:bg-rose-100 group-hover:border-rose-200'
                }`}>
                  <Users className="w-5.5 h-5.5" />
                </div>
                <div className="flex-grow space-y-1 relative z-10">
                  <div className="flex items-center justify-between">
                    <h4 className={`text-sm font-extrabold transition-colors ${
                      theme === 'dark' ? 'text-zinc-100 group-hover:text-zinc-350' : 'text-slate-800'
                    }`}>Parent & Guardian Gate</h4>
                    <ChevronRight className={`w-4 h-4 transition-all ${
                      theme === 'dark' ? 'text-zinc-650 group-hover:text-zinc-350 group-hover:translate-x-1' : 'text-slate-400 group-hover:text-rose-750 group-hover:translate-x-1'
                    }`} />
                  </div>
                  <p className={`text-xs font-semibold leading-relaxed font-sans ${theme === 'dark' ? 'text-zinc-500' : 'text-slate-500'}`}>Demo Account Available (ending with 7777)</p>
                </div>
              </button>

            </div>
          </div>

          {/* Bottom security assurance notes */}
          <div className="flex flex-col items-center gap-1.5 text-center justify-center pt-8 text-[11px] text-slate-400 font-sans relative z-10" id="right-footer-security-text">
            <p className={theme === 'dark' ? 'text-zinc-500' : 'text-slate-400'}>OTP is real-time and valid for 10 minutes</p>
            <div className={`flex items-center gap-1.5 text-[10px] font-mono mt-1 font-semibold ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-500'}`}>
              <span>🛡️</span> {isUsingMockFirebase ? 'Demo Sandbox Active • Local Storage DB' : 'Enterprise Firebase Active • Live Cloud Firestore'}
            </div>
          </div>
        </section>

      </div>

      {/* RENDER OTP OVERLAY SCREEN */}
      <OtpModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        role={selectedRole}
        onLoginSuccess={handleLoginSuccess}
        theme={theme}
      />

    </div>
  );
}
