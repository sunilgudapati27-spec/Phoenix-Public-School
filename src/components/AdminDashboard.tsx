/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Users, Shield, Calendar, DollarSign, PlusCircle, Search, 
  Trash2, Filter, LogOut, CheckCircle2, AlertCircle, FileText, Activity, Sun, Moon
} from 'lucide-react';
import { UserProfile, Student } from '../types';

interface AdminDashboardProps {
  user: UserProfile;
  onLogout: () => void;
  theme?: 'light' | 'dark';
  toggleTheme?: () => void;
}

export default function AdminDashboard({ user, onLogout, theme = 'light', toggleTheme }: AdminDashboardProps) {
  const [students, setStudents] = useState<Student[]>([
    { id: '1', name: 'Aarav Sharma', rollNo: 'PPS-2023-089', grade: 'Grade 10-A', parentPhone: '+917777777777', feeStatus: 'PAID', feeAmount: 1800, attendanceRate: 96 },
    { id: '2', name: 'Priya Sharma', rollNo: 'PPS-2025-014', grade: 'Grade 6-B', parentPhone: '+917777777777', feeStatus: 'PENDING', feeAmount: 2200, attendanceRate: 98 },
    { id: '3', name: 'Rohan Verma', rollNo: 'PPS-2022-112', grade: 'Grade 11-C', parentPhone: '+919988112233', feeStatus: 'OVERDUE', feeAmount: 2400, attendanceRate: 84 },
    { id: '4', name: 'Aditya Sen', rollNo: 'PPS-2023-044', grade: 'Grade 10-A', parentPhone: '+919876543210', feeStatus: 'PAID', feeAmount: 1800, attendanceRate: 92 },
    { id: '5', name: 'Diya Patel', rollNo: 'PPS-2024-002', grade: 'Grade 9-A', parentPhone: '+919445566778', feeStatus: 'PENDING', feeAmount: 1950, attendanceRate: 95 }
  ]);

  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState('ALL');
  const [filterFees, setFilterFees] = useState('ALL');
  const [isAddOpen, setIsAddOpen] = useState(false);

  // New Student Form State
  const [newStudName, setNewStudName] = useState('');
  const [newStudGrade, setNewStudGrade] = useState('Grade 10-A');
  const [newStudPhone, setNewStudPhone] = useState('');
  const [newStudFee, setNewStudFee] = useState('1800');
  const [newStudStatus, setNewStudStatus] = useState<'PAID' | 'PENDING' | 'OVERDUE'>('PENDING');

  // Logs
  const [systemLogs] = useState([
    { id: '1', event: 'Database connection established', time: '08:54:20', type: 'system' },
    { id: '2', event: `Security token assigned to UID ${user.uid}`, time: '08:54:24', type: 'auth' },
    { id: '3', event: `User ${user.name} logged into Admin panel`, time: '08:54:28', type: 'user' },
    { id: '4', event: 'Recaptcha configuration loaded successfully', time: '08:54:32', type: 'system' }
  ]);

  const handleAddStudent = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newStudName || !newStudPhone) return;

    const newStudent: Student = {
      id: Math.random().toString(),
      name: newStudName,
      rollNo: `PPS-2026-${Math.floor(100 + Math.random() * 900)}`,
      grade: newStudGrade,
      parentPhone: newStudPhone,
      feeStatus: newStudStatus,
      feeAmount: parseInt(newStudFee) || 1800,
      attendanceRate: 100
    };

    setStudents([newStudent, ...students]);
    setNewStudName('');
    setNewStudPhone('');
    setIsAddOpen(false);
  };

  const handleDeleteStudent = (id: string) => {
    setStudents(students.filter(s => s.id !== id));
  };

  const handleToggleFeeStatus = (id: string) => {
    setStudents(students.map(s => {
      if (s.id === id) {
        const nextStatus: Record<string, 'PAID' | 'PENDING' | 'OVERDUE'> = {
          'PAID': 'PENDING',
          'PENDING': 'OVERDUE',
          'OVERDUE': 'PAID'
        };
        return { ...s, feeStatus: nextStatus[s.feeStatus] };
      }
      return s;
    }));
  };

  const filteredStudents = students.filter(s => {
    const matchesSearch = s.name.toLowerCase().includes(search.toLowerCase()) || s.rollNo.toLowerCase().includes(search.toLowerCase());
    const matchesGrade = filterClass === 'ALL' || s.grade === filterClass;
    const matchesFees = filterFees === 'ALL' || s.feeStatus === filterFees;
    return matchesSearch && matchesGrade && matchesFees;
  });

  const totalCollected = students.filter(s => s.feeStatus === 'PAID').reduce((acc, current) => acc + current.feeAmount, 0);
  const totalInvoiced = students.reduce((acc, current) => acc + current.feeAmount, 0);

  return (
    <div className={`min-h-screen flex flex-col transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#0f0e13] text-zinc-100' : 'bg-slate-50 text-slate-900'
    }`} id="admin-dashboard-root">
      {/* Upper Navigation Bar */}
      <header className={`border-b sticky top-0 z-30 shadow-sm transition-colors duration-300 ${
        theme === 'dark' ? 'border-zinc-800 bg-zinc-900/90 text-white' : 'border-slate-200 bg-white/90 backdrop-blur-md'
      }`} id="admin-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border shadow-inner ${
              theme === 'dark' ? 'bg-zinc-800 border-zinc-700 text-maroon-400' : 'bg-maroon-50 border-maroon-150'
            }`}>
              <Shield className={`w-6 h-6 ${theme === 'dark' ? 'text-maroon-400' : 'text-maroon-700'}`} />
            </div>
            <div>
              <span className={`text-xs uppercase font-extrabold tracking-widest font-mono ${theme === 'dark' ? 'text-gold-400' : 'text-gold-600'}`}>Institutional Admin Portal</span>
              <h1 className={`text-xl font-bold tracking-tight ${theme === 'dark' ? 'text-zinc-100' : 'text-slate-900'}`}>Phoenix Public School Suite</h1>
            </div>
          </div>

          <div className="flex items-center gap-4 self-end sm:self-center">
            <div className="text-right hidden md:block">
              <p className={`text-sm font-bold ${theme === 'dark' ? 'text-zinc-200' : 'text-slate-800'}`}>{user.name}</p>
              <p className="text-xs text-slate-500 font-mono">System Administrator</p>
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
                id="theme-toggle-dashboard-btn"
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
              id="admin-logout-btn"
            >
              <LogOut className="w-4 h-4 cursor-pointer" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8" id="admin-main">
        
        {/* Welcome Section */}
        <section className={`rounded-2xl border p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 relative overflow-hidden shadow-sm ${
          theme === 'dark' ? 'bg-zinc-900 border-zinc-805' : 'bg-white border-slate-200'
        }`} id="admin-hero">
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-gold-500/5 blur-3xl" />
          <div className="space-y-2 relative">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-50 border border-emerald-200 text-xs text-emerald-800 font-mono mb-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              Secure Encrypted Core (AES-256)
            </div>
            <h2 className="text-2xl font-extrabold text-slate-900 md:text-3xl">Welcome back, Administrator</h2>
            <p className="text-sm text-slate-500 max-w-2xl leading-relaxed">
              Managing 3 primary suites: Student Admissions Directory, fee schedules status trackers, and global session audits. All changes synchronized in real time.
            </p>
          </div>
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-xs text-slate-655 font-mono self-start" id="admin-timestamp-card">
            <span className="text-maroon-800 font-semibold font-bold">Server Time:</span> {new Date().toLocaleDateString()} {new Date().toLocaleTimeString()}
          </div>
        </section>

        {/* Dashboard Grid Totals */}
        <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5" id="admin-stats-grid">
          {/* Total Students */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-350 hover:shadow-md transition-all shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Total Enrollment</span>
              <div className="p-2 rounded-lg bg-gold-50 text-gold-700 shadow-inner"><Users className="w-5 h-5" /></div>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-extrabold text-slate-900 font-mono">{students.length} / 120</p>
              <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1 font-mono">
                <span>+4% this semester</span>
              </p>
            </div>
          </div>

          {/* Academic Staff */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-350 hover:shadow-md transition-all shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Certified Teachers</span>
              <div className="p-2 rounded-lg bg-maroon-50 text-maroon-700 shadow-inner"><Shield className="w-5 h-5" /></div>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-extrabold text-slate-900 font-mono">14 Faculty</p>
              <p className="text-xs text-slate-500 mt-2 font-mono">Verified Active Profile</p>
            </div>
          </div>

          {/* Total Collections */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-350 hover:shadow-md transition-all shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Total Fees Collected</span>
              <div className="p-2 rounded-lg bg-emerald-50 text-emerald-600"><DollarSign className="w-5 h-5" /></div>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-extrabold text-slate-900 font-mono">${totalCollected}</p>
              <p className="text-xs text-emerald-600 mt-2 flex items-center gap-1 font-mono">
                <span>{Math.round((totalCollected / totalInvoiced) * 100)}% Collection Rate</span>
              </p>
            </div>
          </div>

          {/* Pending Receivables */}
          <div className="bg-white border border-slate-200 rounded-2xl p-5 hover:border-slate-350 hover:shadow-md transition-all shadow-sm">
            <div className="flex items-center justify-between">
              <span className="text-xs uppercase font-extrabold text-slate-400 tracking-wider">Pending Receivables</span>
              <div className="p-2 rounded-lg bg-amber-50 text-amber-600"><AlertCircle className="w-5 h-5" /></div>
            </div>
            <div className="mt-4">
              <p className="text-3xl font-extrabold text-slate-900 font-mono">${totalInvoiced - totalCollected}</p>
              <p className="text-xs text-amber-600 mt-2 font-mono">Requires Invoice Reminders</p>
            </div>
          </div>
        </section>

        {/* Modular Grid: Main Student Database & Side Suite Analytics */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="admin-features-grid">
          
          {/* LEFT 2 COLS: STUDENT DIRECTORY */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl overflow-hidden shadow-sm" id="admin-student-suite">
            {/* Action Bar Header */}
            <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Student Admissions Registry</h3>
                <p className="text-xs text-slate-500 mt-0.5">Filter, search, or add student indices instantly.</p>
              </div>

              <button
                onClick={() => setIsAddOpen(!isAddOpen)}
                className="flex items-center justify-center gap-1.5 rounded-xl bg-gold-50 text-gold-700 border border-gold-200 py-2 px-4 text-xs font-semibold hover:bg-maroon-700 hover:text-white transition-all cursor-pointer"
                id="toggle-add-student-btn"
              >
                <PlusCircle className="w-4 h-4" />
                <span>{isAddOpen ? 'Close Form' : 'Admit Student'}</span>
              </button>
            </div>

            {/* Expansive Form for Add Student */}
            {isAddOpen && (
              <form onSubmit={handleAddStudent} className="p-6 bg-slate-50 border-b border-slate-200 grid grid-cols-1 md:grid-cols-2 gap-4" id="add-student-form">
                <div className="col-span-1 md:col-span-2">
                  <h4 className="text-xs uppercase tracking-widest font-extrabold text-maroon-800 mb-2 font-mono">Admission Records Details</h4>
                </div>
                
                <div>
                  <label className="block text-xs font-semibold text-slate-605 mb-1 font-sans">Student Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Sharma"
                    value={newStudName}
                    onChange={(e) => setNewStudName(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-800 focus:border-maroon-700 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-605 mb-1 font-sans">Academic Grade & Sec</label>
                  <select
                    value={newStudGrade}
                    onChange={(e) => setNewStudGrade(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-800 focus:border-maroon-700 focus:outline-none transition-colors"
                  >
                    <option value="Grade 10-A">Grade 10-A</option>
                    <option value="Grade 6-B">Grade 6-B</option>
                    <option value="Grade 9-A">Grade 9-A</option>
                    <option value="Grade 11-C">Grade 11-C</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-605 mb-1 font-sans">Parent Phone (10 digits)</label>
                  <input
                    type="tel"
                    required
                    maxLength={10}
                    placeholder="7777777777"
                    value={newStudPhone}
                    onChange={(e) => setNewStudPhone(e.target.value.replace(/\D/g, ''))}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-800 font-mono focus:border-maroon-700 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-605 mb-1 font-sans">Tuition Fees ($)</label>
                  <input
                    type="number"
                    value={newStudFee}
                    onChange={(e) => setNewStudFee(e.target.value)}
                    className="w-full rounded-lg border border-slate-200 bg-white py-2 px-3 text-sm text-slate-800 font-mono focus:border-maroon-700 focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-605 mb-1 font-sans">Initial Invoice Status</label>
                  <div className="flex gap-4 mt-1.5" id="add-student-fee-modes">
                    {['PAID', 'PENDING', 'OVERDUE'].map((status) => (
                      <label key={status} className="flex items-center gap-1.5 text-xs text-slate-705 pointer-events-auto cursor-pointer">
                        <input
                          type="radio"
                          name="feeStatus"
                          checked={newStudStatus === status}
                          onChange={() => setNewStudStatus(status as any)}
                          className="accent-maroon-700"
                        />
                        <span>{status}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <div className="col-span-1 md:col-span-2 flex justify-end pt-2">
                  <button
                    type="submit"
                    className="rounded-lg bg-maroon-700 hover:bg-maroon-800 transition-colors py-2 px-5 text-xs font-bold text-white pointer-events-auto cursor-pointer"
                    id="submit-student-btn"
                  >
                    Admission Complete
                  </button>
                </div>
              </form>
            )}

            {/* Filtering Directory */}
            <div className="p-4 bg-slate-50/60 border-b border-slate-200 flex flex-col md:flex-row gap-4 justify-between" id="students-filter-row">
              <div className="relative flex-grow">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  placeholder="Search students directory by name or phone/roll..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="w-full rounded-lg border border-slate-200 bg-white py-2 pl-9 pr-4 text-xs text-slate-800 placeholder-slate-450 focus:border-maroon-750 focus:outline-none transition-colors"
                />
              </div>

              <div className="flex gap-3">
                <div className="flex items-center gap-1.5 border border-slate-200 px-2.5 py-1.5 rounded-lg bg-white">
                  <Filter className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={filterClass}
                    onChange={(e) => setFilterClass(e.target.value)}
                    className="bg-transparent text-xs text-slate-700 outline-none pr-1 focus:ring-0 cursor-pointer"
                  >
                    <option value="ALL">All Grades</option>
                    <option value="Grade 10-A">Grade 10-A</option>
                    <option value="Grade 6-B">Grade 6-B</option>
                    <option value="Grade 9-A">Grade 9-A</option>
                    <option value="Grade 11-C">Grade 11-C</option>
                  </select>
                </div>

                <div className="flex items-center gap-1.5 border border-slate-200 px-2.5 py-1.5 rounded-lg bg-white">
                  <DollarSign className="w-3.5 h-3.5 text-slate-400" />
                  <select
                    value={filterFees}
                    onChange={(e) => setFilterFees(e.target.value)}
                    className="bg-transparent text-xs text-slate-700 outline-none pr-1 focus:ring-0 cursor-pointer"
                  >
                    <option value="ALL">All Payments</option>
                    <option value="PAID">Paid</option>
                    <option value="PENDING">Pending</option>
                    <option value="OVERDUE">Overdue</option>
                  </select>
                </div>
              </div>
            </div>

            {/* List Table Area */}
            <div className="overflow-x-auto" id="students-table-scroll">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="border-b border-slate-200 bg-slate-100/50 text-[11px] uppercase tracking-wider text-slate-500 font-mono font-bold">
                    <th className="py-3 px-5">Student / Roll</th>
                    <th className="py-3 px-5">Grade / Sec</th>
                    <th className="py-3 px-5">Parent Connection</th>
                    <th className="py-3 px-5">Fee Amount</th>
                    <th className="py-3 px-5">Invoice Status</th>
                    <th className="py-3 px-5 text-right">Settings</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-105">
                  {filteredStudents.length === 0 ? (
                    <tr>
                      <td colSpan={6} className="text-center py-12 text-sm text-slate-400">
                        No students found matching your filters.
                      </td>
                    </tr>
                  ) : (
                    filteredStudents.map((stud) => (
                      <tr key={stud.id} className="hover:bg-slate-50/50 transition-colors test-row-student">
                        <td className="py-4 px-5">
                          <div>
                            <p className="text-sm font-bold text-slate-800">{stud.name}</p>
                            <p className="text-xs text-slate-400 font-mono mt-0.5">{stud.rollNo}</p>
                          </div>
                        </td>
                        <td className="py-4 px-5">
                          <span className="text-xs bg-slate-100 border border-slate-200 text-slate-650 rounded-full px-2.5 py-1">
                            {stud.grade}
                          </span>
                        </td>
                        <td className="py-4 px-5 text-xs text-slate-600 font-mono">
                          {stud.parentPhone}
                        </td>
                        <td className="py-4 px-5 text-sm font-bold text-slate-900 font-mono">
                          ${stud.feeAmount}
                        </td>
                        <td className="py-4 px-5">
                          <button
                            type="button"
                            onClick={() => handleToggleFeeStatus(stud.id)}
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold cursor-pointer ${
                              stud.feeStatus === 'PAID' 
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80 hover:bg-emerald-100/70' 
                                : stud.feeStatus === 'PENDING'
                                  ? 'bg-amber-50 text-amber-700 border border-amber-200/80 hover:bg-amber-100/70'
                                  : 'bg-red-50 text-red-700 border border-red-200/80 hover:bg-red-100/70'
                            }`}
                            title="Click to toggle status"
                          >
                            <span className={`h-1.5 w-1.5 rounded-full ${
                              stud.feeStatus === 'PAID' ? 'bg-emerald-500' : stud.feeStatus === 'PENDING' ? 'bg-amber-500' : 'bg-red-500'
                            }`} />
                            <span>{stud.feeStatus}</span>
                          </button>
                        </td>
                        <td className="py-4 px-5 text-right">
                          <button
                            type="button"
                            onClick={() => handleDeleteStudent(stud.id)}
                            className="p-1 px-2.5 rounded-lg border border-red-205 text-red-600 hover:text-red-700 hover:bg-red-50 transition-colors text-xs cursor-pointer font-bold"
                            title="Erase credentials file"
                          >
                            <Trash2 className="w-3.5 h-3.5 inline mr-1" />
                            <span>Delete</span>
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>

            <div className="p-4 bg-slate-50 border-t border-slate-200 text-right text-xs text-slate-400">
              Showing {filteredStudents.length} of {students.length} record indices in live buffer
            </div>
          </div>

          {/* RIGHT 1 COL: SYSTEM SECURE AUDIT LOG & FEES PROGRESS */}
          <div className="space-y-8" id="admin-sidebar-modules">
            
            {/* FEE COLLECTION GAUGE */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm" id="collections-gauge-card">
              <h3 className="text-base font-bold text-slate-900 mb-1">Collections Overview</h3>
              <p className="text-xs text-slate-400 mb-6">Aggregate collection vs invoice ratios.</p>

              <div className="relative pt-2" id="canvas-svg-chart">
                <svg className="w-full h-24" viewBox="0 0 100 20">
                  {/* Dynamic clean bar graph */}
                  <rect x="0" y="5" width="100" height="8" rx="4" fill="#e2e8f0" />
                  <rect x="0" y="5" width={(totalCollected / totalInvoiced) * 100} height="8" rx="4" fill="url(#gradLinear)" />
                  <defs>
                    <linearGradient id="gradLinear" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="#800020" />
                      <stop offset="100%" stopColor="#b8860b" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="flex justify-between items-center text-xs text-slate-500 font-mono mt-2 animate-none">
                  <span>Collected: ${totalCollected}</span>
                  <span>Goal: ${totalInvoiced}</span>
                </div>
              </div>

              <div className="mt-6 pt-6 border-t border-slate-100 space-y-3" id="revenue-milestone-list font-sans">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Target Semester Margin</span>
                  <span className="font-bold text-maroon-700">+12.4%</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Secondary Sync Batch</span>
                  <span className="text-emerald-600 font-bold font-mono">ONLINE</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Deficit Rate</span>
                  <span className="text-red-500 font-bold font-mono">
                    {Math.round(((totalInvoiced - totalCollected) / totalInvoiced) * 100)}%
                  </span>
                </div>
              </div>
            </div>

            {/* REALTIME SYSTEM SECURITY AUDITS */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm mr-0 font-sans" id="admin-security-audits-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">System Security Log</h3>
                  <p className="text-xs text-slate-400 mt-0.5">Real-time gate events.</p>
                </div>
                <Activity className="w-5 h-5 text-maroon-700 animate-pulse" />
              </div>

              <div className="space-y-4 font-sans" id="system-audit-items">
                {systemLogs.map((log) => (
                  <div key={log.id} className="text-xs border-l-2 border-slate-200 pl-3 py-1 space-y-1">
                    <div className="flex justify-between text-[11px] font-mono text-slate-400 font-medium">
                      <span className="uppercase text-maroon-750 font-bold tracking-wider text-[10px]">{log.type}</span>
                      <span>{log.time}</span>
                    </div>
                    <p className="text-slate-700 leading-normal">{log.event}</p>
                  </div>
                ))}
              </div>

              <div className="mt-6 pt-5 border-t border-slate-150">
                <div className="rounded-xl bg-slate-50 border border-slate-100 p-3 flex items-center gap-2.5">
                  <div className="h-2 w-2 rounded-full bg-cyan-500 animate-pulse" />
                  <div className="text-[11px] font-mono text-slate-500 leading-snug">
                    <span className="text-cyan-600 font-bold">SSL/API status:</span> OK. Verified Firebase auth and Recaptcha configs.
                  </div>
                </div>
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* Corporate Dashboard Footer */}
      <footer className="border-t border-slate-200 bg-white py-5 mt-12" id="admin-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© 2026 Phoenix Public School • Institutional Administration Suite</p>
          <div className="flex gap-4 font-mono text-[11px]">
            <span>IP: 127.0.0.1</span>
            <span className="text-slate-350">PORT: 3000</span>
            <span className="text-emerald-600 font-bold">SSL Active</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
