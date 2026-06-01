/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Shield, User, Users, X, Phone, ArrowRight, RefreshCw, Key, Sparkles } from 'lucide-react';
import { UserRole, UserProfile } from '../types';
import { simulateSendOtp, simulateVerifyOtpAndLogin, isUsingMockFirebase, realSendOtp, realVerifyOtp } from '../firebase';

interface OtpModalProps {
  isOpen: boolean;
  onClose: () => void;
  role: UserRole;
  onLoginSuccess: (user: UserProfile) => void;
  theme?: 'light' | 'dark';
}

export default function OtpModal({ isOpen, onClose, role, onLoginSuccess, theme = 'light' }: OtpModalProps) {
  const [phoneNumber, setPhoneNumber] = useState('');
  const [step, setStep] = useState<'PHONE' | 'OTP'>('PHONE');
  const [otp, setOtp] = useState<string[]>(Array(6).fill(''));
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [verificationId, setVerificationId] = useState('');
  const [demoCode, setDemoCode] = useState('');
  const [resendTimer, setResendTimer] = useState(0);
  const [confirmationResult, setConfirmationResult] = useState<any>(null);

  const otpInputsRef = useRef<HTMLInputElement[]>([]);

  // Reset states on opening or changing role
  useEffect(() => {
    if (isOpen) {
      setPhoneNumber('');
      setStep('PHONE');
      setOtp(Array(6).fill(''));
      setError('');
      setLoading(false);
      setConfirmationResult(null);
    }
  }, [isOpen, role]);

  // Handle countdown for resend
  useEffect(() => {
    let interval: any;
    if (resendTimer > 0) {
      interval = setInterval(() => {
        setResendTimer((prev) => prev - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [resendTimer]);

  if (!isOpen) return null;

  // Role Metadata
  const roleMeta = {
    ADMIN: {
      title: 'School Administrator',
      icon: <Shield className="w-6 h-6 text-maroon-700" />,
      themeColor: 'maroon',
      demoSuf: '9999',
      demoCode: '999999',
      placeholder: '99999 99999'
    },
    TEACHER: {
      title: 'Teacher or Staff Member',
      icon: <User className="w-6 h-6 text-gold-550" />,
      themeColor: 'gold',
      demoSuf: '8888',
      demoCode: '888888',
      placeholder: '88888 88888'
    },
    PARENT: {
      title: 'Parent or Guardian',
      icon: <Users className="w-6 h-6 text-maroon-800" />,
      themeColor: 'maroon_parent',
      demoSuf: '7777',
      demoCode: '777777',
      placeholder: '77777 77777'
    }
  }[role];

  // Helper to pre-fill demo number for quick testing convenience
  const handlePreFillDemo = () => {
    setPhoneNumber(`999999${roleMeta.demoSuf}`);
    setError('');
  };

  const validatePhone = (phone: string) => {
    const numeric = phone.replace(/\D/g, '');
    return numeric.length >= 10 && numeric.length <= 15;
  };

  const handleSendOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const trimmed = phoneNumber.trim();
    if (!trimmed) {
      setError('Please enter a phone number.');
      return;
    }

    if (!validatePhone(trimmed)) {
      setError('Please enter a valid 10-digit mobile number.');
      return;
    }

    setLoading(true);

    try {
      const fullPhone = trimmed.startsWith('+') ? trimmed : `+91${trimmed.replace(/\s/g, '')}`;
      
      if (isUsingMockFirebase) {
        // Trigger simulation
        const { verificationId: vId, demoCode: code } = await simulateSendOtp(fullPhone, role);
        setVerificationId(vId);
        setDemoCode(code);
      } else {
        // Trigger live regional Firebase Phone Auth
        const confirmation = await realSendOtp(fullPhone, "recaptcha-container");
        setConfirmationResult(confirmation);
        setDemoCode("SMS");
        setVerificationId("live_sms_payload");
      }
      
      setStep('OTP');
      setResendTimer(30); // 30 seconds resend countdown
      
      // Auto-focus first input of OTP
      setTimeout(() => {
        if (otpInputsRef.current[0]) {
          otpInputsRef.current[0].focus();
        }
      }, 100);
    } catch (err: any) {
      setError(err?.message || 'Failed to send OTP. Please check your network and configuration.');
    } finally {
      setLoading(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendTimer > 0) return;
    setError('');
    setLoading(true);
    try {
      const fullPhone = phoneNumber.startsWith('+') ? phoneNumber : `+91${phoneNumber.replace(/\s/g, '')}`;
      
      if (isUsingMockFirebase) {
        const { verificationId: vId, demoCode: code } = await simulateSendOtp(fullPhone, role);
        setVerificationId(vId);
        setDemoCode(code);
      } else {
        const confirmation = await realSendOtp(fullPhone, "recaptcha-container");
        setConfirmationResult(confirmation);
        setDemoCode("SMS");
        setVerificationId("live_sms_payload");
      }
      
      setOtp(Array(6).fill(''));
      setResendTimer(30);
      setError('');
      if (otpInputsRef.current[0]) {
        otpInputsRef.current[0].focus();
      }
    } catch (err: any) {
      setError(err?.message || 'Failed to resend OTP.');
    } finally {
      setLoading(false);
    }
  };

  const handleOtpChange = (element: HTMLInputElement, index: number) => {
    const val = element.value;
    if (isNaN(Number(val))) return;

    const newOtp = [...otp];
    // Keep only the last typed character
    newOtp[index] = val ? val[val.length - 1] : '';
    setOtp(newOtp);

    // Dynamic focus shifts forward
    if (val && index < 5) {
      otpInputsRef.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (e: React.KeyboardEvent<HTMLInputElement>, index: number) => {
    if (e.key === 'Backspace') {
      const newOtp = [...otp];
      if (!otp[index] && index > 0) {
        // If current box is empty, go backward and clear
        newOtp[index - 1] = '';
        setOtp(newOtp);
        otpInputsRef.current[index - 1]?.focus();
      } else {
        // Just clear current box
        newOtp[index] = '';
        setOtp(newOtp);
      }
    }
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const completedOtp = otp.join('');
    if (completedOtp.length < 6) {
      setError('Please enter the complete 6-digit passcode.');
      return;
    }

    setLoading(true);
    try {
      if (isUsingMockFirebase) {
        const user = await simulateVerifyOtpAndLogin(verificationId, completedOtp);
        onLoginSuccess(user);
      } else {
        if (!confirmationResult) {
          throw new Error("No active credentials confirmation process. Please request a new OTP.");
        }
        const user = await realVerifyOtp(confirmationResult, completedOtp, role);
        onLoginSuccess(user);
      }
    } catch (err: any) {
      setError(err?.message || 'Access Denied. Verification failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 font-sans" id="otp-modal-container">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-950/40 backdrop-blur-md transition-opacity animate-fade-in" 
        onClick={onClose}
        id="otp-modal-backdrop"
      />

      {/* Modal Card */}
      <div 
        className={`relative w-full max-w-md overflow-hidden rounded-2xl border p-6 shadow-2xl transition-all md:p-8 ${
          theme === 'dark' ? 'border-zinc-800 bg-zinc-900 text-zinc-100' : 'border-slate-200 bg-white text-slate-900'
        }`}
        id="otp-modal-body"
      >
        {/* Soft shadow backgrounds */}
        <div className="absolute -top-24 -left-24 h-48 w-48 rounded-full bg-maroon-500/10 blur-3xl pointer-events-none" />
        <div className={`absolute -bottom-24 -right-24 h-48 w-48 rounded-full blur-3xl pointer-events-none ${theme === 'dark' ? 'bg-zinc-800/20' : 'bg-slate-50'}`} />

        {/* Close Button */}
        <button 
          onClick={onClose}
          className={`absolute top-4 right-4 rounded-full p-1.5 transition-colors cursor-pointer ${
            theme === 'dark' ? 'text-zinc-400 hover:bg-zinc-805 hover:text-zinc-200' : 'text-slate-400 hover:bg-slate-100 hover:text-slate-600'
          }`}
          aria-label="Close dialog"
          id="close-otp-modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex flex-col items-center text-center mt-2 mb-6" id="otp-modal-header">
          <div className={`flex items-center justify-center w-12 h-12 rounded-xl border mb-4 shadow-inner ${
            theme === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-slate-50 border-slate-200'
          }`}>
            {roleMeta.icon}
          </div>
          <h3 className={`text-xl font-bold tracking-tight ${theme === 'dark' ? 'text-zinc-100' : 'text-slate-900'}`}>{roleMeta.title}</h3>
          <p className="text-[10px] text-gold-650 mt-1 uppercase tracking-widest font-mono font-semibold font-bold">OTP Portal Secure Gate</p>
        </div>

        {error && (
          <div className="mb-5 rounded-lg bg-red-50 border border-red-200 p-3 text-sm text-red-800" id="otp-error-alert">
            <p className="font-semibold text-red-900">Encountered Error</p>
            <p className="text-xs mt-0.5">{error}</p>
          </div>
        )}

        {step === 'PHONE' ? (
          /* --- PHASE 1: PHONE INPUT --- */
          <form onSubmit={handleSendOtp} className="space-y-5" id="phone-entry-form">
            <div>
              <label htmlFor="mobile-input" className={`block text-sm font-semibold mb-2 font-sans ${theme === 'dark' ? 'text-zinc-300' : 'text-slate-750'}`}>
                Enter your mobile number
              </label>
              
              <div className="relative rounded-lg shadow-sm">
                <div className={`absolute inset-y-0 left-0 flex items-center pr-1 pl-3 font-mono border-r ${
                  theme === 'dark' ? 'text-zinc-500 border-zinc-700' : 'text-slate-400 border-slate-200/80'
                }`}>
                  <Phone className="w-4 h-4 mr-2 text-maroon-700" />
                  <span className={`text-sm font-bold ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-600'}`}>+91</span>
                </div>
                <input
                  id="mobile-input"
                  type="tel"
                  required
                  placeholder={roleMeta.placeholder}
                  value={phoneNumber}
                  onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                  className={`block w-full rounded-xl border py-3.5 pl-20 pr-4 font-mono placeholder-slate-450 focus:ring-1 outline-none transition-all text-base ${
                    theme === 'dark' 
                      ? 'bg-zinc-800 border-zinc-700 text-white focus:border-maroon-700 focus:ring-maroon-700/30' 
                      : 'bg-slate-50 border-slate-200 text-slate-950 focus:border-maroon-700 focus:ring-maroon-700/30'
                  }`}
                />
              </div>
            </div>

            {/* Quick Demo Pre-fill helper badge */}
            <div className={`rounded-xl border p-3.5 text-xs ${
              theme === 'dark' 
                ? 'border-zinc-700 bg-zinc-805/60 text-zinc-300' 
                : 'border-gold-150 bg-gold-50/50 text-maroon-900'
            }`} id="demo-badge-helper font-sans">
              <div className="flex items-start">
                <Sparkles className={`w-4 h-4 mr-2 mt-0.5 flex-shrink-0 animate-pulse ${theme === 'dark' ? 'text-gold-400' : 'text-gold-600'}`} />
                <div className="space-y-1">
                  <p className={`font-bold text-[12px] ${theme === 'dark' ? 'text-zinc-100' : 'text-maroon-950'}`}>Pre-seeded Demo Account Detected</p>
                  <p className={`leading-relaxed mt-0.5 font-medium ${theme === 'dark' ? 'text-zinc-400' : 'text-slate-600'}`}>
                    Click below to prefill simulation credentials for frictionless instant auth.
                  </p>
                  <button
                    type="button"
                    onClick={handlePreFillDemo}
                    className={`mt-1.5 inline-flex items-center font-bold hover:underline transition-all cursor-pointer ${
                      theme === 'dark' ? 'text-gold-400 hover:text-gold-300' : 'text-maroon-700 hover:text-maroon-900'
                    }`}
                    id="prefill-demo"
                  >
                    Auto-Fill Demo Number (+91 999999{roleMeta.demoSuf})
                  </button>
                </div>
              </div>
            </div>

            <button
              id="send-otp-btn"
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-maroon-700 hover:bg-maroon-800 py-3.5 px-4 font-bold text-white shadow-lg shadow-maroon-900/20 active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer text-sm font-sans"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Configuring Recaptcha...</span>
                </>
              ) : (
                <>
                  <span>Send Secure OTP</span>
                  <ArrowRight className="w-4 h-4 text-gold-300" />
                </>
              )}
            </button>

            <p className="text-center text-[11px] text-slate-400 leading-relaxed font-sans font-medium">
              We will send you a 6-digit OTP on this number.<br />
              Standard carrier rates and verification fees may apply.
            </p>
          </form>
        ) : (
          /* --- PHASE 2: OTP VERIFICATION --- */
          <form onSubmit={handleVerifyOtp} className="space-y-6" id="otp-entry-form">
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className={`block text-sm font-semibold ${theme === 'dark' ? 'text-zinc-300' : 'text-slate-705'}`}>
                  Enter 6-digit OTP
                </label>
                <div className={`text-xs font-mono font-bold ${theme === 'dark' ? 'text-gold-300' : 'text-maroon-700'}`}>
                  Sent to +91 {phoneNumber}
                </div>
              </div>

              {/* 6 Digit Box Layout */}
              <div className="flex justify-between gap-2 my-4" id="otp-boxes-wrapper">
                {otp.map((data, index) => (
                  <input
                    key={index}
                    id={`otp-box-${index}`}
                    type="text"
                    maxLength={1}
                    value={data}
                    ref={(el) => (otpInputsRef.current[index] = el as HTMLInputElement)}
                    onChange={(e) => handleOtpChange(e.target, index)}
                    onKeyDown={(e) => handleOtpKeyDown(e, index)}
                    className={`w-12 h-14 text-center text-xl font-bold rounded-xl border focus:ring-1 outline-none transition-all font-mono ${
                      theme === 'dark'
                        ? 'border-zinc-700 bg-zinc-800 text-white focus:border-maroon-700 focus:ring-maroon-700/30'
                        : 'border-slate-200 bg-slate-50 text-slate-950 focus:border-maroon-700 focus:ring-maroon-700/30'
                    }`}
                  />
                ))}
              </div>

              {/* Demo Assist Box */}
              <div className={`rounded-xl border p-3 text-xs flex items-center gap-2 font-sans ${
                theme === 'dark'
                  ? 'border-zinc-700 bg-zinc-805/60 text-zinc-300'
                  : 'border-gold-200 bg-gold-50/50 text-maroon-900'
              }`} id="otp-hint-alert">
                <Key className={`w-4 h-4 flex-shrink-0 ${theme === 'dark' ? 'text-gold-400' : 'text-gold-550'}`} />
                <p className="leading-relaxed font-medium">
                  Demo Passcode: Enter <strong className={`font-extrabold tracking-wider font-mono ${theme === 'dark' ? 'text-white' : 'text-maroon-950'}`}> {demoCode} </strong> or <span className="font-mono bg-gold-150/40 px-1 py-0.5 rounded font-bold">123456</span> to gain instant verification access.
                </p>
              </div>
            </div>

            <button
              id="verify-otp-btn"
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 rounded-xl bg-maroon-700 hover:bg-maroon-800 py-3.5 px-4 font-bold text-white shadow-lg shadow-maroon-900/20 active:scale-[0.98] transition-all disabled:opacity-50 cursor-pointer text-sm font-sans"
            >
              {loading ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  <span>Verifying Credentials...</span>
                </>
              ) : (
                <span>Verify & Sign In</span>
              )}
            </button>

            {/* Resend and switch options */}
            <div className="flex justify-between items-center text-xs text-slate-500 px-1 font-sans font-semibold" id="otp-resend-utilities">
              <button
                type="button"
                onClick={() => setStep('PHONE')}
                className="hover:text-maroon-800 hover:underline transition-colors cursor-pointer"
                id="back-to-phone"
              >
                Change mobile number
              </button>

              {resendTimer > 0 ? (
                <span className="text-slate-400 font-mono">Resend in {resendTimer}s</span>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOtp}
                  className="text-maroon-700 hover:text-maroon-800 font-bold transition-colors cursor-pointer flex items-center gap-1"
                  id="resend-otp-link"
                >
                  <RefreshCw className="w-3" />
                  Resend OTP
                </button>
              )}
            </div>
          </form>
        )}
        {/* Google invisible Recaptcha element mount */}
        <div id="recaptcha-container" className="absolute bottom-0 left-0 opacity-0 pointer-events-none"></div>
      </div>
    </div>
  );
}
