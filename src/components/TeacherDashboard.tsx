/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  ClipboardList, PlusCircle, Check, AlertTriangle, BookOpen, 
  Megaphone, LogOut, CheckSquare, RefreshCw, Star, HelpCircle, Sun, Moon
} from 'lucide-react';
import { UserProfile, AttendanceRecord, Assignment, TeacherAnnouncement } from '../types';

interface TeacherDashboardProps {
  user: UserProfile;
  onLogout: () => void;
  theme?: 'light' | 'dark';
  toggleTheme?: () => void;
}

export default function TeacherDashboard({ user, onLogout, theme = 'light', toggleTheme }: TeacherDashboardProps) {
  // Seeding attendance roster
  const [attendanceList, setAttendanceList] = useState<AttendanceRecord[]>([
    { studentId: '1', studentName: 'Aarav Sharma', rollNo: 'PPS-2023-089', status: 'PRESENT' },
    { studentId: '2', studentName: 'Aditya Sen', rollNo: 'PPS-2023-044', status: 'PRESENT' },
    { studentId: '3', studentName: 'Diya Patel', rollNo: 'PPS-2024-002', status: 'ABSENT' },
    { studentId: '4', studentName: 'Karan Malhotra', rollNo: 'PPS-2023-091', status: 'PRESENT' },
    { studentId: '5', studentName: 'Sneha Reddy', rollNo: 'PPS-2024-118', status: 'LATE' },
    { studentId: '6', studentName: 'Vikram Singh', rollNo: 'PPS-2022-201', status: 'PRESENT' }
  ]);

  const [assignments, setAssignments] = useState<Assignment[]>([
    { id: '1', title: 'Calculus Trigonometric Integrals', subject: 'Mathematics (10-A)', dueDate: '2026-06-05', status: 'ACTIVE', submissionCount: 24 },
    { id: '2', title: 'Photosynthesis Lab Experiment Report', subject: 'Biology (10-A)', dueDate: '2026-06-03', status: 'ACTIVE', submissionCount: 18 },
    { id: '3', title: 'Shakespeare Hamlet Critical Theme Essay', subject: 'English Lit', dueDate: '2026-05-28', status: 'COMPLETED', submissionCount: 32 }
  ]);

  const [announcements, setAnnouncements] = useState<TeacherAnnouncement[]>([
    { id: '1', title: 'Monthly Progress Parent Meeting', content: 'Scheduled parent progress feedback loop for coming Friday. Mandatory updates.', date: '2026-06-01', category: 'EVENT' },
    { id: '2', title: 'Term Exam Calculus Syllabus', content: 'The chapters covering trigonometric integrals and limits will be fully tested. Prepare formulas.', date: '2026-05-30', category: 'ACADEMIC' }
  ]);

  // Add Assignment state
  const [isAsgOpen, setIsAsgOpen] = useState(false);
  const [asgTitle, setAsgTitle] = useState('');
  const [asgSub, setAsgSub] = useState('Mathematics (10-A)');
  const [asgDue, setAsgDue] = useState('2026-06-10');

  // Add Announcement state
  const [isAnnOpen, setIsAnnOpen] = useState(false);
  const [annTitle, setAnnTitle] = useState('');
  const [annCat, setAnnCat] = useState<'URGENT' | 'ACADEMIC' | 'EVENT'>('ACADEMIC');
  const [annContent, setAnnContent] = useState('');

  const [savingAttendance, setSavingAttendance] = useState(false);
  const [attendanceSuccessMsg, setAttendanceSuccessMsg] = useState('');

  const handleToggleAttendance = (studentId: string, newStatus: 'PRESENT' | 'ABSENT' | 'LATE') => {
    setAttendanceList(attendanceList.map(item => 
      item.studentId === studentId ? { ...item, status: newStatus } : item
    ));
    setAttendanceSuccessMsg('');
  };

  const handleSaveAttendance = () => {
    setSavingAttendance(true);
    setTimeout(() => {
      setSavingAttendance(false);
      setAttendanceSuccessMsg('Daily attendance workbook closed & published to ERP parent nodes!');
    }, 1200);
  };

  const handleAddAssignment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!asgTitle) return;

    const newAsg: Assignment = {
      id: Math.random().toString(),
      title: asgTitle,
      subject: asgSub,
      dueDate: asgDue,
      status: 'ACTIVE',
      submissionCount: 0
    };

    setAssignments([newAsg, ...assignments]);
    setAsgTitle('');
    setIsAsgOpen(false);
  };

  const handleAddAnnouncement = (e: React.FormEvent) => {
    e.preventDefault();
    if (!annTitle || !annContent) return;

    const newAnn: TeacherAnnouncement = {
      id: Math.random().toString(),
      title: annTitle,
      content: annContent,
      date: new Date().toISOString().split('T')[0],
      category: annCat
    };

    setAnnouncements([newAnn, ...announcements]);
    setAnnTitle('');
    setAnnContent('');
    setIsAnnOpen(false);
  };

  // Stats
  const presentCount = attendanceList.filter(a => a.status === 'PRESENT').length;
  const absentCount = attendanceList.filter(a => a.status === 'ABSENT').length;
  const lateCount = attendanceList.filter(a => a.status === 'LATE').length;

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 ${
      theme === 'dark' ? 'bg-[#0f0e13] text-zinc-100' : 'bg-slate-50 text-slate-900'
    }`} id="teacher-dashboard-root">
      
      {/* Upper Navigation Bar */}
      <header className={`border-b sticky top-0 z-30 shadow-sm transition-colors duration-300 ${
        theme === 'dark' ? 'border-zinc-800 bg-zinc-900/90 text-white' : 'border-slate-200 bg-white/90 backdrop-blur-md'
      }`} id="teacher-header">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className={`p-2.5 rounded-xl border shadow-inner ${
              theme === 'dark' ? 'bg-zinc-800 border-zinc-700 text-gold-450' : 'bg-gold-50 border-gold-250'
            }`}>
              <ClipboardList className={`w-6 h-6 ${theme === 'dark' ? 'text-gold-400' : 'text-gold-600'}`} />
            </div>
            <div>
              <span className={`text-xs uppercase font-extrabold tracking-widest font-mono ${theme === 'dark' ? 'text-gold-400' : 'text-gold-650'}`}>Academic Classroom Suite</span>
              <h1 className={`text-xl font-bold tracking-tight ${theme === 'dark' ? 'text-zinc-100' : 'text-slate-900'}`}>Phoenix Faculty Center</h1>
            </div>
          </div>

          <div className="flex items-center gap-4 self-end sm:self-center">
            <div className="text-right hidden md:block">
              <p className={`text-sm font-bold ${theme === 'dark' ? 'text-zinc-200' : 'text-slate-800'}`}>{user.name}</p>
              <p className="text-xs text-slate-500 font-mono">Advisor, Grade 10-A Academics</p>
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
                id="theme-toggle-teacher-dashboard-btn"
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
              id="teacher-logout-btn"
            >
              <LogOut className="w-4 h-4 cursor-pointer" />
              <span>Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Body */}
      <main className="flex-grow max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 w-full space-y-8" id="teacher-main">
        
        {/* Banner Announcement bar */}
        <section className="bg-white border border-slate-200 p-6 rounded-2xl flex flex-col md:flex-row gap-6 justify-between items-start md:items-center relative overflow-hidden shadow-sm" id="teacher-welcome-banner">
          <div className="absolute top-0 right-0 h-40 w-40 rounded-full bg-gold-500/5 blur-3xl" />
          <div className="space-y-1 relative z-10">
            <h2 className="text-xl font-extrabold text-slate-900 font-sans">Shaping Minds, Elevating Ecosystems.</h2>
            <p className="text-sm text-slate-500 max-w-xl">
              Teacher portal for Grade 10-A. Manage student check-ins, record daily homework evaluations, and publish grade announcements automatically.
            </p>
          </div>
          <div className="flex items-center gap-2.5 bg-gold-50 border border-gold-250 rounded-xl px-4 py-2 text-xs text-gold-800 font-extrabold font-mono" id="teacher-period-tag">
            <Star className="w-4 h-4 text-gold-600 fill-gold-500 animate-pulse" />
            Class Active: Period 2 Mathematics
          </div>
        </section>

        {/* Dashboard Grid Totals */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8" id="teacher-workspace-grid">
          
          {/* LEFT 2 COLS: ATTENDANCE WORKBOOK */}
          <div className="lg:col-span-2 bg-white border border-slate-200 rounded-2xl shadow-sm overflow-hidden" id="teacher-attendance-panel">
            <div className="p-6 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-slate-900">Daily Attendance Register</h3>
                <p className="text-xs text-slate-500 mt-0.5">Grade 10-A Homeroom • Roll-call checklists</p>
              </div>

              {/* Attendance quick counts */}
              <div className="flex items-center gap-2 text-xs font-mono" id="attendance-live-tallies">
                <span className="px-2.5 py-1 rounded bg-emerald-50 text-emerald-700 border border-emerald-200">
                  P: {presentCount}
                </span>
                <span className="px-2.5 py-1 rounded bg-red-50 text-red-700 border border-red-200">
                  A: {absentCount}
                </span>
                <span className="px-2.5 py-1 rounded bg-amber-50 text-amber-700 border border-amber-200">
                  L: {lateCount}
                </span>
              </div>
            </div>

            {/* Attendance Save Banner */}
            {attendanceSuccessMsg && (
              <div className="m-6 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-xs flex items-center gap-2.5 shadow-sm" id="attendance-success-banner">
                <Check className="w-4 h-4 text-emerald-500 flex-shrink-0" />
                <p className="font-semibold">{attendanceSuccessMsg}</p>
              </div>
            )}

            {/* Table roster */}
            <div className="divide-y divide-slate-100" id="attendance-roster-list">
              {attendanceList.map((record) => (
                <div key={record.studentId} className="p-4 md:px-6 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 hover:bg-slate-55/60 transition-all">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center font-mono font-bold text-xs text-slate-500 shadow-inner">
                      {record.studentName.split(' ')[0][0]}{record.studentName.split(' ').slice(-1)[0][0]}
                    </div>
                    <div>
                      <p className="text-sm font-bold text-slate-800">{record.studentName}</p>
                      <p className="text-xs text-slate-400 font-mono mt-0.5">Roll No: {record.rollNo}</p>
                    </div>
                  </div>

                  {/* Attendance toggle controls */}
                  <div className="flex gap-2 w-full sm:w-auto" id={`toggles-student-${record.studentId}`}>
                    {[
                      { status: 'PRESENT', label: 'Present', color: 'hover:bg-emerald-50 hover:text-emerald-700 border-slate-200 text-slate-500', activeCol: 'bg-emerald-500 text-white border-emerald-600' },
                      { status: 'ABSENT', label: 'Absent', color: 'hover:bg-red-50 hover:text-red-700 border-slate-200 text-slate-500', activeCol: 'bg-red-500 text-white border-red-600' },
                      { status: 'LATE', label: 'Late Arrival', color: 'hover:bg-amber-50 hover:text-amber-700 border-slate-200 text-slate-500', activeCol: 'bg-amber-500 text-white border-amber-600' }
                    ].map((mode) => {
                      const isActive = record.status === mode.status;
                      return (
                        <button
                          key={mode.status}
                          type="button"
                          onClick={() => handleToggleAttendance(record.studentId, mode.status as any)}
                          className={`flex-1 sm:flex-none text-xs rounded-lg py-1.5 px-3 border font-bold transition-all cursor-pointer ${
                            isActive ? mode.activeCol : mode.color
                          }`}
                        >
                          {mode.label}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            {/* Attendance actions */}
            <div className="p-6 bg-slate-50/50 border-t border-slate-200 flex justify-between items-center" id="attendance-footer-actions">
              <span className="text-xs text-slate-500 flex items-center gap-1 font-medium">
                <HelpCircle className="w-3.5 h-3.5 text-slate-400" />
                Parents are notified once attendance workbook is published.
              </span>
              
              <button
                type="button"
                disabled={savingAttendance}
                onClick={handleSaveAttendance}
                className="flex items-center gap-1.5 rounded-lg bg-maroon-700 hover:bg-maroon-800 transition-all font-semibold py-2.5 px-6 text-xs text-white pointer-events-auto cursor-pointer"
                id="save-attendance-btn"
              >
                {savingAttendance ? (
                  <>
                    <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                    <span>Publishing Logs...</span>
                  </>
                ) : (
                  <>
                    <CheckSquare className="w-4 h-4" />
                    <span>Publish Attendance</span>
                  </>
                )}
              </button>
            </div>
          </div>

          {/* RIGHT COL: HOMEWORK CREATOR & BOARD ANNOUNCEMENTS */}
          <div className="space-y-8" id="teacher-sidebar-cards">
            
            {/* ASSIGNMENT MANAGER CARD */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm" id="assignments-manager-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Active Assignments</h3>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">Track class homework grades</p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsAsgOpen(!isAsgOpen)}
                  className="rounded-lg bg-gold-50 text-gold-700 border border-gold-200 hover:bg-maroon-700 hover:text-white p-1 text-xs transition-colors cursor-pointer"
                  id="toggle-add-asg"
                  title="Create Class Homework"
                >
                  <PlusCircle className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Add Assignment Sub form */}
              {isAsgOpen && (
                <form onSubmit={handleAddAssignment} className="mb-5 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3" id="add-assignment-form">
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1 font-mono">Assignment Name</label>
                    <input
                      type="text"
                      required
                      placeholder="Calculus Trigonometry..."
                      value={asgTitle}
                      onChange={(e) => setAsgTitle(e.target.value)}
                      className="w-full rounded bg-white border border-slate-250 py-1.5 px-2.5 text-xs text-slate-800"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1 font-mono">Subject Name</label>
                      <input
                        type="text"
                        value={asgSub}
                        onChange={(e) => setAsgSub(e.target.value)}
                        className="w-full rounded bg-white border border-slate-250 py-1.5 px-2.5 text-xs text-slate-800"
                      />
                    </div>
                    <div>
                      <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-500 mb-1 font-mono">Due Date</label>
                      <input
                        type="date"
                        value={asgDue}
                        onChange={(e) => setAsgDue(e.target.value)}
                        className="w-full rounded bg-white border border-slate-250 py-1.5 px-2 text-xs text-slate-800"
                      />
                    </div>
                  </div>
                  <div className="flex justify-end gap-2 pt-2">
                    <button
                      type="button"
                      onClick={() => setIsAsgOpen(false)}
                      className="text-xs text-slate-500 py-1 px-2 hover:bg-slate-100 rounded cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="text-xs bg-maroon-700 hover:bg-maroon-800 text-white font-semibold py-1 px-3.5 rounded cursor-pointer"
                      id="save-new-asg"
                    >
                      Create
                    </button>
                  </div>
                </form>
              )}

              {/* Assignment item list */}
              <div className="space-y-4" id="assignments-deck">
                {assignments.map((asg) => (
                  <div key={asg.id} className="p-3.5 rounded-xl bg-slate-55/50 border border-slate-200 space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <h4 className="text-xs font-bold text-slate-800 tracking-snug">{asg.title}</h4>
                        <p className="text-[10px] text-slate-450 font-mono mt-0.5">{asg.subject}</p>
                      </div>
                      <span className={`text-[9px] uppercase font-mono px-2 py-0.5 rounded font-bold ${
                        asg.status === 'ACTIVE' ? 'bg-gold-50 text-gold-700 border border-gold-150' : 'bg-slate-100 text-slate-500'
                      }`}>
                        {asg.status}
                      </span>
                    </div>

                    <div className="flex justify-between items-center text-xs pt-1.5 border-t border-slate-100">
                      <span className="text-slate-500 text-[11px] font-medium">Submissions: <strong className="text-slate-800">{asg.submissionCount}</strong> / 6</span>
                      <span className="text-[10px] text-gold-700 font-mono font-bold font-semibold">Due: {asg.dueDate}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* CLASSROOM BULLETIN PANEL */}
            <div className="bg-white border border-slate-200 rounded-2xl p-6 shadow-sm" id="class-bulletin-card">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900">Bulletin & Announcements</h3>
                  <p className="text-xs text-slate-500 mt-0.5 font-medium">Broadcast school posts to parents</p>
                </div>

                <button
                  type="button"
                  onClick={() => setIsAnnOpen(!isAnnOpen)}
                  className="rounded-lg bg-gold-50 text-gold-700 border border-gold-250 hover:bg-maroon-700 hover:text-white p-1 text-xs transition-colors cursor-pointer"
                  id="toggle-add-ann"
                  title="Write announcement"
                >
                  <PlusCircle className="w-4.5 h-4.5" />
                </button>
              </div>

              {/* Form Add Announcement */}
              {isAnnOpen && (
                <form onSubmit={handleAddAnnouncement} className="mb-5 p-4 rounded-xl bg-slate-50 border border-slate-200 space-y-3 shadow-inner" id="add-announcement-form">
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-550 mb-0.5 font-mono">Subject Headline</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Science Fair scheduled..."
                      value={annTitle}
                      onChange={(e) => setAnnTitle(e.target.value)}
                      className="w-full rounded bg-white border border-slate-250 py-1.5 px-2.5 text-xs text-slate-800"
                    />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-550 mb-0.5 font-mono">Category Pillar</label>
                    <select
                      value={annCat}
                      onChange={(e) => setAnnCat(e.target.value as any)}
                      className="w-full rounded bg-white border border-slate-250 py-1.5 px-2.5 text-xs text-slate-800"
                    >
                      <option value="ACADEMIC">Academic</option>
                      <option value="EVENT">School Event</option>
                      <option value="URGENT">Urgency Broadcast</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase font-bold tracking-widest text-slate-550 mb-0.5 font-mono">Detailed Body Message</label>
                    <textarea
                      required
                      rows={3}
                      value={annContent}
                      onChange={(e) => setAnnContent(e.target.value)}
                      className="w-full rounded bg-white border border-slate-250 py-1.5 px-2.5 text-xs text-slate-800 resize-none"
                    />
                  </div>
                  <div className="flex justify-end gap-2 pt-1 font-sans">
                    <button
                      type="button"
                      onClick={() => setIsAnnOpen(false)}
                      className="text-xs text-slate-500 py-1 px-2 hover:bg-slate-100 rounded cursor-pointer font-bold"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="text-xs bg-maroon-700 hover:bg-maroon-800 text-white font-bold py-1 px-4 rounded cursor-pointer"
                      id="save-new-ann"
                    >
                      Broadcast
                    </button>
                  </div>
                </form>
              )}

              {/* Announcement Stack */}
              <div className="space-y-4 font-sans" id="bulletin-deck">
                {announcements.map((ann) => (
                  <div key={ann.id} className="p-3.5 rounded-xl bg-slate-55/50 border border-slate-200 space-y-2">
                    <div className="flex items-center justify-between">
                      <span className={`text-[10px] font-bold tracking-wider px-2 py-0.5 rounded-full font-mono ${
                        ann.category === 'URGENT' 
                          ? 'bg-red-50 text-red-600 border border-red-100' 
                          : ann.category === 'EVENT'
                            ? 'bg-purple-50 text-purple-600 border border-purple-100'
                            : 'bg-indigo-50 text-indigo-650 border border-indigo-150'
                      }`}>
                        {ann.category}
                      </span>
                      <span className="text-[10px] text-slate-450 font-mono font-semibold">{ann.date}</span>
                    </div>

                    <h4 className="text-xs font-bold text-slate-800 tracking-snug">{ann.title}</h4>
                    <p className="text-xs text-slate-500 leading-snug font-medium">{ann.content}</p>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>

      </main>

      {/* Corporate Dashboard Footer */}
      <footer className="border-t border-slate-200 bg-white py-5 mt-12 mb-0" id="teacher-footer">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-400">
          <p>© 2026 Phoenix Public School • Institutional Education Suite</p>
          <div className="flex gap-4 font-mono text-[11px]">
            <span>Secured Node: APP_3000</span>
            <span className="text-emerald-600 font-bold">Auth TLS 1.3</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
