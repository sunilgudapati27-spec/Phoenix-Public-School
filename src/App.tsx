/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Shield, User, Users, Globe, CheckCircle2, Lock, 
  ChevronRight, Sparkles, AlertCircle, RefreshCw 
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
      return <AdminDashboard user={activeUser} onLogout={handleLogout} />;
    } else if (activeUser.role === 'TEACHER') {
      return <TeacherDashboard user={activeUser} onLogout={handleLogout} />;
    } else {
      return <ParentDashboard user={activeUser} onLogout={handleLogout} />;
    }
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 flex flex-col justify-between font-sans selection:bg-maroon-500/20 selection:text-maroon-900" id="main-application-frame">
      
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
            RIGHT PANEL: VERY DARK NAVY SIGN-IN SELECTION
            ========================================================= */}
        <section 
          className="w-full lg:w-1/2 bg-slate-50 p-8 md:p-14 lg:p-20 flex flex-col justify-between shrink-0 font-sans"
          id="right-signin-panel"
        >
          {/* Top-Right State & Language Selector */}
          <div className="flex justify-between items-center gap-4 relative z-20" id="language-switcher-bar">
            {/* Database / Sandbox Mode Toggle */}
            <div className="flex items-center gap-2" id="database-mode-container">
              <span className="text-[10px] font-mono text-slate-550 uppercase tracking-wider font-bold">ERP Engine:</span>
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
                <span className={`w-1.5 h-1.5 rounded-full ${isUsingMockFirebase ? 'bg-gold-505 animate-pulse' : 'bg-maroon-555 animate-pulse'}`} />
                <span>{isUsingMockFirebase ? 'Sandbox Demo Mode' : 'Live Firebase Cloud'}</span>
              </button>
            </div>

            <button
              onClick={toggleLanguage}
              className="flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white py-2 px-3 text-xs font-semibold hover:bg-slate-100 hover:border-slate-350 transition-all font-mono pointer-events-auto cursor-pointer text-slate-755 shadow-sm"
              id="language-btn"
            >
              <Globe className="w-3.5 h-3.5 text-slate-500" />
              <span>{lang}</span>
            </button>
          </div>

          {/* Center Sign In selection boxes */}
          <div className="my-auto max-w-md w-full mx-auto space-y-8" id="right-center-auth">
            <div className="space-y-1">
              <h3 className="text-2xl font-bold tracking-tight text-slate-900 md:text-3xl">Sign In</h3>
              <p className="text-sm text-slate-500 font-semibold font-sans">To access your educational ecosystem, select your role below.</p>
            </div>

            {/* Clickable list of roles */}
            <div className="space-y-4" id="role-selection-grid">
              
              {/* Option 1: School Administrator */}
              <button 
                onClick={() => handleOpenOtpModal('ADMIN')}
                className="w-full text-left rounded-2xl border border-slate-200 bg-white p-5 hover:bg-maroon-50/50 hover:border-maroon-500/40 hover:shadow-md transition-all group flex items-start gap-4 cursor-pointer shadow-sm"
                id="role-card-admin"
              >
                <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 group-hover:bg-maroon-100 group-hover:text-maroon-800 group-hover:border-maroon-250 transition-colors">
                  <Shield className="w-5 h-5" />
                </div>
                <div className="flex-grow space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-800 group-hover:text-maroon-900 transition-colors">Administrator</h4>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-maroon-800 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-mono font-medium">Use registered admin number</p>
                </div>
              </button>

              {/* Option 2: Teacher / Staff */}
              <button 
                onClick={() => handleOpenOtpModal('TEACHER')}
                className="w-full text-left rounded-2xl border border-slate-200 bg-white p-5 hover:bg-gold-50/50 hover:border-gold-505/40 hover:shadow-md transition-all group flex items-start gap-4 cursor-pointer shadow-sm"
                id="role-card-staff"
              >
                <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 group-hover:bg-gold-100 group-hover:text-gold-800 group-hover:border-gold-250 transition-colors">
                  <User className="w-5 h-5" />
                </div>
                <div className="flex-grow space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-800 group-hover:text-gold-900 transition-colors">Staff Member</h4>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-gold-800 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-mono font-medium">Use your school-registered number</p>
                </div>
              </button>

              {/* Option 3: Parent / Guardian */}
              <button 
                onClick={() => handleOpenOtpModal('PARENT')}
                className="w-full text-left rounded-2xl border border-slate-200 bg-white p-5 hover:bg-maroon-50/50 hover:border-maroon-550/40 hover:shadow-md transition-all group flex items-start gap-4 cursor-pointer shadow-sm"
                id="role-card-parent"
              >
                <div className="p-3 rounded-xl bg-slate-100 border border-slate-200 text-slate-500 group-hover:bg-maroon-100 group-hover:text-maroon-850 group-hover:border-maroon-250 transition-colors">
                  <Users className="w-5 h-5" />
                </div>
                <div className="flex-grow space-y-1.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-slate-800 group-hover:text-maroon-900 transition-colors">Parent / Guardian</h4>
                    <ChevronRight className="w-4 h-4 text-slate-400 group-hover:text-maroon-800 group-hover:translate-x-1 transition-all" />
                  </div>
                  <p className="text-xs text-slate-500 leading-relaxed font-mono font-medium">Use the number given during admission</p>
                </div>
              </button>

            </div>
          </div>

          {/* Bottom security assurance notes */}
          <div className="flex flex-col items-center gap-1 text-center justify-center pt-8 text-[11px] text-slate-400 font-sans" id="right-footer-security-text">
            <p>OTP is real-time and valid for 10 minutes</p>
            <div className="flex items-center gap-1.5 text-[10px] text-slate-500 font-mono mt-1 font-semibold">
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
      />

    </div>
  );
}
