/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, Award, Calendar, DollarSign, Send, LogOut, Check,
  BookOpen, Clock, Heart, ArrowRight, CreditCard, ShieldCheck, Star, Sun, Moon
} from 'lucide-react';
import { UserProfile, ReportCard } from '../types';

interface ParentDashboardProps {
  user: UserProfile;
  onLogout: () => void;
  theme?: 'light' | 'dark';
  toggleTheme?: () => void;
}

interface ChildProfile {
  id: string;
  name: string;
  grade: string;
  rollNo: string;
  attendanceRate: number;
  feeStatus: 'PAID' | 'PENDING' | 'OVERDUE';
  feeAmount: number;
  report: ReportCard[];
  advisor: string;
}

export default function ParentDashboard({ user, onLogout, theme = 'light', toggleTheme }: ParentDashboardProps) {
  const [children, setChildren] = useState<ChildProfile[]>([
    {
      id: 'stud_1',
      name: 'Aarav Sharma',
      grade: 'Grade 10-A',
      rollNo: 'PPS-2023-089',
      attendanceRate: 96,
      feeStatus: 'PAID',
      feeAmount: 1800,
      advisor: 'Mrs. Anjali Sharma',
      report: [
        { subject: 'Trigonometric Calculus', marksObtained: 92, maxMarks: 100, grade: 'A', teacherRemarks: 'Exceptional visual concept grasping.' },
        { subject: 'Structural Chemistry', marksObtained: 88, maxMarks: 100, grade: 'A', teacherRemarks: 'Diligent with laboratory calculations.' },
        { subject: 'English Lit. Rhetoric', marksObtained: 95, maxMarks: 100, grade: 'A+', teacherRemarks: 'Passionate orator and team leader.' },
        { subject: 'Theoretical Astrophysics', marksObtained: 79, maxMarks: 100, grade: 'B', teacherRemarks: 'Needs focused formulas preparation.' }
      ]
    },
    {
      id: 'stud_2',
      name: 'Priya Sharma',
      grade: 'Grade 6-B',
      rollNo: 'PPS-2025-014',
      attendanceRate: 98,
      feeStatus: 'PENDING',
      feeAmount: 2200,
      advisor: 'Mr. Rajesh Iyer',
      report: [
        { subject: 'Elementary Geometry', marksObtained: 97, maxMarks: 100, grade: 'A+', teacherRemarks: 'Flawless calculation notebooks.' },
        { subject: 'General Earth Sciences', marksObtained: 91, maxMarks: 100, grade: 'A', teacherRemarks: 'Active participant in environmental fairs.' },
        { subject: 'Linguistic Grammar', marksObtained: 86, maxMarks: 100, grade: 'B+', teacherRemarks: 'Creative writer. High homework discipline.' }
      ]
    }
  ]);

  const [activeChildId, setActiveChildId] = useState('stud_1');
  const activeChild = children.find(c => c.id === activeChildId) || children[0];

  // Messaging state
  const [messageText, setMessageText] = useState('');
  const [chats, setChats] = useState([
    { id: '1', sender: 'teacher', text: 'Good morning, Aarav finished the Calculus trigonometry module with outstanding marks today! Keep encouraging him.', time: 'Yesterday' }
  ]);
  const [sendingMsg, setSendingMsg] = useState(false);

  // Fee payment simulated checkout state
  const [showCheckout, setShowCheckout] = useState(false);
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [paymentDone, setPaymentDone] = useState(false);
  const [checkoutLoading, setCheckoutLoading] = useState(false);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (!messageText.trim()) return;

    const newMsg = {
      id: Math.random().toString(),
      sender: 'parent',
      text: messageText,
      time: 'Just now'
    };

    setChats([...chats, newMsg]);
    setMessageText('');
    setSendingMsg(true);

    // Instant automated mock advisor reply after 1.5 seconds representation
    setTimeout(() => {
      setChats(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          sender: 'teacher',
          text: `Thank you for matching communication. I have received your message regarding ${activeChild.name} and will get back to you within office hours.`,
          time: '1m ago'
        }
      ]);
      setSendingMsg(false);
    }, 1500);
  };

  const handlePayFee = () => {
    setShowCheckout(true);
    setPaymentDone(false);
  };

  const handleProcessPayment = (e: React.FormEvent) => {
    e.preventDefault();
    setCheckoutLoading(true);

    setTimeout(() => {
      setCheckoutLoading(false);
      setPaymentDone(true);
      
      // Update fee status in children state
      setChildren(children.map(c => {
        if (c.id === activeChild.id) {
          return { ...c, feeStatus: 'PAID' };
        }
        return c;
      }));

      // Auto close checkout window after showing success receipt
      setTimeout(() => {
        setShowCheckout(false);
      }, 2500);

    }, 1800);
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#0f0e13] text-zinc-100' : 'bg-slate-50 text-slate-900'
    }`} id="parent-dashboard-root">
      
      {/* Upper Navigation Bar */}
      <header className={`border-b sticky top-0 z-30 shadow-sm transition-colors duration-300 ${
        theme === 'dark' ? 'border-zinc-800 bg-zinc-900/90 text-white' : 'border-slate-200 bg-white/90 backdrop-blur-md'
      }`} id="parent-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border shadow-inner ${
              theme === 'dark' ? 'bg-zinc-800 border-zinc-700 text-maroon-400' : 'bg-maroon-50 border-maroon-150'
            }`}>
              <Users className={`w-6 h-6 ${theme === 'dark' ? 'text-maroon-400' : 'text-maroon-700'}`} />
            </div>
            <div>
              <span className={`text-xs uppercase font-extrabold tracking-widest font-mono ${theme === 'dark' ? 'text-gold-400' : 'text-gold-605'}`}>Academic Parent Suite</span>
              <h1 className={`text-xl font-bold tracking-tight ${theme === 'dark' ? 'text-zinc-100' : 'text-slate-900'}`}>Phoenix Guardians Gate</h1>
            </div>
          </div>

          <div className="flex items-center gap-4 self-end sm:self-center">
            <div className="text-right hidden md:block">
              <p className={`text-sm font-bold ${theme === 'dark' ? 'text-zinc-200' : 'text-slate-800'}`}>{user.name}</p>
              <p className="text-xs text-slate-500 font-mono">Guardian Profile Verified</p>
            </div>

            {toggleTheme && (
              <button
                onClick={toggleTheme}
                className={`flex items-center justify-center p-2 rounded-xl border transition-all pointer-events-auto cursor-pointer shadow-sm ${
                  theme === 'dark' 
                    ? 'border-zinc-700 bg-zinc-800 text-gold-305 hover:bg-zinc-750' 
                    : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-100'
                }`}
                title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
                id="theme-toggle-parent-dashboard-btn"
              >
                {theme === 'light' ? (
                  <Moon className="w-4 h-4 text-maroon-700" />
                ) : (
                  <Sun className="w-4 h-4 text-gold-300 animate-pulse" />
                )}
              </button>
            )}
            
            <button
              onClick={onLogout}
              className={`flex items-center gap-2 rounded-xl border py-2 px-4 text-sm font-semibold transition-all cursor-pointer shadow-sm ${
                theme === 'dark'
                  ? 'border-red-900/60 bg-red-950/20 text-red-400 hover:bg-red-950/40'
                  : 'border-red-200 bg-red-50/50 text-red-600 hover:bg-red-50'
              }`}
              id="parent-logout-btn"
            >
              <LogOut className="w-4 h-4 cursor-pointer" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8" id="parent-main">
        
        {/* Child Selector Row */}
        <section className="bg-white border border-slate-200 rounded-2xl p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 shadow-sm" id="child-switcher-bar">
          <div className="space-y-0.5">
            <h2 className="text-xs uppercase font-extrabold text-maroon-800 font-mono tracking-wider">Select Student Profile</h2>
            <p className="text-sm text-slate-500 font-medium">Review status logs separately for each child below.</p>
          </div>

          <div className="flex flex-wrap gap-2.5" id="child-pill-tabs">
            {children.map((child) => {
              const isSelected = child.id === activeChildId;
              return (
                <button
                  key={child.id}
                  onClick={() => setActiveChildId(child.id)}
                  className={`px-5 py-2.5 rounded-xl border font-bold text-sm transition-all text-left flex items-center gap-3 cursor-pointer shadow-sm ${
                    isSelected 
                      ? 'bg-maroon-50 text-maroon-800 border-maroon-250' 
                      : 'bg-slate-50/50 text-slate-600 border-slate-200 hover:bg-slate-50 hover:text-slate-800'
                  }`}
                >
                  <div className={`h-2.5 w-2.5 rounded-full ${isSelected ? 'bg-maroon-600 animate-pulse' : 'bg-slate-300'}`} />
                  <div>
                    <span className="block font-bold">{child.name}</span>
                    <span className="block text-[10px] opacity-80 mt-0.5 font-medium">{child.grade}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* Dashboard Grid Totals */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5" id="parent-quick-stats">
          
          {/* Circular attendance */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-300 transition-colors flex items-center justify-between shadow-sm">
            <div className="space-y-2">
              <span className="text-xs uppercase font-extrabold text-slate-500 tracking-wider">Attendance Rate</span>
              <p className="text-3xl font-bold text-slate-900 font-mono">{activeChild.attendanceRate}%</p>
              <p className="text-xs text-emerald-650 font-mono font-bold">Present: 184 / 188 days</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-gold-50 text-gold-750 border border-gold-150 shadow-inner"><Calendar className="w-6 h-6" /></div>
          </div>

          {/* Child Classroom advisor */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-300 transition-colors flex items-center justify-between shadow-sm">
            <div className="space-y-2">
              <span className="text-xs uppercase font-extrabold text-slate-500 tracking-wider">Class Advisor</span>
              <p className="text-lg font-bold text-slate-900">{activeChild.advisor}</p>
              <p className="text-xs text-slate-500 font-mono font-medium">Teacher Contact Verified</p>
            </div>
            <div className="p-3.5 rounded-2xl bg-maroon-50 text-maroon-700 border border-maroon-150 shadow-inner"><Users className="w-6 h-6" /></div>
          </div>

          {/* Child invoicing */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-300 transition-colors flex items-center justify-between col-span-1 sm:col-span-2 lg:col-span-1 shadow-sm">
            <div className="space-y-2">
              <span className="text-xs uppercase font-extrabold text-slate-500 tracking-wider">Semester Tuition Fees</span>
              <p className="text-3xl font-bold text-slate-900 font-mono">${activeChild.feeAmount}</p>
              
              <div className="pt-1.5">
                {activeChild.feeStatus === 'PAID' ? (
                  <span className="inline-flex items-center gap-1 bg-emerald-50 text-emerald-700 border border-emerald-150 rounded-full px-2.5 py-0.5 text-xs font-bold leading-normal">
                    <Check className="w-3.5 h-3.5 text-emerald-600" />
                    Semester Settled
                  </span>
                ) : (
                  <button
                    type="button"
                    onClick={handlePayFee}
                    className="inline-flex items-center gap-1 bg-gold-50 text-gold-800 border border-gold-250 hover:bg-gold-100 transition-colors rounded-full px-3 py-1 text-xs font-bold ring-2 ring-gold-550/10 cursor-pointer"
                    id="trigger-billing-btn"
                  >
                    <DollarSign className="w-3.5 h-3.5" />
                    Pay Invoice Now
                  </button>
                )}
              </div>
            </div>
            <div className="p-3.5 rounded-2xl bg-gold-50 text-gold-600 border border-gold-150 shadow-inner"><DollarSign className="w-6 h-6" /></div>
          </div>

        </div>

        {/* Double Column Feature Area: Left Academics Report Card & Right Teacher Chat */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="parent-main-row-grid">
          
          {/* ACADEMICS CARD (LEFT 2 COLS) */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl p-6 shadow-sm space-y-6" id="parent-academics-card">
            <div>
              <h3 className="text-base font-bold text-slate-900">Academic Subject Scorecard</h3>
              <p className="text-xs text-slate-500 mt-0.5 font-medium">Current continuous comprehensive semester metrics.</p>
            </div>

            <div className="space-y-4" id="report-card-subjects">
              {activeChild.report.map((subjectSpec, idx) => (
                <div key={idx} className="p-4 rounded-xl bg-slate-50/40 border border-slate-200 flex flex-col md:flex-row md:items-center justify-between gap-4">
                  <div className="space-y-1">
                    <h4 className="text-sm font-bold text-slate-800 flex items-center gap-2">
                      <BookOpen className="w-4 h-4 text-maroon-700" />
                      {subjectSpec.subject}
                    </h4>
                    <p className="text-xs text-slate-500 leading-snug font-medium">
                      <span className="text-slate-400 font-bold">Remarks:</span> {subjectSpec.teacherRemarks}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 self-end md:self-auto border-t border-slate-100 md:border-none pt-3 md:pt-0 w-full md:w-auto justify-between md:justify-start">
                    <div className="text-right font-mono text-xs">
                      <span className="text-slate-400 font-medium">Score:</span>{' '}
                      <span className="text-slate-800 font-bold">{subjectSpec.marksObtained}</span> / {subjectSpec.maxMarks}
                    </div>

                    <div className="h-10 w-10 rounded-xl bg-maroon-50 border border-maroon-200 flex items-center justify-center font-bold text-maroon-750 text-sm shadow-inner font-mono">
                      {subjectSpec.grade}
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-xl border border-gold-200 bg-gold-50/50 p-4 text-xs text-maroon-900 flex items-start gap-2.5 font-sans" id="parent-advisory">
              <Clock className="w-4.5 h-4.5 text-gold-600 flex-shrink-0 mt-0.5" />
              <div>
                <p className="font-extrabold text-maroon-950">Cumulative Grade Point Average (CGPA): 3.82</p>
                <p className="mt-1 leading-relaxed text-slate-650 font-semibold">
                  Congratulations! Your child remains in the top 5% bracket of {activeChild.grade}. Progress records are updated every term.
                </p>
              </div>
            </div>
          </div>

          {/* CHAT MESSAGING (RIGHT 1 COL) */}
          <div className="bg-white border border-slate-200 rounded-2xl shadow-sm flex flex-col h-[460px] overflow-hidden" id="parent-chat-box">
            <div className="p-5 border-b border-slate-200 bg-slate-50/40 flex items-center gap-3">
              <div className="h-2.5 w-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <div>
                <h3 className="text-sm font-bold text-slate-805">Direct Line: {activeChild.advisor}</h3>
                <p className="text-[10px] text-slate-400 font-medium">Class Faculty Advisor</p>
              </div>
            </div>

            {/* Chat list */}
            <div className="flex-grow p-4 overflow-y-auto space-y-4 font-sans text-xs" id="chat-messages-container">
              {chats.map((msg) => {
                const isMe = msg.sender === 'parent';
                return (
                  <div key={msg.id} className={`flex flex-col ${isMe ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-[85%] rounded-xl px-3 py-2.5 leading-relaxed font-semibold ${
                      isMe 
                        ? 'bg-maroon-700 text-white rounded-tr-none' 
                        : 'bg-slate-100 text-slate-800 rounded-tl-none border border-slate-200'
                    }`}>
                      {msg.text}
                    </div>
                    <span className="text-[10px] text-slate-400 mt-1 font-mono font-medium">{msg.time}</span>
                  </div>
                );
              })}

              {sendingMsg && (
                <div className="flex items-center gap-1.5 text-[11px] text-slate-400 font-mono italic">
                  <span className="h-1.5 w-1.5 rounded-full bg-slate-400 animate-ping" />
                  Advisor is writing an automated response...
                </div>
              )}
            </div>

            {/* Input form */}
            <form onSubmit={handleSendMessage} className="p-3 border-t border-slate-200 bg-slate-50/50 flex gap-2" id="chat-input-form font-sans">
              <input
                type="text"
                placeholder={`Leave warning message for ${activeChild.advisor}...`}
                value={messageText}
                onChange={(e) => setMessageText(e.target.value)}
                className="flex-grow rounded-xl border border-slate-250 bg-white py-2 px-3 text-xs text-slate-800 focus:border-maroon-700 focus:outline-none transition-colors"
              />
              <button
                type="submit"
                className="rounded-xl bg-maroon-700 hover:bg-maroon-800 text-white p-2.5 transition-colors cursor-pointer flex-shrink-0 shadow-sm"
                id="send-message-btn"
              >
                <Send className="w-4 h-4 text-gold-300" />
              </button>
            </form>
          </div>

        </div>

      </main>

      {/* Corporate Dashboard Footer */}
      <footer className="border-t border-slate-200 bg-white py-5 mt-12 mb-0" id="parent-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400 font-sans">
          <p>© 2026 Phoenix Public School • Academic Parents Administration Core</p>
          <div className="flex gap-4 font-mono text-[11px]">
            <span>Encrypted Tunnel: SSL_WSS</span>
            <span className="text-emerald-600 font-bold">Gateway status: verified</span>
          </div>
        </div>
      </footer>

      {/* FEE CHECKOUT OVERLAY SCREEN */}
      {showCheckout && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-md font-sans" id="checkout-portal">
          <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white p-6 shadow-2xl space-y-6">
            
            {/* Header */}
            <div className="text-center space-y-1">
              <div className="mx-auto w-10 h-10 rounded-full bg-gold-50 border border-gold-200 flex items-center justify-center text-gold-550 mb-2 shadow-inner animate-pulse">
                <CreditCard className="w-5 h-5" />
              </div>
              <h3 className="text-base font-bold text-slate-900">Institutional Billing Invoice Gateway</h3>
              <p className="text-xs text-slate-500 font-sans font-semibold">Processing Tuitions for: <strong className="text-slate-850">{activeChild.name}</strong></p>
            </div>

            {paymentDone ? (
              /* Success Receipt Block */
              <div className="rounded-xl border border-emerald-250 bg-emerald-50/55 p-5 text-center space-y-3" id="checkout-receipt">
                <div className="mx-auto w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-605">
                  <Check className="w-5 h-5" />
                </div>
                <h4 className="text-sm font-bold text-slate-900">Transaction Success!</h4>
                <p className="text-xs text-emerald-800 font-mono font-bold">Invoice Code: PPS-{Math.floor(100000 + Math.random() * 900000)}</p>
                <p className="text-xs text-slate-500 leading-relaxed font-semibold">
                  Fee settled. The academic record for ${activeChild.feeAmount} has been paid and synchronised back to parent databases. Closing portal...
                </p>
              </div>
            ) : (
              /* Payment Card Form */
              <form onSubmit={handleProcessPayment} className="space-y-4" id="billing-form">
                <div className="rounded-xl bg-slate-50 p-3.5 border border-slate-200 flex justify-between items-center text-xs">
                  <span className="text-slate-500 font-semibold font-sans">Aggregated Fee Invoice Amount</span>
                  <span className="text-lg font-bold font-mono text-slate-900">${activeChild.feeAmount}.00</span>
                </div>

                <div className="space-y-3 font-sans">
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-gold-650 font-mono mb-1">Credit / Debit Card Number</label>
                    <input
                      type="text"
                      required
                      placeholder="4000 1234 5678 9010"
                      maxLength={19}
                      value={cardNumber}
                      onChange={(e) => setCardNumber(e.target.value.replace(/\s?/g, '').replace(/(\d{4})/g, '$1 ').trim())}
                      className="w-full rounded-lg bg-white border border-slate-250 py-2.5 px-3 text-sm text-slate-800 font-mono focus:border-gold-500 outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-gold-650 font-mono mb-1">Valid Expiry Date</label>
                      <input
                        type="text"
                        required
                        placeholder="MM/YY"
                        maxLength={5}
                        value={cardExpiry}
                        onChange={(e) => setCardExpiry(e.target.value.replace(/\D/g, '').replace(/(\d{2})/, '$1/'))}
                        className="w-full rounded-lg bg-white border border-slate-200 py-2.5 px-3 text-sm text-slate-800 font-mono focus:border-gold-500 outline-none text-center"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-gold-650 font-mono mb-1">Passcode CVV</label>
                      <input
                        type="password"
                        required
                        placeholder="•••"
                        maxLength={3}
                        value={cardCvv}
                        onChange={(e) => setCardCvv(e.target.value.replace(/\D/g, ''))}
                        className="w-full rounded-lg bg-white border border-slate-200 py-2.5 px-3 text-sm text-slate-800 font-mono focus:border-gold-500 outline-none text-center"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex gap-2.5 pt-4">
                  <button
                    type="button"
                    onClick={() => setShowCheckout(false)}
                    className="flex-1 rounded-xl bg-slate-100 hover:bg-slate-200 text-xs py-3 text-slate-600 font-bold cursor-pointer text-center"
                  >
                    Cancel Billing
                  </button>
                  <button
                    type="submit"
                    disabled={checkoutLoading}
                    className="flex-1 rounded-xl bg-gold-600 hover:bg-gold-700 text-xs py-3 text-white font-bold shadow-lg shadow-gold-900/10 transition-all flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    {checkoutLoading ? (
                      <>
                        <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                        <span>Verifying Card...</span>
                      </>
                    ) : (
                      <>
                        <ShieldCheck className="w-4 h-4" />
                        <span>Authorize Payment</span>
                      </>
                    )}
                  </button>
                </div>
              </form>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

// Inline Spinner icon workaround
function RefreshCw(props: any) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      {...props}
    >
      <path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" />
      <path d="M3 3v5h5" />
      <path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16" />
      <path d="M16 16h5v5" />
    </svg>
  );
}
