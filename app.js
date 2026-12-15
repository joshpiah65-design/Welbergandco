import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  Briefcase,
  CheckCircle2,
  Clock,
  FileText,
  Layers,
  LogOut,
  MessageSquare,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import './index.css';
import { auth, db, isFirebaseConfigured } from './firebase.js';
import {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
} from 'firebase/auth';
import {
  collection,
  doc,
  onSnapshot,
  setDoc,
  updateDoc,
  addDoc,
  query,
  orderBy,
  serverTimestamp,
} from 'firebase/firestore';

const LEAD_EMAIL = 'joshpiah65@gmail.com';

const INITIAL_PENDING = [
  {
    id: 'req-01',
    clientName: 'Kofi Mensah',
    company: 'Accra Agro Logistics Ltd.',
    email: 'kofi@accraagrologistics.com',
    status: 'pending',
  },
  {
    id: 'req-02',
    clientName: 'Ama Boateng',
    company: 'Volta Cold Chain Co.',
    email: 'ama@voltacoldchain.com',
    status: 'pending',
  },
];

const INITIAL_NOTES = [
  {
    id: 'note-1',
    author: 'Joshua Appiah (Lead Consultant)',
    text: 'Q1 production unit-cost model aligned with target operating margin.',
  },
];

function WelbergPortal() {
  const [user, setUser] = useState(null);
  const [authMode, setAuthMode] = useState('login');
  const [email, setEmail] = useState(LEAD_EMAIL);
  const [password, setPassword] = useState('');
  const [companyInput, setCompanyInput] = useState('');
  const [authError, setAuthError] = useState('');
  const [activeTab, setActiveTab] = useState('economics');

  // Production & unit economics state
  const [units, setUnits] = useState(500);
  const [unitPrice, setUnitPrice] = useState(120);
  const [fixedCost, setFixedCost] = useState(8500);
  const [variableCostPerUnit, setVariableCostPerUnit] = useState(54);

  // Approvals & advisory notes state
  const [approvals, setApprovals] = useState(INITIAL_PENDING);
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [draftNote, setDraftNote] = useState('');

  const isLead = useMemo(() => {
    const activeEmail = user?.email || (email === LEAD_EMAIL && !isFirebaseConfigured ? LEAD_EMAIL : '');
    return activeEmail.toLowerCase() === LEAD_EMAIL;
  }, [user, email]);

  const metrics = useMemo(() => {
    const revenue = units * unitPrice;
    const totalVariable = units * variableCostPerUnit;
    const totalCost = fixedCost + totalVariable;
    const netProfit = revenue - totalCost;
    const contributionMargin = unitPrice - variableCostPerUnit;
    const breakEvenUnits =
      contributionMargin > 0 ? Math.ceil(fixedCost / contributionMargin) : 0;
    const marginPct = revenue > 0 ? ((netProfit / revenue) * 100).toFixed(1) : '0.0';
    return { revenue, totalCost, netProfit, breakEvenUnits, marginPct };
  }, [units, unitPrice, fixedCost, variableCostPerUnit]);

  useEffect(() => {
    if (!auth) return;
    return onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });
  }, []);

  useEffect(() => {
    if (!db || !isFirebaseConfigured) return;

    const unsubApprovals = onSnapshot(
      collection(db, 'client_approvals'),
      (snap) => {
        if (!snap.empty) {
          setApprovals(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        }
      },
      () => {}
    );

    const qNotes = query(collection(db, 'advisory_notes'), orderBy('createdAt', 'desc'));
    const unsubNotes = onSnapshot(
      qNotes,
      (snap) => {
        if (!snap.empty) {
          setNotes(snap.docs.map((d) => ({ id: d.id, ...d.data() })));
        }
      },
      () => {}
    );

    return () => {
      unsubApprovals();
      unsubNotes();
    };
  }, []);

  async function handleAuthSubmit(e) {
    e.preventDefault();
    setAuthError('');

    if (!isFirebaseConfigured || !auth) {
      setUser({ email: email.trim() || LEAD_EMAIL });
      return;
    }

    try {
      if (authMode === 'login') {
        await signInWithEmailAndPassword(auth, email.trim(), password);
      } else {
        const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
        if (db) {
          await setDoc(doc(db, 'client_approvals', cred.user.uid), {
            clientName: email.trim().split('@')[0],
            company: companyInput.trim() || 'Client Organization',
            email: email.trim(),
            status: 'pending',
          });
        }
      }
    } catch (err) {
      setAuthError(err.message || 'Authentication failed.');
    }
  }

  async function handleSignOut() {
    if (auth && isFirebaseConfigured) {
      await signOut(auth);
    }
    setUser(null);
  }

  async function updateApprovalStatus(id, nextStatus) {
    setApprovals((prev) =>
      prev.map((item) => (item.id === id ? { ...item, status: nextStatus } : item))
    );
    if (db && isFirebaseConfigured) {
      try {
        await updateDoc(doc(db, 'client_approvals', id), { status: nextStatus });
      } catch {
        // Keep optimistic UI state
      }
    }
  }

  async function handleAddNote(e) {
    e.preventDefault();
    if (!draftNote.trim()) return;
    const entry = {
      id: String(Date.now()),
      author: user?.email || LEAD_EMAIL,
      text: draftNote.trim(),
    };
    setNotes((prev) => [entry, ...prev]);
    setDraftNote('');

    if (db && isFirebaseConfigured) {
      try {
        await addDoc(collection(db, 'advisory_notes'), {
          author: entry.author,
          text: entry.text,
          createdAt: serverTimestamp(),
        });
      } catch {
        // Keep local note
      }
    }
  }

  return (
    <div className="min-h-screen bg-[#070a0f] text-slate-100">
      <header className="border-b border-slate-800/80 bg-[#0b1019]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-sky-400/30 bg-sky-500/10 text-sky-400">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-lg font-semibold tracking-tight text-white">
                  Welberg &amp; Co.
                </span>
                <span className="rounded-full border border-sky-400/30 bg-sky-500/10 px-2.5 py-0.5 text-xs font-medium text-sky-300">
                  {isLead ? 'Lead Consultant' : 'Advisory Portal'}
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Economic Production Modeling, Strategy &amp; Client Operations
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="hidden text-xs text-slate-400 sm:inline">
              {user?.email || 'Guest Preview'}
            </span>
            {user && (
              <button
                type="button"
                onClick={handleSignOut}
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-700 bg-slate-900 px-3 py-1.5 text-xs font-medium text-slate-200 hover:border-slate-600"
              >
                <LogOut className="h-3.5 w-3.5" />
                Sign Out
              </button>
            )}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6">
        {!user ? (
          <div className="mx-auto max-w-md rounded-2xl border border-slate-800 bg-[#0e141f] p-6 shadow-xl">
            <div className="mb-4 flex items-center justify-between">
              <h1 className="text-xl font-semibold text-white">
                {authMode === 'login' ? 'Consultant & Client Sign In' : 'Request Client Access'}
              </h1>
              <div className="flex rounded-lg bg-slate-900 p-1 text-xs">
                <button
                  type="button"
                  onClick={() => setAuthMode('login')}
                  className={`rounded-md px-2.5 py-1 ${
                    authMode === 'login' ? 'bg-sky-500 text-slate-950 font-semibold' : 'text-slate-400'
                  }`}
                >
                  Sign In
                </button>
                <button
                  type="button"
                  onClick={() => setAuthMode('register')}
                  className={`rounded-md px-2.5 py-1 ${
                    authMode === 'register' ? 'bg-sky-500 text-slate-950 font-semibold' : 'text-slate-400'
                  }`}
                >
                  Register
                </button>
              </div>
            </div>

            <form onSubmit={handleAuthSubmit} className="space-y-4">
              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Email</label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>

              {authMode === 'register' && (
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-300">
                    Company Name
                  </label>
                  <input
                    type="text"
                    value={companyInput}
                    onChange={(e) => setCompanyInput(e.target.value)}
                    placeholder="e.g. Welberg Ventures"
                    className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="mb-1 block text-xs font-medium text-slate-300">Password</label>
                <input
                  type="password"
                  required={isFirebaseConfigured}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder={isFirebaseConfigured ? 'Enter password' : 'Optional in preview mode'}
                  className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2.5 text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>

              {authError && (
                <p className="rounded-lg border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs text-rose-300">
                  {authError}
                </p>
              )}

              <button
                type="submit"
                className="w-full rounded-xl bg-sky-400 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-sky-300"
              >
                {authMode === 'login' ? 'Enter Workspace' : 'Submit Registration'}
              </button>
            </form>
          </div>
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setActiveTab('economics')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium ${
                  activeTab === 'economics'
                    ? 'bg-sky-400 text-slate-950 font-semibold'
                    : 'border border-slate-800 bg-[#0e141f] text-slate-300'
                }`}
              >
                <TrendingUp className="h-4 w-4" />
                Production &amp; Profit Model
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('approvals')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium ${
                  activeTab === 'approvals'
                    ? 'bg-sky-400 text-slate-950 font-semibold'
                    : 'border border-slate-800 bg-[#0e141f] text-slate-300'
                }`}
              >
                <ShieldCheck className="h-4 w-4" />
                Approval Queue ({approvals.filter((a) => a.status === 'pending').length})
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('memos')}
                className={`inline-flex items-center gap-2 rounded-xl px-4 py-2 text-sm font-medium ${
                  activeTab === 'memos'
                    ? 'bg-sky-400 text-slate-950 font-semibold'
                    : 'border border-slate-800 bg-[#0e141f] text-slate-300'
                }`}
              >
                <FileText className="h-4 w-4" />
                Advisory Briefs
              </button>
            </div>

            {activeTab === 'economics' && (
              <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#0e141f] p-5 lg:col-span-1">
                  <div className="flex items-center gap-2 text-sm font-semibold text-white">
                    <Layers className="h-4 w-4 text-sky-400" />
                    Input Parameters
                  </div>

                  {[
                    { label: 'Output Volume (Units)', val: units, set: setUnits },
                    { label: 'Unit Price ($)', val: unitPrice, set: setUnitPrice },
                    { label: 'Variable Cost / Unit ($)', val: variableCostPerUnit, set: setVariableCostPerUnit },
                    { label: 'Fixed Costs ($)', val: fixedCost, set: setFixedCost },
                  ].map((field) => (
                    <div key={field.label}>
                      <label className="mb-1 block text-xs text-slate-400">{field.label}</label>
                      <input
                        type="number"
                        value={field.val}
                        onChange={(e) => field.set(Number(e.target.value) || 0)}
                        className="w-full rounded-xl border border-slate-700 bg-slate-950 px-3 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                  ))}
                </div>

                <div className="grid gap-4 sm:grid-cols-2 lg:col-span-2">
                  <div className="rounded-2xl border border-slate-800 bg-[#0e141f] p-5">
                    <p className="text-xs text-slate-400">Projected Revenue</p>
                    <p className="mt-2 text-2xl font-semibold text-white">
                      ${metrics.revenue.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-[#0e141f] p-5">
                    <p className="text-xs text-slate-400">Total Cost (Fixed + Variable)</p>
                    <p className="mt-2 text-2xl font-semibold text-slate-200">
                      ${metrics.totalCost.toLocaleString()}
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-[#0e141f] p-5">
                    <p className="text-xs text-slate-400">Net Operating Profit</p>
                    <p
                      className={`mt-2 text-2xl font-semibold ${
                        metrics.netProfit >= 0 ? 'text-emerald-400' : 'text-rose-400'
                      }`}
                    >
                      ${metrics.netProfit.toLocaleString()} ({metrics.marginPct}%)
                    </p>
                  </div>
                  <div className="rounded-2xl border border-slate-800 bg-[#0e141f] p-5">
                    <p className="text-xs text-slate-400">Break-Even Output</p>
                    <p className="mt-2 text-2xl font-semibold text-sky-400">
                      {metrics.breakEvenUnits.toLocaleString()} units
                    </p>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'approvals' && (
              <div className="space-y-3 rounded-2xl border border-slate-800 bg-[#0e141f] p-5">
                <h2 className="text-base font-semibold text-white">Client Access Requests</h2>
                {approvals.map((item) => (
                  <div
                    key={item.id}
                    className="flex flex-wrap items-center justify-between gap-4 rounded-xl border border-slate-800 bg-slate-950/80 p-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-white">{item.company}</p>
                      <p className="text-xs text-slate-400">
                        {item.clientName} · {item.email}
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="inline-flex items-center gap-1 rounded-full border border-slate-700 px-2.5 py-1 text-xs capitalize text-slate-300">
                        {item.status === 'approved' ? (
                          <CheckCircle2 className="h-3.5 w-3.5 text-emerald-400" />
                        ) : (
                          <Clock className="h-3.5 w-3.5 text-amber-400" />
                        )}
                        {item.status}
                      </span>
                      {isLead && item.status !== 'approved' && (
                        <button
                          type="button"
                          onClick={() => updateApprovalStatus(item.id, 'approved')}
                          className="rounded-lg bg-emerald-400 px-3 py-1.5 text-xs font-semibold text-slate-950 hover:bg-emerald-300"
                        >
                          Approve
                        </button>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'memos' && (
              <div className="space-y-4 rounded-2xl border border-slate-800 bg-[#0e141f] p-5">
                <div className="flex items-center gap-2 text-base font-semibold text-white">
                  <MessageSquare className="h-4 w-4 text-sky-400" />
                  Advisory Briefs &amp; Strategy Notes
                </div>

                <form onSubmit={handleAddNote} className="flex gap-2">
                  <input
                    type="text"
                    value={draftNote}
                    onChange={(e) => setDraftNote(e.target.value)}
                    placeholder="Write a strategy update or client briefing note..."
                    className="flex-1 rounded-xl border border-slate-700 bg-slate-950 px-3.5 py-2 text-sm text-white focus:border-sky-400 focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-xl bg-sky-400 px-4 py-2 text-sm font-semibold text-slate-950 hover:bg-sky-300"
                  >
                    Post
                  </button>
                </form>

                <div className="space-y-2.5">
                  {notes.map((n) => (
                    <div
                      key={n.id}
                      className="rounded-xl border border-slate-800 bg-slate-950/80 p-3.5"
                    >
                      <p className="text-xs font-medium text-sky-300">{n.author}</p>
                      <p className="mt-1 text-sm text-slate-200">{n.text}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}

const container = document.getElementById('root');
if (container) {
  createRoot(container).render(
    <React.StrictMode>
      <WelbergPortal />
    </React.StrictMode>
  );
}
