import React, { useState, useEffect, useMemo } from 'react';
import {
  Building2, TrendingUp, DollarSign, FileText, Presentation, Factory,
  Globe, ShieldCheck, MessageSquare, Plus, Trash2, Download, Upload,
  RotateCcw, CheckCircle2, XCircle, Clock, Lock, Unlock, Eye, EyeOff,
  Send, Sparkles, Sliders, Calculator, ArrowRight, ArrowLeft, Maximize2,
  Minimize2, Users, Briefcase, BarChart3, PieChart, AlertTriangle, Check,
  Search, Filter, Play, Pause, ChevronRight, UserCheck, LogOut, Award,
  Layers, Activity, FileSpreadsheet, Printer, Share2, Zap
} from 'lucide-react';
import './index.css';

// ============================================================================
// SAFE STORAGE HELPER (Prevents SecurityError in sandboxed iframes)
// ============================================================================
const memoryFallback = {};
const safeStorage = {
  getItem(key) {
    try {
      const val = window.localStorage.getItem(key);
      return val !== null ? val : (memoryFallback[key] ?? null);
    } catch {
      return memoryFallback[key] ?? null;
    }
  },
  setItem(key, value) {
    memoryFallback[key] = value;
    try {
      window.localStorage.setItem(key, value);
    } catch {
      // Silently rely on memoryFallback if storage is blocked
    }
  },
  removeItem(key) {
    delete memoryFallback[key];
    try {
      window.localStorage.removeItem(key);
    } catch {
      // Ignore
    }
  }
};

// ============================================================================
// BRAND EMBLEM & QR SVG COMPONENTS
// ============================================================================
const WelbergEagleEmblem = ({ className = "w-11 h-11" }) => (
  <svg viewBox="0 0 80 80" className={className} fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="wbNavyFrame" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0b1d3d" />
        <stop offset="55%" stopColor="#071329" />
        <stop offset="100%" stopColor="#040b18" />
      </linearGradient>
      <linearGradient id="wbRibbonAccent" x1="0" y1="0" x2="80" y2="80" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#38bdf8" />
        <stop offset="60%" stopColor="#0284c7" />
        <stop offset="100%" stopColor="#1d4ed8" />
      </linearGradient>
    </defs>
    <rect x="2" y="2" width="76" height="76" rx="18" fill="url(#wbNavyFrame)" stroke="#38bdf8" strokeWidth="1.5" strokeOpacity="0.45" />
    {/* Subtle geometric blue ribbon accent on right edge */}
    <path d="M58 10L76 22V35L58 23V10Z" fill="url(#wbRibbonAccent)" opacity="0.65" />
    <path d="M54 32L76 47V61L54 46V32Z" fill="url(#wbRibbonAccent)" opacity="0.85" />
    {/* Crisp White Stylized Eagle / Phoenix with Outstretched Wings */}
    <path
      d="M40 24C42.3 24 44.1 25.6 44.5 27.8L48.4 28.7C49.2 28.9 49.5 29.9 48.9 30.5L46.4 32.8C46.8 36.2 45.7 39.8 43.4 42.6L46.7 51.5L42.8 49.4L40 54.5L37.2 49.4L33.3 51.5L36.6 42.6C34.3 39.8 33.2 36.2 33.6 32.8L31.1 30.5C30.5 29.9 30.8 28.9 31.6 28.7L35.5 27.8C35.9 25.6 37.7 24 40 24Z"
      fill="#ffffff"
    />
    {/* Left Outstretched Layered Wing */}
    <path d="M35.8 31.4L13 18.5C14.8 23.8 18.8 28.2 24.4 31.1L34.5 35.4L35.8 31.4Z" fill="#ffffff" />
    <path d="M34.8 35.9L17.5 28.2C19.6 32.3 23.2 35.5 27.8 37.5L34.2 39.5L34.8 35.9Z" fill="#f8fafc" />
    <path d="M34.4 40.1L22.5 36.8C24.5 40.1 27.6 42.5 31.4 43.8L35.3 44.2L34.4 40.1Z" fill="#e2e8f0" />
    {/* Right Outstretched Layered Wing */}
    <path d="M44.2 31.4L67 18.5C65.2 23.8 61.2 28.2 55.6 31.1L45.5 35.4L44.2 31.4Z" fill="#ffffff" />
    <path d="M45.2 35.9L62.5 28.2C60.4 32.3 56.8 35.5 52.2 37.5L45.8 39.5L45.2 35.9Z" fill="#f8fafc" />
    <path d="M45.6 40.1L57.5 36.8C55.5 40.1 52.4 42.5 48.6 43.8L44.7 44.2L45.6 40.1Z" fill="#e2e8f0" />
    {/* Tail Plumes */}
    <path d="M37.5 52.5L33 61.5L37.8 59.2L40 64.5L42.2 59.2L47 61.5L42.5 52.5L40 55.2L37.5 52.5Z" fill="#ffffff" />
  </svg>
);

const WelbergBrandLockup = ({ compact = false }) => (
  <div className="flex items-center gap-3">
    <WelbergEagleEmblem className={compact ? "w-10 h-10 shrink-0" : "w-12 h-12 shrink-0"} />
    <div>
      <div className="flex items-center gap-2 flex-wrap">
        <span className={`${compact ? "text-base" : "text-lg sm:text-xl"} font-extrabold tracking-tight text-white leading-none`}>
          Welberg &amp; co.
        </span>
        {!compact && (
          <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30">
            Analysis. Solutions. Growth
          </span>
        )}
      </div>
      <p className="text-xs italic text-sky-300/95 font-medium tracking-wide mt-0.5">
        Business Developers {compact ? "• Analysis. Solutions. Growth" : ""}
      </p>
    </div>
  </div>
);

const WelbergQR = () => {
  // Deterministic 11x11 crisp QR-style matrix representing www.welberg&co.com
  const matrix = [
    [1,1,1,1,1,0,1,1,1,1,1],
    [1,0,0,0,1,0,1,0,0,0,1],
    [1,0,1,0,1,1,1,0,1,0,1],
    [1,0,0,0,1,0,1,0,0,0,1],
    [1,1,1,1,1,0,1,1,1,1,1],
    [0,0,1,0,1,1,0,1,0,1,0],
    [1,1,1,1,1,0,1,0,1,1,1],
    [1,0,0,0,1,1,0,1,0,0,1],
    [1,0,1,0,1,0,1,1,1,0,1],
    [1,0,0,0,1,1,0,0,1,0,1],
    [1,1,1,1,1,0,1,0,1,1,1],
  ];
  return (
    <svg viewBox="0 0 130 130" className="w-16 h-16 rounded-lg bg-white p-1.5 shadow-md" xmlns="http://www.w3.org/2000/svg">
      <rect width="130" height="130" fill="#ffffff" />
      {matrix.map((row, rIdx) =>
        row.map((cell, cIdx) =>
          cell ? (
            <rect
              key={`${rIdx}-${cIdx}`}
              x={10 + cIdx * 10}
              y={10 + rIdx * 10}
              width="9"
              height="9"
              rx="1.5"
              fill="#060d1f"
            />
          ) : null
        )
      )}
    </svg>
  );
};

// ============================================================================
// INITIAL SEED DATA
// ============================================================================
const INITIAL_COMPANIES = [
  {
    id: 'co-nexit',
    name: 'Nexit Construction Ltd',
    sector: 'Civil Engineering & Infrastructure',
    location: 'Accra, Ghana',
    economics: {
      labor: 48,
      capital: 32,
      wageRate: 420,
      rentalRate: 680,
      fixedCost: 18500,
      demandIntercept: 1450,
      demandSlope: 0.85,
      alpha: 0.55,
      beta: 0.45,
      marketStructure: 'Oligopoly (Kinked/Cournot)',
      scenario: 'Base Case'
    },
    payroll: [
      { id: 'emp-1', name: 'Kwame Mensah', role: 'Lead Civil Engineer', dept: 'Engineering', base: '8500', allowance: '1200', bonus: '650' },
      { id: 'emp-2', name: 'Abena Osei', role: 'Quantity Surveyor', dept: 'Estimating', base: '6800', allowance: '950', bonus: '400' },
      { id: 'emp-3', name: 'Kofi Boateng', role: 'Site Operations Mgr', dept: 'Operations', base: '7200', allowance: '1100', bonus: '=D4*0.1' },
      { id: 'emp-4', name: 'Efua Ansah', role: 'Procurement Officer', dept: 'Supply Chain', base: '5400', allowance: '700', bonus: '300' },
      { id: 'emp-5', name: 'Yaw Asante', role: 'Safety & QA Inspector', dept: 'Compliance', base: '4900', allowance: '600', bonus: '250' },
    ],
    memo: {
      to: 'Board of Directors, Nexit Construction Ltd',
      from: 'Joshua Appiah — Senior Business Developer, Welberg & Co.',
      date: '2026-12-11',
      subject: 'Q1–Q2 Margin Optimization & Oligopoly Bid Strategy',
      summary: 'Our econometric audit of Nexit Construction Ltd reveals strong returns to scale (α + β = 1.00) with high fixed overhead sensitivity. By aligning project bid pricing closer to the MR = MC equilibrium and automating precast concrete batching, net operating margin can expand by 6.4% over the next two quarters.',
      recommendations: '1. Lock in 6-month forward cement and steel supply contracts to insulate variable costs against a +15% worst-case input shock.\n2. Reallocate 12% of overtime labor hours into automated batching equipment.\n3. Implement tiered milestone billing to accelerate working capital turnover.',
      actionItems: '• CFO & Welberg Advisory Team to finalize Q1 CapEx allocation by Friday.\n• Procurement to issue vendor RFPs under fixed-rate clauses.\n• Monthly KPI review scheduled on Welberg Executive Portal.'
    },
    slides: [
      {
        id: 'sl-1',
        title: 'Nexit Construction Ltd — Strategic Growth Blueprint',
        subtitle: 'Welberg & co. — Business Developers • Analysis. Solutions. Growth (Accra)',
        bullets: [
          'Comprehensive production cost, factor elasticity & oligopoly pricing audit',
          'Target: +18.5% net economic profit expansion over 2 quarters',
          'Full payroll statutory compliance & CapEx modernization roadmap'
        ],
        metric: '+18.5% Target Profit Lift'
      },
      {
        id: 'sl-2',
        title: 'Production Economics & Cost Structure',
        subtitle: 'Factor Allocation (Labor L=48, Capital K=32)',
        bullets: [
          'Balanced Cobb-Douglas output elasticity minimizes marginal cost drift',
          'Break-even threshold comfortably below current contracted volume',
          'High Margin of Safety buffers against seasonal material price spikes'
        ],
        metric: 'MR = MC Equilibrium Aligned'
      },
      {
        id: 'sl-3',
        title: 'Capital Investment & Execution Roadmap',
        subtitle: 'Automated Precast & Fleet Upgrade',
        bullets: [
          'Positive Net Present Value (NPV) under 14% hurdle discount rate',
          'Payback period achieved inside 2.4 operating years',
          'Immediate implementation via Welberg & Co. monthly advisory sprints'
        ],
        metric: '2.4 Yrs Payback Period'
      }
    ],
    advisory: {
      stations: 5,
      cycleTimeMin: 18,
      defectRatePct: 2.8,
      targetDailyUnits: 120,
      capexInitial: 145000,
      capexAnnualInflow: 62000,
      capexYears: 5,
      capexDiscountRate: 14
    },
    chat: [
      {
        id: 'msg-1',
        sender: 'consultant',
        senderName: 'Joshua Appiah (Welberg & Co.)',
        text: 'Welcome to Nexit Construction Ltd’s dedicated strategy workspace. We have uploaded your latest Oligopoly production model and Q1 memo.',
        timestamp: '09:15 AM'
      },
      {
        id: 'msg-2',
        sender: 'client',
        senderName: 'Kwame Mensah',
        text: 'Thank you Joshua! Reviewing the MR = MC pricing numbers now before our afternoon board meeting.',
        timestamp: '09:24 AM'
      }
    ]
  },
  {
    id: 'co-apex',
    name: 'Apex Agro-Processing Co.',
    sector: 'Agribusiness & Cocoa Value-Addition',
    location: 'Kumasi & Tema, Ghana',
    economics: {
      labor: 64,
      capital: 40,
      wageRate: 340,
      rentalRate: 590,
      fixedCost: 22000,
      demandIntercept: 1280,
      demandSlope: 0.55,
      alpha: 0.60,
      beta: 0.45,
      marketStructure: 'Monopolistic Competition',
      scenario: 'Base Case'
    },
    payroll: [
      { id: 'a-1', name: 'Nana Ama Darko', role: 'Plant Director', dept: 'Production', base: '9200', allowance: '1400', bonus: '800' },
      { id: 'a-2', name: 'Samuel Tetteh', role: 'Food Quality Chemist', dept: 'QA Lab', base: '6400', allowance: '850', bonus: '350' },
      { id: 'a-3', name: 'Akosua Frimpong', role: 'Export Logistics Lead', dept: 'Exports', base: '6100', allowance: '900', bonus: '=D4*0.08' },
    ],
    memo: {
      to: 'Executive Management, Apex Agro-Processing Co.',
      from: 'Welberg & Co. — Business Developers',
      date: '2026-12-11',
      subject: 'Increasing Returns to Scale & Export Packaging Expansion',
      summary: 'Apex Agro-Processing exhibits Increasing Returns to Scale (α + β = 1.05). Scaling processing throughput lowers Average Total Cost (ATC) per metric ton, creating strong export price competitiveness.',
      recommendations: '1. Expand automated roasting and packaging line capacity by 25%.\n2. Differentiate organic single-origin cocoa butter SKUs to capture monopolistic price premiums.\n3. Hedge FX receivables across USD and GHS treasury accounts.',
      actionItems: '• Approve packaging line CapEx evaluation.\n• Initiate EU organic certification audit.'
    },
    slides: [
      {
        id: 'asl-1',
        title: 'Apex Agro-Processing Co. — Export Scale Strategy',
        subtitle: 'Welberg & Co. Agribusiness Advisory',
        bullets: [
          'Leveraging Increasing Returns to Scale (1.05) to compress unit costs',
          'Brand differentiation in specialty cocoa & shea derivatives',
          'Disciplined payroll & shift productivity tracking'
        ],
        metric: '1.05 Increasing Returns'
      }
    ],
    advisory: {
      stations: 6,
      cycleTimeMin: 12,
      defectRatePct: 1.9,
      targetDailyUnits: 190,
      capexInitial: 180000,
      capexAnnualInflow: 78000,
      capexYears: 5,
      capexDiscountRate: 13
    },
    chat: [
      {
        id: 'amsg-1',
        sender: 'consultant',
        senderName: 'Joshua Appiah (Welberg & Co.)',
        text: 'Apex Agro-Processing workspace is active. Let us know if you want to stress-test cocoa bean input costs.',
        timestamp: '10:05 AM'
      }
    ]
  },
  {
    id: 'co-volta',
    name: 'Volta Logistics & Fleet',
    sector: 'Supply Chain, Haulage & Cold Chain',
    location: 'Tema Port Corridor, Ghana',
    economics: {
      labor: 38,
      capital: 52,
      wageRate: 390,
      rentalRate: 740,
      fixedCost: 26500,
      demandIntercept: 1620,
      demandSlope: 0.95,
      alpha: 0.42,
      beta: 0.56,
      marketStructure: 'Perfect Competition',
      scenario: 'Base Case'
    },
    payroll: [
      { id: 'v-1', name: 'Emmanuel Quaye', role: 'Fleet Operations Head', dept: 'Fleet', base: '7800', allowance: '1150', bonus: '500' },
      { id: 'v-2', name: 'Grace Mensah', role: 'Cold-Chain Coordinator', dept: 'Cold Chain', base: '5900', allowance: '800', bonus: '420' },
      { id: 'v-3', name: 'Daniel Owusu', role: 'Route Dispatch Analyst', dept: 'Dispatch', base: '5200', allowance: '650', bonus: '300' },
    ],
    memo: {
      to: 'Managing Partner, Volta Logistics & Fleet',
      from: 'Welberg & Co. — Business Developers',
      date: '2026-12-11',
      subject: 'Fleet Utilization & Marginal Cost Per Kilometer Reduction',
      summary: 'Operating in a highly competitive haulage market requires strict Marginal Cost (MC) discipline. Telematics route optimization reduces deadhead mileage by 14%.',
      recommendations: '1. Enforce fuel-efficiency bonuses tied to route telemetry.\n2. Shift 30% of fleet capacity into higher-margin refrigerated cold-chain contracts.',
      actionItems: '• Deploy GPS fuel sensors across 18 heavy-duty trucks.'
    },
    slides: [
      {
        id: 'vsl-1',
        title: 'Volta Logistics & Fleet — Cost Leadership Deck',
        subtitle: 'Welberg & Co. Transport & Supply Chain Practice',
        bullets: [
          'Reducing Marginal Cost per ton-kilometer in competitive corridors',
          'Cold-chain diversification for resilient recurring contracts'
        ],
        metric: '-14% Deadhead Cost'
      }
    ],
    advisory: {
      stations: 4,
      cycleTimeMin: 22,
      defectRatePct: 1.5,
      targetDailyUnits: 95,
      capexInitial: 210000,
      capexAnnualInflow: 84000,
      capexYears: 5,
      capexDiscountRate: 15
    },
    chat: [
      {
        id: 'vmsg-1',
        sender: 'consultant',
        senderName: 'Joshua Appiah (Welberg & Co.)',
        text: 'Volta Logistics Q1 fleet utilization benchmarks are ready for review.',
        timestamp: '11:10 AM'
      }
    ]
  }
];

const INITIAL_CLIENT_ACCOUNTS = [
  {
    id: 'acc-seed-pending',
    fullName: 'Kwame Mensah',
    email: 'kwame.mensah@nexitconstruction.com',
    password: 'password123',
    companyId: 'co-nexit',
    status: 'pending',
    createdAt: '2026-12-11 08:45 AM'
  },
  {
    id: 'acc-seed-approved',
    fullName: 'Nana Ama Darko',
    email: 'nana.darko@apexagro.com',
    password: 'password123',
    companyId: 'co-apex',
    status: 'approved',
    createdAt: '2026-12-10 02:15 PM'
  }
];

const INITIAL_STOCKS = [
  { ticker: 'NVDA', name: 'NVIDIA Corporation', sector: 'Semiconductors & AI', price: 142.65, changePct: 3.42, cap: '$3.48T', pe: '54.2x' },
  { ticker: 'MSFT', name: 'Microsoft Corp.', sector: 'Cloud & Enterprise AI', price: 448.90, changePct: 1.28, cap: '$3.34T', pe: '36.8x' },
  { ticker: 'AAPL', name: 'Apple Inc.', sector: 'Consumer Tech', price: 246.30, changePct: 0.94, cap: '$3.72T', pe: '37.1x' },
  { ticker: 'AMZN', name: 'Amazon.com Inc.', sector: 'Cloud & E-Commerce', price: 227.15, changePct: 2.15, cap: '$2.39T', pe: '44.5x' },
  { ticker: 'GOOGL', name: 'Alphabet Inc.', sector: 'AI & Digital Ads', price: 192.40, changePct: 1.67, cap: '$2.36T', pe: '25.4x' },
  { ticker: 'META', name: 'Meta Platforms Inc.', sector: 'Social & AI', price: 624.80, changePct: 2.84, cap: '$1.58T', pe: '28.9x' },
  { ticker: 'TSM', name: 'Taiwan Semiconductor', sector: 'Semiconductors & AI', price: 204.50, changePct: 2.51, cap: '$1.06T', pe: '31.2x' },
  { ticker: 'LLY', name: 'Eli Lilly & Co.', sector: 'Healthcare & Biotech', price: 812.40, changePct: 1.45, cap: '$771B', pe: '62.0x' },
  { ticker: 'JPM', name: 'JPMorgan Chase & Co.', sector: 'Global Banking', price: 248.75, changePct: 0.82, cap: '$701B', pe: '13.6x' },
  { ticker: 'ASML', name: 'ASML Holding N.V.', sector: 'Semiconductors & AI', price: 738.20, changePct: 1.93, cap: '$291B', pe: '35.7x' },
];

// ============================================================================
// ECONOMETRIC & PAYROLL CALCULATION ENGINES
// ============================================================================
function computeEconomicsMetrics(econ) {
  const {
    labor, capital, wageRate, rentalRate, fixedCost,
    demandIntercept, demandSlope, alpha, beta, marketStructure, scenario
  } = econ;

  const demandMult = scenario === 'Best Case (+12% Demand, -8% Cost)' ? 1.12
    : scenario === 'Worst Case (-15% Demand, +15% Cost)' ? 0.85 : 1.0;
  const costMult = scenario === 'Best Case (+12% Demand, -8% Cost)' ? 0.92
    : scenario === 'Worst Case (-15% Demand, +15% Cost)' ? 1.15 : 1.0;

  // Cobb-Douglas Production Function: Q = A * L^alpha * K^beta (scaled with A = 18)
  const tfp = 18;
  const Q = Math.max(1, tfp * Math.pow(Math.max(1, labor), alpha) * Math.pow(Math.max(1, capital), beta));

  const adjIntercept = demandIntercept * demandMult;
  let effectiveSlope = demandSlope;
  if (marketStructure === 'Perfect Competition') effectiveSlope = 0.02;
  else if (marketStructure === 'Monopolistic Competition') effectiveSlope = demandSlope * 0.75;
  else if (marketStructure === 'Oligopoly (Kinked/Cournot)') effectiveSlope = demandSlope * 1.15;
  else if (marketStructure === 'Pure Monopoly') effectiveSlope = demandSlope * 1.45;

  const P = Math.max(25, adjIntercept - effectiveSlope * Q);
  const MR = marketStructure === 'Perfect Competition'
    ? P
    : Math.max(10, adjIntercept - 2 * effectiveSlope * Q);

  const variableCost = (labor * wageRate + capital * rentalRate) * costMult;
  const TC = fixedCost + variableCost;
  const TR = P * Q;
  const profit = TR - TC;
  const marginPct = TR > 0 ? (profit / TR) * 100 : 0;

  const AVC = variableCost / Q;
  const ATC = TC / Q;
  const MC = AVC * (1 / Math.max(0.3, alpha + beta));

  const contributionPerUnit = Math.max(1, P - AVC);
  const breakEvenQ = Math.round(fixedCost / contributionPerUnit);
  const marginOfSafetyPct = Q > 0 ? ((Q - breakEvenQ) / Q) * 100 : 0;

  // Price Elasticity of Demand |PED| = (dQ/dP)*(P/Q) = (1/slope)*(P/Q)
  const ped = effectiveSlope > 0 ? Math.min(9.99, (1 / effectiveSlope) * (P / Q)) : 9.99;
  const returnsToScaleSum = Number((alpha + beta).toFixed(2));
  const returnsToScaleLabel = returnsToScaleSum > 1.01
    ? 'Increasing Returns to Scale'
    : returnsToScaleSum < 0.99
      ? 'Decreasing Returns to Scale'
      : 'Constant Returns to Scale';

  return {
    Q, P, MR, TR, TC, profit, marginPct, AVC, ATC, MC,
    breakEvenQ, marginOfSafetyPct, ped, returnsToScaleSum, returnsToScaleLabel,
    adjIntercept, effectiveSlope, costMult
  };
}

function evaluateSpreadsheetFormula(rawVal, rows, rowIndex) {
  if (typeof rawVal === 'number') return rawVal;
  const str = String(rawVal || '').trim();
  if (!str.startsWith('=')) {
    const parsed = parseFloat(str.replace(/,/g, ''));
    return isNaN(parsed) ? 0 : parsed;
  }

  try {
    let expr = str.slice(1).toUpperCase();

    // Support SUM(D2:D6) style ranges
    expr = expr.replace(/SUM\(([DEF])(\d+):([DEF])(\d+)\)/g, (_, col1, r1, _col2, r2) => {
      const colKey = col1 === 'D' ? 'base' : col1 === 'E' ? 'allowance' : 'bonus';
      const start = Math.max(0, parseInt(r1, 10) - 2);
      const end = Math.min(rows.length - 1, parseInt(r2, 10) - 2);
      let sum = 0;
      for (let i = start; i <= end; i++) {
        if (i !== rowIndex) {
          sum += evaluateSpreadsheetFormula(rows[i][colKey], rows, i);
        }
      }
      return String(sum);
    });

    // Support single cell refs like D2, E3, F4
    expr = expr.replace(/([DEF])(\d+)/g, (_, col, rStr) => {
      const colKey = col === 'D' ? 'base' : col === 'E' ? 'allowance' : 'bonus';
      const targetIdx = parseInt(rStr, 10) - 2;
      if (targetIdx >= 0 && targetIdx < rows.length) {
        if (targetIdx === rowIndex && colKey === 'bonus') {
          return String(parseFloat(rows[targetIdx][colKey]) || 0);
        }
        if (targetIdx !== rowIndex || colKey !== 'bonus') {
          return String(parseFloat(rows[targetIdx][colKey]) || 0);
        }
      }
      return '0';
    });

    // Sanitize expression to math tokens only
    if (/^[0-9+\-*/().\s]+$/.test(expr)) {
      // eslint-disable-next-line no-new-func
      const res = Function(`"use strict"; return (${expr});`)();
      return typeof res === 'number' && isFinite(res) ? res : 0;
    }
  } catch {
    return 0;
  }
  return 0;
}

function computeCompanyPayrollSummary(payrollRows, currency, ghanaStatutory) {
  const rate = currency === 'USD $' ? (1 / 15.2) : 1; // 1 USD ≈ 15.2 GHS
  let totalGross = 0;
  let totalDeductions = 0;
  let totalEmployerCost = 0;
  let totalNet = 0;
  const deptMap = {};

  const computedRows = payrollRows.map((row, idx) => {
    const base = evaluateSpreadsheetFormula(row.base, payrollRows, idx) * rate;
    const allowance = evaluateSpreadsheetFormula(row.allowance, payrollRows, idx) * rate;
    const bonus = evaluateSpreadsheetFormula(row.bonus, payrollRows, idx) * rate;
    const gross = base + allowance + bonus;

    // Ghana SSNIT (5.5% employee, 13% employer) + estimated PAYE progressive tax
    const ssnitEmp = ghanaStatutory ? base * 0.055 : 0;
    const payeEst = ghanaStatutory ? Math.max(0, (gross - ssnitEmp - (490 * rate)) * 0.125) : gross * 0.05;
    const deductions = ssnitEmp + payeEst;
    const employerSsnit = ghanaStatutory ? base * 0.13 : 0;
    const netPay = Math.max(0, gross - deductions);

    totalGross += gross;
    totalDeductions += deductions;
    totalEmployerCost += gross + employerSsnit;
    totalNet += netPay;

    const deptName = row.dept || 'General';
    deptMap[deptName] = (deptMap[deptName] || 0) + netPay;

    return {
      ...row,
      calcBase: base,
      calcAllowance: allowance,
      calcBonus: bonus,
      gross,
      deductions,
      employerSsnit,
      netPay
    };
  });

  return {
    computedRows,
    totalGross,
    totalDeductions,
    totalEmployerCost,
    totalNet,
    deptSubtotals: Object.entries(deptMap)
  };
}

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================
export function WelbergApp() {
  // Persistent States
  const [companies, setCompanies] = useState(() => {
    const saved = safeStorage.getItem('welberg_companies_v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      } catch {}
    }
    return INITIAL_COMPANIES;
  });

  const [activeCompanyId, setActiveCompanyId] = useState(() => {
    return safeStorage.getItem('welberg_active_co_v2') || INITIAL_COMPANIES[0].id;
  });

  const [clientAccounts, setClientAccounts] = useState(() => {
    const saved = safeStorage.getItem('welberg_client_accounts_v2');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) return parsed;
      } catch {}
    }
    return INITIAL_CLIENT_ACCOUNTS;
  });

  // Portal Mode & Auth States
  const [portalMode, setPortalMode] = useState('admin'); // 'admin' | 'client'
  const [loggedInClientId, setLoggedInClientId] = useState(null);
  const [authTab, setAuthTab] = useState('signin'); // 'signin' | 'register'
  const [authForm, setAuthForm] = useState({
    fullName: '',
    email: '',
    password: '',
    companyId: INITIAL_COMPANIES[0].id
  });
  const [showPassword, setShowPassword] = useState(false);
  const [authFeedback, setAuthFeedback] = useState(null);

  // Navigation & UI States
  const [activeTab, setActiveTab] = useState('economics');
  const [toastMessage, setToastMessage] = useState(null);
  const [newCoModalOpen, setNewCoModalOpen] = useState(false);
  const [newCoForm, setNewCoForm] = useState({ name: '', sector: '', location: 'Accra, Ghana' });

  // Economics Chart Toggle & Hover State
  const [chartMode, setChartMode] = useState('total'); // 'total' | 'unit'
  const [hoveredCurvePoint, setHoveredCurvePoint] = useState(null);

  // Payroll States
  const [payrollCurrency, setPayrollCurrency] = useState('GHS ₵');
  const [ghanaStatutory, setGhanaStatutory] = useState(true);
  const [selectedCell, setSelectedCell] = useState({ rowIdx: 0, colKey: 'base', label: 'D2' });

  // Word & Presentation Studio States
  const [studioSubTab, setStudioSubTab] = useState('memo'); // 'memo' | 'deck'
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [pitchFullScreen, setPitchFullScreen] = useState(false);

  // Global Stocks States
  const [stocks, setStocks] = useState(INITIAL_STOCKS);
  const [stockSearch, setStockSearch] = useState('');
  const [stockSector, setStockSector] = useState('All');
  const [livePulse, setLivePulse] = useState(true);

  // Live Chat Drawer & Input States
  const [chatDrawerOpen, setChatDrawerOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [unreadChatCount, setUnreadChatCount] = useState(1);

  // Save to safeStorage on changes
  useEffect(() => {
    safeStorage.setItem('welberg_companies_v2', JSON.stringify(companies));
  }, [companies]);

  useEffect(() => {
    safeStorage.setItem('welberg_active_co_v2', activeCompanyId);
  }, [activeCompanyId]);

  useEffect(() => {
    safeStorage.setItem('welberg_client_accounts_v2', JSON.stringify(clientAccounts));
  }, [clientAccounts]);

  // Toast helper
  const notify = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  // Simulated Live Stock Pulse
  useEffect(() => {
    if (!livePulse) return;
    const interval = setInterval(() => {
      setStocks(prev => prev.map(st => {
        const delta = (Math.random() - 0.48) * 0.45;
        const newPrice = Math.max(5, Number((st.price + delta).toFixed(2)));
        const newPct = Number((st.changePct + (delta / st.price) * 100).toFixed(2));
        return { ...st, price: newPrice, changePct: newPct };
      }));
    }, 2800);
    return () => clearInterval(interval);
  }, [livePulse]);

  // Keyboard navigation for Full-Screen Pitch Deck
  const activeCompany = useMemo(() => {
    return companies.find(c => c.id === activeCompanyId) || companies[0];
  }, [companies, activeCompanyId]);

  useEffect(() => {
    if (!pitchFullScreen) return;
    const onKeyDown = (e) => {
      if (e.key === 'ArrowRight') {
        setActiveSlideIdx(i => Math.min((activeCompany?.slides?.length || 1) - 1, i + 1));
      } else if (e.key === 'ArrowLeft') {
        setActiveSlideIdx(i => Math.max(0, i - 1));
      } else if (e.key === 'Escape') {
        setPitchFullScreen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [pitchFullScreen, activeCompany]);

  // Derived Economics & Payroll for Active Company
  const econMetrics = useMemo(() => computeEconomicsMetrics(activeCompany.economics), [activeCompany]);
  const payrollSummary = useMemo(
    () => computeCompanyPayrollSummary(activeCompany.payroll, payrollCurrency, ghanaStatutory),
    [activeCompany, payrollCurrency, ghanaStatutory]
  );

  // Pending Approvals Count
  const pendingAccountsCount = useMemo(
    () => clientAccounts.filter(a => a.status === 'pending').length,
    [clientAccounts]
  );

  // Logged-in Client Account object
  const currentClientUser = useMemo(
    () => clientAccounts.find(a => a.id === loggedInClientId) || null,
    [clientAccounts, loggedInClientId]
  );

  // Helper to update active company cleanly
  const updateActiveCompany = (updater) => {
    setCompanies(prev => prev.map(co => (co.id === activeCompany.id ? updater(co) : co)));
  };

  // ==========================================================================
  // HANDLERS: WORKSPACE MANAGEMENT & JSON BACKUP
  // ==========================================================================
  const handleCreateCompany = (e) => {
    e.preventDefault();
    if (!newCoForm.name.trim()) return;
    const newId = `co-${Date.now()}`;
    const newCompany = {
      id: newId,
      name: newCoForm.name.trim(),
      sector: newCoForm.sector.trim() || 'Diversified Enterprise',
      location: newCoForm.location.trim() || 'Accra, Ghana',
      economics: {
        labor: 40,
        capital: 28,
        wageRate: 380,
        rentalRate: 620,
        fixedCost: 16000,
        demandIntercept: 1350,
        demandSlope: 0.8,
        alpha: 0.52,
        beta: 0.48,
        marketStructure: 'Monopolistic Competition',
        scenario: 'Base Case'
      },
      payroll: [
        { id: `emp-${Date.now()}-1`, name: 'Managing Director', role: 'Executive Lead', dept: 'Management', base: '9000', allowance: '1500', bonus: '500' },
        { id: `emp-${Date.now()}-2`, name: 'Operations Manager', role: 'Operations', dept: 'Operations', base: '6500', allowance: '900', bonus: '350' }
      ],
      memo: {
        to: `Executive Board, ${newCoForm.name.trim()}`,
        from: 'Welberg & Co. — Business Developers',
        date: '2026-12-11',
        subject: 'Initial Strategic Diagnostic & Production Optimization Memo',
        summary: `Welberg & Co. has initialized a dedicated advisory workspace for ${newCoForm.name.trim()}. Initial baseline projections indicate healthy margin scalability upon optimizing variable cost ratios.`,
        recommendations: '1. Calibrate output to MR = MC equilibrium.\n2. Establish monthly payroll-to-revenue guardrails.',
        actionItems: '• Complete factor input audit with Welberg advisory team.'
      },
      slides: [
        {
          id: `sl-${Date.now()}`,
          title: `${newCoForm.name.trim()} — Strategic Transformation`,
          subtitle: 'Welberg & Co. — Business Developers (Accra)',
          bullets: [
            'Dedicated econometric modeling & cost structure intelligence',
            'Automated payroll governance & capital allocation roadmap'
          ],
          metric: 'Phase 1 Launch'
        }
      ],
      advisory: {
        stations: 4,
        cycleTimeMin: 15,
        defectRatePct: 2.2,
        targetDailyUnits: 110,
        capexInitial: 120000,
        capexAnnualInflow: 52000,
        capexYears: 5,
        capexDiscountRate: 13
      },
      chat: [
        {
          id: `c-${Date.now()}`,
          sender: 'consultant',
          senderName: 'Joshua Appiah (Welberg & Co.)',
          text: `Welcome! Dedicated workspace created for ${newCoForm.name.trim()}.`,
          timestamp: 'Just now'
        }
      ]
    };

    setCompanies(prev => [...prev, newCompany]);
    setActiveCompanyId(newId);
    setActiveSlideIdx(0);
    setNewCoForm({ name: '', sector: '', location: 'Accra, Ghana' });
    setNewCoModalOpen(false);
    notify(`Created dedicated workspace for ${newCompany.name}`);
  };

  const handleDeleteCompany = (id) => {
    if (companies.length <= 1) {
      notify('At least one active client workspace must remain.');
      return;
    }
    const filtered = companies.filter(c => c.id !== id);
    setCompanies(filtered);
    if (activeCompanyId === id) {
      setActiveCompanyId(filtered[0].id);
    }
    notify('Client workspace removed.');
  };

  const handleExportJSON = () => {
    const payload = { companies, clientAccounts, exportedAt: new Date().toISOString() };
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `Welberg_Advisory_Backup_${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Full JSON backup downloaded.');
  };

  const handleImportJSON = (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = (ev) => {
      try {
        const parsed = JSON.parse(ev.target.result);
        if (Array.isArray(parsed.companies) && parsed.companies.length > 0) {
          setCompanies(parsed.companies);
          setActiveCompanyId(parsed.companies[0].id);
        }
        if (Array.isArray(parsed.clientAccounts)) {
          setClientAccounts(parsed.clientAccounts);
        }
        notify('Workspace backup restored successfully.');
      } catch {
        notify('Invalid JSON backup file.');
      }
    };
    reader.readAsText(file);
    e.target.value = '';
  };

  const handleResetDemoData = () => {
    setCompanies(INITIAL_COMPANIES);
    setClientAccounts(INITIAL_CLIENT_ACCOUNTS);
    setActiveCompanyId(INITIAL_COMPANIES[0].id);
    safeStorage.removeItem('welberg_companies_v2');
    safeStorage.removeItem('welberg_client_accounts_v2');
    notify('All workspaces reset to default demo state.');
  };

  // ==========================================================================
  // HANDLERS: AUTO-SOLVE MR = MC OPTIMUM
  // ==========================================================================
  const handleAutoSolveOptimum = () => {
    let bestL = activeCompany.economics.labor;
    let bestK = activeCompany.economics.capital;
    let maxProfit = -Infinity;

    for (let l = 10; l <= 120; l += 4) {
      for (let k = 10; k <= 100; k += 4) {
        const testMetrics = computeEconomicsMetrics({
          ...activeCompany.economics,
          labor: l,
          capital: k
        });
        if (testMetrics.profit > maxProfit) {
          maxProfit = testMetrics.profit;
          bestL = l;
          bestK = k;
        }
      }
    }

    updateActiveCompany(co => ({
      ...co,
      economics: { ...co.economics, labor: bestL, capital: bestK }
    }));
    notify(`Optimum solved: L = ${bestL}, K = ${bestK} (Max Profit: $${Math.round(maxProfit).toLocaleString()})`);
  };

  // ==========================================================================
  // HANDLERS: PAYROLL EXPORTS (CSV & PDF REPORT)
  // ==========================================================================
  const handleDownloadPayrollCSV = () => {
    const headers = ['Employee Name', 'Role', 'Department', 'Base Salary', 'Allowances', 'Bonus', 'Gross Pay', 'Statutory Deductions', 'Net Pay'];
    const lines = payrollSummary.computedRows.map(r => [
      `"${r.name}"`, `"${r.role}"`, `"${r.dept}"`,
      r.calcBase.toFixed(2), r.calcAllowance.toFixed(2), r.calcBonus.toFixed(2),
      r.gross.toFixed(2), r.deductions.toFixed(2), r.netPay.toFixed(2)
    ].join(','));
    const csv = [headers.join(','), ...lines].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeCompany.name.replace(/\s+/g, '_')}_Payroll_Ledger.csv`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Payroll CSV exported.');
  };

  const handleDownloadPayrollPDF = () => {
    const sym = payrollCurrency === 'USD $' ? '$' : 'GHS ';
    const reportHtml = `<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8" />
<title>Payroll Report — ${activeCompany.name}</title>
<style>
  body { font-family: Arial, sans-serif; color: #0f172a; padding: 36px; }
  .header { display: flex; justify-content: space-between; border-bottom: 3px solid #0284c7; padding-bottom: 16px; margin-bottom: 24px; }
  .brand { font-size: 22px; font-weight: 800; color: #060d1f; }
  .sub { font-size: 12px; color: #0284c7; font-weight: 600; }
  .meta { text-align: right; font-size: 11px; color: #475569; }
  table { width: 100%; border-collapse: collapse; margin-top: 16px; font-size: 12px; }
  th { background: #060d1f; color: #fff; text-align: left; padding: 10px; }
  td { border-bottom: 1px solid #cbd5e1; padding: 9px 10px; }
  tr:nth-child(even) { background: #f8fafc; }
  .totals { margin-top: 24px; background: #f1f5f9; padding: 16px; border-radius: 8px; display: flex; justify-content: space-between; font-weight: bold; }
</style>
</head>
<body>
  <div class="header">
    <div>
      <div class="brand">WELBERG &amp; CO. — BUSINESS DEVELOPERS</div>
      <div class="sub">Official Executive Payroll &amp; Compensation Schedule</div>
    </div>
    <div class="meta">
      <div><strong>Client:</strong> ${activeCompany.name}</div>
      <div><strong>Date:</strong> ${new Date().toLocaleDateString()}</div>
      <div>Tabora Lapaz, Accra | 0508441232</div>
    </div>
  </div>
  <table>
    <thead>
      <tr>
        <th>Employee</th><th>Role</th><th>Dept</th>
        <th>Base</th><th>Allowances</th><th>Bonus</th>
        <th>Gross</th><th>Deductions</th><th>Net Pay</th>
      </tr>
    </thead>
    <tbody>
      ${payrollSummary.computedRows.map(r => `
        <tr>
          <td><strong>${r.name}</strong></td>
          <td>${r.role}</td>
          <td>${r.dept}</td>
          <td>${sym}${r.calcBase.toFixed(2)}</td>
          <td>${sym}${r.calcAllowance.toFixed(2)}</td>
          <td>${sym}${r.calcBonus.toFixed(2)}</td>
          <td>${sym}${r.gross.toFixed(2)}</td>
          <td>${sym}${r.deductions.toFixed(2)}</td>
          <td><strong>${sym}${r.netPay.toFixed(2)}</strong></td>
        </tr>
      `).join('')}
    </tbody>
  </table>
  <div class="totals">
    <div>Total Gross: ${sym}${payrollSummary.totalGross.toFixed(2)}</div>
    <div>Total Deductions: ${sym}${payrollSummary.totalDeductions.toFixed(2)}</div>
    <div>Total Net Disbursement: ${sym}${payrollSummary.totalNet.toFixed(2)}</div>
  </div>
  <script>window.onload = function() { window.print(); };</script>
</body>
</html>`;
    const blob = new Blob([reportHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank');
    if (!win) {
      const a = document.createElement('a');
      a.href = url;
      a.download = `${activeCompany.name.replace(/\s+/g, '_')}_Payroll_Report.html`;
      a.click();
    }
    notify('Generated Official Payroll PDF / Print Report.');
  };

  // ==========================================================================
  // HANDLERS: WORD MEMO (.DOC & PRINT PDF)
  // ==========================================================================
  const handleExportWordDoc = () => {
    const m = activeCompany.memo;
    const docContent = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
<head><meta charset='utf-8'><title>${m.subject}</title></head>
<body style="font-family:Calibri,Arial,sans-serif; color:#0f172a; line-height:1.6;">
  <h1 style="color:#060d1f; margin-bottom:2px;">WELBERG &amp; CO. — BUSINESS DEVELOPERS</h1>
  <p style="color:#0284c7; font-size:12px; margin-top:0;">Tabora Lapaz, Accra | Tel: 0508441232 | joshpiah65@gmail.com | www.welberg&amp;co.com</p>
  <hr/>
  <h2>EXECUTIVE STRATEGY MEMORANDUM</h2>
  <p><strong>TO:</strong> ${m.to}<br/>
  <strong>FROM:</strong> ${m.from}<br/>
  <strong>DATE:</strong> ${m.date}<br/>
  <strong>SUBJECT:</strong> ${m.subject}</p>
  <hr/>
  <h3>1. Executive Summary</h3>
  <p>${m.summary.replace(/\n/g, '<br/>')}</p>
  <h3>2. Strategic Recommendations</h3>
  <p>${m.recommendations.replace(/\n/g, '<br/>')}</p>
  <h3>3. Immediate Action Items</h3>
  <p>${m.actionItems.replace(/\n/g, '<br/>')}</p>
</body></html>`;
    const blob = new Blob(['\ufeff', docContent], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${activeCompany.name.replace(/\s+/g, '_')}_Executive_Memo.doc`;
    a.click();
    URL.revokeObjectURL(url);
    notify('Downloaded Word (.doc) Memo.');
  };

  const handlePrintMemoPDF = () => {
    const m = activeCompany.memo;
    const printHtml = `<!DOCTYPE html>
<html><head><meta charset="utf-8"><title>${m.subject}</title>
<style>
  body { font-family: Georgia, serif; color: #0f172a; padding: 48px; max-width: 800px; margin: auto; line-height: 1.65; }
  .top { border-bottom: 3px solid #060d1f; padding-bottom: 14px; margin-bottom: 24px; }
  .logo { font-family: Arial, sans-serif; font-size: 22px; font-weight: 900; color: #060d1f; }
  .contact { font-family: Arial, sans-serif; font-size: 11px; color: #0284c7; }
  .meta { background: #f8fafc; padding: 14px 18px; border-left: 4px solid #0284c7; font-family: Arial, sans-serif; font-size: 13px; margin-bottom: 24px; }
  h3 { font-family: Arial, sans-serif; color: #060d1f; border-bottom: 1px solid #cbd5e1; padding-bottom: 4px; margin-top: 24px; }
</style></head><body>
  <div class="top">
    <div class="logo">WELBERG &amp; CO. — BUSINESS DEVELOPERS</div>
    <div class="contact">Tabora Lapaz, Accra • 0508441232 • joshpiah65@gmail.com • www.welberg&amp;co.com</div>
  </div>
  <div class="meta">
    <div><strong>TO:</strong> ${m.to}</div>
    <div><strong>FROM:</strong> ${m.from}</div>
    <div><strong>DATE:</strong> ${m.date}</div>
    <div><strong>SUBJECT:</strong> ${m.subject}</div>
  </div>
  <h3>Executive Summary</h3>
  <p>${m.summary.replace(/\n/g, '<br/>')}</p>
  <h3>Strategic Recommendations</h3>
  <p>${m.recommendations.replace(/\n/g, '<br/>')}</p>
  <h3>Action Plan</h3>
  <p>${m.actionItems.replace(/\n/g, '<br/>')}</p>
  <script>window.onload = function() { window.print(); };</script>
</body></html>`;
    const blob = new Blob([printHtml], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const win = window.open(url, '_blank');
    if (!win) {
      const a = document.createElement('a');
      a.href = url;
      a.download = `${activeCompany.name.replace(/\s+/g, '_')}_Memo_Print.html`;
      a.click();
    }
    notify('Opened Print / Save PDF view for Memo.');
  };

  // ==========================================================================
  // HANDLERS: CLIENT PORTAL AUTHENTICATION & APPROVALS
  // ==========================================================================
  const handleClientSignIn = (e) => {
    e.preventDefault();
    const email = authForm.email.trim().toLowerCase();
    const password = authForm.password;
    const found = clientAccounts.find(acc => acc.email.toLowerCase() === email);

    if (!found) {
      setAuthFeedback({ type: 'error', text: 'No client account found with that email. Please create an account first.' });
      return;
    }
    if (found.password !== password) {
      setAuthFeedback({ type: 'error', text: 'Incorrect password. Please verify your 8+ character password.' });
      return;
    }
    if (found.status === 'pending') {
      setAuthFeedback({
        type: 'pending',
        text: `Your account (${found.email}) is currently PENDING APPROVAL by Welberg & Co. consultants. Please check back once approved.`
      });
      return;
    }
    if (found.status === 'rejected') {
      setAuthFeedback({
        type: 'error',
        text: 'Access for this account was declined or revoked by the consultant administrator.'
      });
      return;
    }

    setLoggedInClientId(found.id);
    setActiveCompanyId(found.companyId);
    setActiveTab('economics');
    setAuthFeedback(null);
    notify(`Signed in as ${found.fullName}`);
  };

  const handleClientRegister = (e) => {
    e.preventDefault();
    if (!authForm.fullName.trim() || !authForm.email.trim()) {
      setAuthFeedback({ type: 'error', text: 'Please enter your full name and email address.' });
      return;
    }
    if (authForm.password.length < 8) {
      setAuthFeedback({ type: 'error', text: 'Password must be at least 8 characters long.' });
      return;
    }
    const exists = clientAccounts.some(a => a.email.toLowerCase() === authForm.email.trim().toLowerCase());
    if (exists) {
      setAuthFeedback({ type: 'error', text: 'An account with this email already exists. Please sign in.' });
      return;
    }

    const newAcc = {
      id: `acc-${Date.now()}`,
      fullName: authForm.fullName.trim(),
      email: authForm.email.trim().toLowerCase(),
      password: authForm.password,
      companyId: authForm.companyId || companies[0].id,
      status: 'pending',
      createdAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setClientAccounts(prev => [newAcc, ...prev]);
    setAuthFeedback({
      type: 'pending',
      text: `Account created for ${newAcc.fullName}! Your request has been sent to the Welberg & Co. Consultant Admin queue for approval.`
    });
    setAuthForm(prev => ({ ...prev, password: '' }));
    notify('Registration submitted for Consultant Approval.');
  };

  const handleUpdateAccountStatus = (accId, newStatus) => {
    setClientAccounts(prev => prev.map(acc => (acc.id === accId ? { ...acc, status: newStatus } : acc)));
    if (loggedInClientId === accId && newStatus !== 'approved') {
      setLoggedInClientId(null);
    }
    notify(`Client account marked as ${newStatus.toUpperCase()}.`);
  };

  const handleAssignAccountCompany = (accId, newCoId) => {
    setClientAccounts(prev => prev.map(acc => (acc.id === accId ? { ...acc, companyId: newCoId } : acc)));
    notify('Updated assigned company workspace for client.');
  };

  // ==========================================================================
  // HANDLERS: LIVE CLIENT-CONSULTANT CHAT
  // ==========================================================================
  const handleSendChatMessage = (e) => {
    e.preventDefault();
    if (!chatInput.trim()) return;
    const isClient = portalMode === 'client';
    const msg = {
      id: `chat-${Date.now()}`,
      sender: isClient ? 'client' : 'consultant',
      senderName: isClient ? (currentClientUser?.fullName || 'Client Executive') : 'Joshua Appiah (Welberg & Co.)',
      text: chatInput.trim(),
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    updateActiveCompany(co => ({ ...co, chat: [...co.chat, msg] }));
    setChatInput('');
  };

  const handleShareKpiSnapshotInChat = () => {
    const isClient = portalMode === 'client';
    const snapshotText = `📊 LIVE KPI SNAPSHOT (${activeCompany.name} — ${activeCompany.economics.marketStructure}): Output Q = ${Math.round(econMetrics.Q).toLocaleString()} units | Price = $${econMetrics.P.toFixed(2)} | Net Economic Profit = $${Math.round(econMetrics.profit).toLocaleString()} (${econMetrics.marginPct.toFixed(1)}%) | Break-Even Q = ${econMetrics.breakEvenQ} units.`;
    const msg = {
      id: `chat-${Date.now()}`,
      sender: isClient ? 'client' : 'consultant',
      senderName: isClient ? (currentClientUser?.fullName || 'Client Executive') : 'Joshua Appiah (Welberg & Co.)',
      text: snapshotText,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    updateActiveCompany(co => ({ ...co, chat: [...co.chat, msg] }));
    notify('Shared live KPI snapshot into advisory chat.');
  };

  const handleSimulateClientReply = () => {
    const replies = [
      `Thanks for the update! Can we review the Break-Even output (${econMetrics.breakEvenQ} units) and Q2 payroll projections?`,
      `We just reviewed the CapEx ROI and Memo on our end. Ready to proceed with the recommended production schedule.`,
      `Could we stress-test a +10% raw material cost scenario before signing off on the vendor contracts?`
    ];
    const randomReply = replies[Math.floor(Math.random() * replies.length)];
    const msg = {
      id: `chat-${Date.now()}`,
      sender: 'client',
      senderName: `${activeCompany.name} Executive`,
      text: randomReply,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
    updateActiveCompany(co => ({ ...co, chat: [...co.chat, msg] }));
    if (activeTab !== 'chat' && !chatDrawerOpen) {
      setUnreadChatCount(c => c + 1);
    }
    notify('Simulated incoming client reply.');
  };

  // ==========================================================================
  // SVG ECONOMICS CURVE DATA GENERATOR
  // ==========================================================================
  const curveSeries = useMemo(() => {
    const points = [];
    const maxQ = Math.max(250, Math.round(econMetrics.Q * 1.65));
    const steps = 16;
    for (let i = 1; i <= steps; i++) {
      const qVal = Math.round((maxQ / steps) * i);
      const pVal = Math.max(20, econMetrics.adjIntercept - econMetrics.effectiveSlope * qVal);
      const mrVal = activeCompany.economics.marketStructure === 'Perfect Competition'
        ? pVal
        : Math.max(5, econMetrics.adjIntercept - 2 * econMetrics.effectiveSlope * qVal);
      const trVal = pVal * qVal;
      const tcVal = activeCompany.economics.fixedCost + econMetrics.AVC * qVal;
      const atcVal = tcVal / qVal;
      const mcVal = econMetrics.MC;
      points.push({ q: qVal, p: pVal, mr: mrVal, tr: trVal, tc: tcVal, atc: atcVal, mc: mcVal });
    }
    return points;
  }, [econMetrics, activeCompany]);

  // ==========================================================================
  // NAVIGATION ITEMS (Filtered by Role)
  // ==========================================================================
  const navItems = [
    { id: 'economics', label: 'Economics & Market Lab', icon: TrendingUp, adminOnly: false },
    { id: 'payroll', label: 'Excel Payroll & PDF', icon: FileSpreadsheet, adminOnly: false },
    { id: 'studio', label: 'Word & Pitch Studio', icon: Presentation, adminOnly: false },
    { id: 'advisory', label: 'Production & CapEx AI', icon: Factory, adminOnly: false },
    { id: 'stocks', label: 'Global Performing Stocks', icon: Globe, adminOnly: false },
    { id: 'chat', label: 'Live Client Chat', icon: MessageSquare, adminOnly: false, badge: unreadChatCount },
    { id: 'portfolio', label: 'Portfolio Matrix', icon: Layers, adminOnly: true },
    { id: 'approvals', label: 'Client Approvals', icon: UserCheck, adminOnly: true, badge: pendingAccountsCount },
  ].filter(item => !(portalMode === 'client' && item.adminOnly));

  // ==========================================================================
  // CLIENT PORTAL ACCESS GATE (Shown when in Client Mode & Not Authenticated)
  // ==========================================================================
  if (portalMode === 'client' && !currentClientUser) {
    const passLen = authForm.password.length;
    const passValid = passLen >= 8;

    return (
      <div className="min-h-screen bg-[#060d1f] text-slate-100 flex flex-col justify-between relative overflow-x-hidden">
        <div className="pointer-events-none fixed inset-0 overflow-hidden">
          <div className="absolute -top-32 -left-32 w-96 h-96 rounded-full bg-sky-500/10 blur-3xl" />
          <div className="absolute bottom-0 right-0 w-[30rem] h-[30rem] rounded-full bg-blue-600/10 blur-3xl" />
        </div>

        <header className="relative z-10 border-b border-sky-500/20 bg-[#09152e]/90 backdrop-blur-md px-4 sm:px-8 py-4 flex flex-wrap items-center justify-between gap-4">
          <WelbergBrandLockup />

          <button
            type="button"
            onClick={() => {
              setPortalMode('admin');
              setAuthFeedback(null);
            }}
            className="px-4 py-2 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-400/30 text-xs font-semibold flex items-center gap-2 transition cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />
            Switch to Consultant Admin Mode
          </button>
        </header>

        <main className="relative z-10 flex-1 flex items-center justify-center p-4 sm:p-8">
          <div className="w-full max-w-md rounded-2xl bg-[#0b1936]/95 border border-sky-500/30 shadow-2xl p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="p-2.5 rounded-xl bg-sky-500/15 border border-sky-400/30 text-sky-400">
                <Lock className="w-6 h-6" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-white">Client Strategy Portal</h1>
                <p className="text-xs text-slate-400">Approved client credentials required to access company analytics</p>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-2 p-1 rounded-xl bg-[#060d1f] border border-slate-800 mb-6">
              <button
                type="button"
                onClick={() => { setAuthTab('signin'); setAuthFeedback(null); }}
                className={`py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
                  authTab === 'signin'
                    ? 'bg-sky-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Client Sign In
              </button>
              <button
                type="button"
                onClick={() => { setAuthTab('register'); setAuthFeedback(null); }}
                className={`py-2 text-xs font-bold rounded-lg transition cursor-pointer ${
                  authTab === 'register'
                    ? 'bg-sky-500 text-slate-950 shadow'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Create Account
              </button>
            </div>

            {authFeedback && (
              <div
                className={`mb-5 p-3.5 rounded-xl border text-xs leading-relaxed flex items-start gap-2.5 ${
                  authFeedback.type === 'pending'
                    ? 'bg-amber-500/15 border-amber-400/40 text-amber-200'
                    : authFeedback.type === 'error'
                      ? 'bg-rose-500/15 border-rose-400/40 text-rose-200'
                      : 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                }`}
              >
                {authFeedback.type === 'pending' ? (
                  <Clock className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                ) : (
                  <AlertTriangle className="w-4 h-4 text-rose-400 shrink-0 mt-0.5" />
                )}
                <span>{authFeedback.text}</span>
              </div>
            )}

            {authTab === 'signin' ? (
              <form onSubmit={handleClientSignIn} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Business Email Address</label>
                  <input
                    type="email"
                    required
                    value={authForm.email}
                    onChange={e => setAuthForm({ ...authForm, email: e.target.value })}
                    placeholder="e.g. nana.darko@apexagro.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#060d1f] border border-slate-700 focus:border-sky-400 focus:outline-none text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Password (Min. 8 Characters)</label>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={authForm.password}
                      onChange={e => setAuthForm({ ...authForm, password: e.target.value })}
                      placeholder="Enter your password"
                      className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-[#060d1f] border border-slate-700 focus:border-sky-400 focus:outline-none text-sm text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(s => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-300 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-sky-500/20 transition cursor-pointer"
                >
                  Unlock Client Dashboard
                </button>

                <div className="pt-3 border-t border-slate-800 text-[11px] text-slate-400 space-y-1">
                  <div className="font-semibold text-slate-300">Quick Demo Credentials:</div>
                  <div>• Approved Client: <span className="text-sky-300 font-mono">nana.darko@apexagro.com</span> / <span className="text-sky-300 font-mono">password123</span></div>
                  <div>• Pending Approval: <span className="text-amber-300 font-mono">kwame.mensah@nexitconstruction.com</span> / <span className="text-amber-300 font-mono">password123</span></div>
                </div>
              </form>
            ) : (
              <form onSubmit={handleClientRegister} className="space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Full Name</label>
                  <input
                    type="text"
                    required
                    value={authForm.fullName}
                    onChange={e => setAuthForm({ ...authForm, fullName: e.target.value })}
                    placeholder="e.g. Kwesi Appiah"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#060d1f] border border-slate-700 focus:border-sky-400 focus:outline-none text-sm text-white"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Company Workspace</label>
                  <select
                    value={authForm.companyId}
                    onChange={e => setAuthForm({ ...authForm, companyId: e.target.value })}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#060d1f] border border-slate-700 focus:border-sky-400 focus:outline-none text-sm text-white"
                  >
                    {companies.map(co => (
                      <option key={co.id} value={co.id}>{co.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-300 mb-1.5">Work Email Address</label>
                  <input
                    type="email"
                    required
                    value={authForm.email}
                    onChange={e => setAuthForm({ ...authForm, email: e.target.value })}
                    placeholder="name@company.com"
                    className="w-full px-3.5 py-2.5 rounded-xl bg-[#060d1f] border border-slate-700 focus:border-sky-400 focus:outline-none text-sm text-white"
                  />
                </div>

                <div>
                  <div className="flex items-center justify-between mb-1.5">
                    <label className="text-xs font-semibold text-slate-300">Create Password (8+ chars)</label>
                    <span className={`text-[11px] font-mono font-bold ${passValid ? 'text-emerald-400' : 'text-amber-400'}`}>
                      {passLen}/8 chars {passValid ? '✓' : ''}
                    </span>
                  </div>
                  <div className="relative">
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      minLength={8}
                      value={authForm.password}
                      onChange={e => setAuthForm({ ...authForm, password: e.target.value })}
                      placeholder="Minimum 8 characters"
                      className="w-full px-3.5 py-2.5 pr-10 rounded-xl bg-[#060d1f] border border-slate-700 focus:border-sky-400 focus:outline-none text-sm text-white"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(s => !s)}
                      className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-sky-300 cursor-pointer"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-sm shadow-lg shadow-sky-500/20 transition cursor-pointer"
                >
                  Submit Account for Consultant Approval
                </button>
              </form>
            )}
          </div>
        </main>

        <footer className="relative z-10 border-t border-slate-800/80 bg-[#09152e]/80 px-6 py-4 text-center text-xs text-slate-400">
          Welberg &amp; co. — Business Developers • Analysis. Solutions. Growth • Tabora Lapaz, Accra • 0508441232 • www.welberg&amp;co.com
        </footer>
      </div>
    );
  }

  // ==========================================================================
  // MAIN AUTHENTICATED ENTERPRISE APPLICATION SHELL
  // ==========================================================================
  return (
    <div className="min-h-screen bg-[#060d1f] text-slate-100 flex flex-col relative overflow-x-hidden">
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[32rem] h-[32rem] rounded-full bg-sky-500/5 blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-[28rem] h-[28rem] rounded-full bg-blue-600/5 blur-3xl" />
      </div>

      {toastMessage && (
        <div className="fixed top-20 right-5 z-50 px-4 py-3 rounded-xl bg-[#0c1d3d] border border-sky-400/50 text-sky-200 text-xs font-semibold shadow-2xl flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-sky-400 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* TOP ENTERPRISE HEADER */}
      <header className="sticky top-0 z-30 border-b border-sky-500/20 bg-[#09152e]/95 backdrop-blur-md px-4 lg:px-6 py-3">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3">
          <WelbergBrandLockup compact />

          <div className="flex flex-wrap items-center gap-2">
            {portalMode === 'admin' ? (
              <>
                <div className="flex items-center gap-1.5 bg-[#060d1f] border border-sky-500/30 rounded-xl px-3 py-1.5">
                  <Building2 className="w-4 h-4 text-sky-400 shrink-0" />
                  <select
                    value={activeCompany.id}
                    onChange={e => {
                      setActiveCompanyId(e.target.value);
                      setActiveSlideIdx(0);
                    }}
                    className="bg-transparent text-xs sm:text-sm font-bold text-white focus:outline-none cursor-pointer pr-2"
                  >
                    {companies.map(co => (
                      <option key={co.id} value={co.id} className="bg-[#09152e] text-white">
                        {co.name}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="button"
                  onClick={() => setNewCoModalOpen(true)}
                  className="px-3 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">New Company</span>
                </button>
              </>
            ) : (
              <div className="flex items-center gap-2 bg-emerald-500/10 border border-emerald-400/30 rounded-xl px-3 py-1.5 text-xs">
                <UserCheck className="w-4 h-4 text-emerald-400" />
                <span className="text-slate-300">Client:</span>
                <strong className="text-white">{currentClientUser?.fullName}</strong>
                <span className="text-sky-300 font-semibold">({activeCompany.name})</span>
              </div>
            )}

            <div className="flex items-center bg-[#060d1f] p-1 rounded-xl border border-slate-800">
              <button
                type="button"
                onClick={() => {
                  setPortalMode('admin');
                  setLoggedInClientId(null);
                }}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  portalMode === 'admin'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Consultant Admin
              </button>
              <button
                type="button"
                onClick={() => setPortalMode('client')}
                className={`px-2.5 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                  portalMode === 'client'
                    ? 'bg-sky-500 text-slate-950'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                Client Portal
              </button>
            </div>

            {portalMode === 'client' && currentClientUser && (
              <button
                type="button"
                onClick={() => setLoggedInClientId(null)}
                className="px-3 py-2 rounded-xl bg-rose-500/15 hover:bg-rose-500/25 text-rose-300 border border-rose-400/30 text-xs font-semibold flex items-center gap-1 cursor-pointer"
              >
                <LogOut className="w-3.5 h-3.5" />
                Sign Out
              </button>
            )}
          </div>
        </div>
      </header>

      {/* ACTIVE CLIENT CONTEXT RIBBON */}
      <div className="border-b border-slate-800/80 bg-[#081226] px-4 lg:px-6 py-2.5">
        <div className="max-w-[1600px] mx-auto flex flex-wrap items-center justify-between gap-3 text-xs">
          <div className="flex flex-wrap items-center gap-3">
            <span className="px-2.5 py-0.5 rounded-md bg-sky-500/15 text-sky-300 font-bold border border-sky-400/25">
              ACTIVE WORKSPACE: {activeCompany.name}
            </span>
            <span className="text-slate-400 hidden sm:inline">{activeCompany.sector} • {activeCompany.location}</span>
            <span className="text-slate-400 hidden md:inline">
              Structure: <strong className="text-sky-300">{activeCompany.economics.marketStructure}</strong>
            </span>
          </div>

          {portalMode === 'admin' && (
            <div className="flex items-center gap-2">
              {pendingAccountsCount > 0 && (
                <button
                  type="button"
                  onClick={() => setActiveTab('approvals')}
                  className="px-2.5 py-1 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-400/40 font-semibold flex items-center gap-1.5 cursor-pointer"
                >
                  <Clock className="w-3.5 h-3.5" />
                  {pendingAccountsCount} Pending Approval{pendingAccountsCount > 1 ? 's' : ''}
                </button>
              )}
              <button
                type="button"
                onClick={handleExportJSON}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center gap-1 cursor-pointer"
                title="Download JSON Backup"
              >
                <Download className="w-3 h-3" /> Backup
              </button>
              <label className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 flex items-center gap-1 cursor-pointer">
                <Upload className="w-3 h-3" /> Restore
                <input type="file" accept=".json" onChange={handleImportJSON} className="hidden" />
              </label>
              <button
                type="button"
                onClick={handleResetDemoData}
                className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-400 hover:text-rose-300 flex items-center gap-1 cursor-pointer"
                title="Reset Demo Data"
              >
                <RotateCcw className="w-3 h-3" />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* MAIN SIDEBAR + WORKSPACE CONTENT */}
      <div className="flex-1 max-w-[1600px] w-full mx-auto flex flex-col lg:flex-row gap-6 p-4 lg:p-6 relative z-10">
        <aside className="lg:w-64 shrink-0">
          <nav className="flex lg:flex-col gap-1.5 overflow-x-auto pb-2 lg:pb-0 bg-[#09152e]/80 p-2 rounded-2xl border border-slate-800/90">
            {navItems.map(item => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    setActiveTab(item.id);
                    if (item.id === 'chat') setUnreadChatCount(0);
                  }}
                  className={`flex items-center justify-between gap-2.5 px-3.5 py-2.5 rounded-xl text-xs font-bold whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white shadow-lg shadow-sky-500/20'
                      : 'text-slate-300 hover:bg-slate-800/70 hover:text-white'
                  }`}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 shrink-0 ${isActive ? 'text-white' : 'text-sky-400'}`} />
                    {item.label}
                  </span>
                  {item.badge > 0 && (
                    <span className={`px-1.5 py-0.5 rounded-full text-[10px] font-extrabold ${
                      isActive ? 'bg-white text-slate-950' : 'bg-amber-400 text-slate-950'
                    }`}>
                      {item.badge}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>

          <div className="hidden lg:block mt-4 p-4 rounded-2xl bg-[#09152e]/80 border border-slate-800/90 space-y-3">
            <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400">Company Health Pulse</div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Economic Profit</span>
              <span className={`font-mono font-bold ${econMetrics.profit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                ${Math.round(econMetrics.profit).toLocaleString()}
              </span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Net Margin</span>
              <span className="font-mono font-bold text-white">{econMetrics.marginPct.toFixed(1)}%</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Break-Even Q</span>
              <span className="font-mono font-bold text-sky-300">{econMetrics.breakEvenQ} units</span>
            </div>
            <div className="flex justify-between text-xs">
              <span className="text-slate-400">Net Payroll</span>
              <span className="font-mono font-bold text-slate-200">
                {payrollCurrency === 'USD $' ? '$' : '₵'}{Math.round(payrollSummary.totalNet).toLocaleString()}
              </span>
            </div>
          </div>
        </aside>

        <main className="flex-1 min-w-0 space-y-6">
          {/* TAB 1: PRODUCTION ECONOMICS & MARKET STRUCTURE LAB */}
          {activeTab === 'economics' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-[#09152e]/90 border border-sky-500/20 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-extrabold text-white">Production Economics &amp; Market Structure Lab</h2>
                  <p className="text-xs text-slate-400">Cobb-Douglas factor modeling, cost curves, elasticity &amp; equilibrium optimization</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <select
                    value={activeCompany.economics.marketStructure}
                    onChange={e => updateActiveCompany(co => ({
                      ...co,
                      economics: { ...co.economics, marketStructure: e.target.value }
                    }))}
                    className="px-3 py-2 rounded-xl bg-[#060d1f] border border-sky-500/35 text-xs font-bold text-sky-300 focus:outline-none cursor-pointer"
                  >
                    <option value="Perfect Competition">Perfect Competition</option>
                    <option value="Monopolistic Competition">Monopolistic Competition</option>
                    <option value="Oligopoly (Kinked/Cournot)">Oligopoly (Kinked/Cournot)</option>
                    <option value="Pure Monopoly">Pure Monopoly</option>
                  </select>

                  <div className="flex bg-[#060d1f] p-1 rounded-xl border border-slate-800">
                    {['Base Case', 'Best Case (+12% Demand, -8% Cost)', 'Worst Case (-15% Demand, +15% Cost)'].map(sc => {
                      const shortLabel = sc.startsWith('Base') ? 'Base' : sc.startsWith('Best') ? 'Best Case' : 'Worst Case';
                      const active = activeCompany.economics.scenario === sc;
                      return (
                        <button
                          key={sc}
                          type="button"
                          onClick={() => updateActiveCompany(co => ({
                            ...co,
                            economics: { ...co.economics, scenario: sc }
                          }))}
                          className={`px-2.5 py-1 rounded-lg text-xs font-bold transition cursor-pointer ${
                            active ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
                          }`}
                        >
                          {shortLabel}
                        </button>
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleAutoSolveOptimum}
                    className="px-3.5 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold text-xs flex items-center gap-1.5 shadow-lg shadow-emerald-500/20 transition cursor-pointer"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    Auto-Solve Optimum (MR = MC)
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div className="p-4 rounded-2xl bg-[#09152e]/90 border border-slate-800">
                  <div className="text-[11px] font-semibold text-slate-400">Total Output (Q) &amp; Price (P)</div>
                  <div className="text-xl font-extrabold text-white mt-1 font-mono">
                    {Math.round(econMetrics.Q).toLocaleString()} <span className="text-xs text-sky-400">units</span>
                  </div>
                  <div className="text-xs text-sky-300 mt-0.5 font-mono">Unit Price: ${econMetrics.P.toFixed(2)}</div>
                </div>

                <div className="p-4 rounded-2xl bg-[#09152e]/90 border border-slate-800">
                  <div className="text-[11px] font-semibold text-slate-400">Total Revenue (TR) vs Cost (TC)</div>
                  <div className="text-xl font-extrabold text-sky-300 mt-1 font-mono">
                    ${Math.round(econMetrics.TR).toLocaleString()}
                  </div>
                  <div className="text-xs text-amber-300 mt-0.5 font-mono">Total Cost: ${Math.round(econMetrics.TC).toLocaleString()}</div>
                </div>

                <div className="p-4 rounded-2xl bg-[#09152e]/90 border border-slate-800">
                  <div className="text-[11px] font-semibold text-slate-400">Net Economic Profit</div>
                  <div className={`text-xl font-extrabold mt-1 font-mono ${econMetrics.profit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    {econMetrics.profit >= 0 ? '+' : '-'}${Math.abs(Math.round(econMetrics.profit)).toLocaleString()}
                  </div>
                  <div className="text-xs text-slate-300 mt-0.5 font-mono">Margin: {econMetrics.marginPct.toFixed(1)}%</div>
                </div>

                <div className="p-4 rounded-2xl bg-[#09152e]/90 border border-slate-800">
                  <div className="text-[11px] font-semibold text-slate-400">Break-Even &amp; Safety Margin</div>
                  <div className="text-xl font-extrabold text-white mt-1 font-mono">
                    {econMetrics.breakEvenQ.toLocaleString()} <span className="text-xs text-slate-400">u</span>
                  </div>
                  <div className={`text-xs mt-0.5 font-mono ${econMetrics.marginOfSafetyPct >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                    Safety: {econMetrics.marginOfSafetyPct.toFixed(1)}%
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-5 p-5 rounded-2xl bg-[#09152e]/90 border border-slate-800 space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="text-sm font-bold text-white flex items-center gap-2">
                      <Sliders className="w-4 h-4 text-sky-400" /> Production &amp; Cost Inputs
                    </h3>
                    <span className="text-[11px] font-mono text-sky-300">{econMetrics.returnsToScaleLabel} ({econMetrics.returnsToScaleSum})</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {[
                      { label: 'Labor Units (L)', key: 'labor', min: 5, max: 150, step: 1 },
                      { label: 'Capital Units (K)', key: 'capital', min: 5, max: 120, step: 1 },
                      { label: 'Wage Rate ($/L)', key: 'wageRate', min: 100, max: 1200, step: 10 },
                      { label: 'Capital Rental ($/K)', key: 'rentalRate', min: 150, max: 1500, step: 10 },
                      { label: 'Fixed Cost ($)', key: 'fixedCost', min: 2000, max: 80000, step: 500 },
                      { label: 'Demand Intercept (a)', key: 'demandIntercept', min: 500, max: 3000, step: 25 },
                      { label: 'Labor Elasticity (α)', key: 'alpha', min: 0.2, max: 0.85, step: 0.05 },
                      { label: 'Capital Elasticity (β)', key: 'beta', min: 0.2, max: 0.85, step: 0.05 },
                    ].map(ctrl => (
                      <div key={ctrl.key} className="bg-[#060d1f] p-3 rounded-xl border border-slate-800/90">
                        <div className="flex justify-between text-xs mb-1.5">
                          <span className="text-slate-400">{ctrl.label}</span>
                          <span className="font-mono font-bold text-sky-300">{activeCompany.economics[ctrl.key]}</span>
                        </div>
                        <input
                          type="range"
                          min={ctrl.min}
                          max={ctrl.max}
                          step={ctrl.step}
                          value={activeCompany.economics[ctrl.key]}
                          onChange={e => {
                            const val = parseFloat(e.target.value);
                            updateActiveCompany(co => ({
                              ...co,
                              economics: { ...co.economics, [ctrl.key]: val }
                            }));
                          }}
                          className="w-full accent-sky-400 cursor-pointer"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="p-3.5 rounded-xl bg-sky-500/10 border border-sky-400/25 space-y-1.5 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-300 font-semibold">Price Elasticity of Demand (|PED|):</span>
                      <span className="font-mono font-bold text-sky-300">{econMetrics.ped.toFixed(2)}</span>
                    </div>
                    <p className="text-slate-300 leading-relaxed">
                      {econMetrics.ped > 1
                        ? 'Demand is Elastic (|PED| > 1): Lowering price slightly expands total revenue significantly.'
                        : 'Demand is Inelastic (|PED| < 1): Firm holds pricing power; moderate price increases boost total revenue.'}
                    </p>
                  </div>
                </div>

                <div className="xl:col-span-7 p-5 rounded-2xl bg-[#09152e]/90 border border-slate-800 flex flex-col justify-between">
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div>
                      <h3 className="text-sm font-bold text-white">Econometric Cost &amp; Revenue Curves</h3>
                      <p className="text-xs text-slate-400">Hover over any output node to inspect exact values</p>
                    </div>

                    <div className="flex bg-[#060d1f] p-1 rounded-xl border border-slate-800">
                      <button
                        type="button"
                        onClick={() => setChartMode('total')}
                        className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                          chartMode === 'total' ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Total Curves (TR &amp; TC)
                      </button>
                      <button
                        type="button"
                        onClick={() => setChartMode('unit')}
                        className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                          chartMode === 'unit' ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        Unit Curves (AR, MR, ATC, MC)
                      </button>
                    </div>
                  </div>

                  <div className="w-full bg-[#060d1f] rounded-xl border border-slate-800 p-4">
                    {(() => {
                      const W = 640;
                      const H = 290;
                      const padL = 56;
                      const padR = 24;
                      const padT = 20;
                      const padB = 34;
                      const plotW = W - padL - padR;
                      const plotH = H - padT - padB;

                      const maxQ = curveSeries[curveSeries.length - 1]?.q || 1000;
                      const maxVal = chartMode === 'total'
                        ? Math.max(...curveSeries.map(d => Math.max(d.tr, d.tc)), 1000)
                        : Math.max(...curveSeries.map(d => Math.max(d.p, d.atc, d.mc)), 100);

                      const toX = q => padL + (q / maxQ) * plotW;
                      const toY = v => padT + plotH - (Math.max(0, v) / maxVal) * plotH;

                      const buildPath = (key) =>
                        curveSeries.map((pt, idx) => `${idx === 0 ? 'M' : 'L'} ${toX(pt.q).toFixed(1)} ${toY(pt[key]).toFixed(1)}`).join(' ');

                      const activeX = Math.min(W - padR, Math.max(padL, toX(econMetrics.Q)));

                      return (
                        <svg viewBox={`0 0 ${W} ${H}`} className="w-full h-auto overflow-visible">
                          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
                            const y = padT + plotH * (1 - t);
                            const labelVal = Math.round(maxVal * t);
                            return (
                              <g key={i}>
                                <line x1={padL} y1={y} x2={W - padR} y2={y} stroke="#1e293b" strokeDasharray="4 4" />
                                <text x={padL - 8} y={y + 4} textAnchor="end" fontSize="10" fill="#64748b" fontFamily="monospace">
                                  {chartMode === 'total' ? `$${Math.round(labelVal / 1000)}k` : `$${labelVal}`}
                                </text>
                              </g>
                            );
                          })}

                          <line x1={activeX} y1={padT} x2={activeX} y2={padT + plotH} stroke="#38bdf8" strokeWidth="1.5" strokeDasharray="3 3" />
                          <text x={activeX} y={padT - 5} textAnchor="middle" fontSize="10" fill="#38bdf8" fontWeight="bold">
                            Active Q ({Math.round(econMetrics.Q)})
                          </text>

                          {chartMode === 'total' ? (
                            <>
                              <path d={buildPath('tr')} fill="none" stroke="#38bdf8" strokeWidth="3" />
                              <path d={buildPath('tc')} fill="none" stroke="#f59e0b" strokeWidth="3" />
                              {curveSeries.map((pt, i) => (
                                <g key={i} onMouseEnter={() => setHoveredCurvePoint(pt)} className="cursor-pointer">
                                  <circle cx={toX(pt.q)} cy={toY(pt.tr)} r="4" fill="#38bdf8" />
                                  <circle cx={toX(pt.q)} cy={toY(pt.tc)} r="4" fill="#f59e0b" />
                                </g>
                              ))}
                            </>
                          ) : (
                            <>
                              <path d={buildPath('p')} fill="none" stroke="#38bdf8" strokeWidth="2.5" />
                              <path d={buildPath('mr')} fill="none" stroke="#818cf8" strokeWidth="2.5" strokeDasharray="5 3" />
                              <path d={buildPath('atc')} fill="none" stroke="#f59e0b" strokeWidth="2.5" />
                              <path d={buildPath('mc')} fill="none" stroke="#10b981" strokeWidth="2.5" />
                              {curveSeries.map((pt, i) => (
                                <g key={i} onMouseEnter={() => setHoveredCurvePoint(pt)} className="cursor-pointer">
                                  <circle cx={toX(pt.q)} cy={toY(pt.p)} r="3.5" fill="#38bdf8" />
                                  <circle cx={toX(pt.q)} cy={toY(pt.atc)} r="3.5" fill="#f59e0b" />
                                </g>
                              ))}
                            </>
                          )}

                          {[0, 0.5, 1].map((t, i) => (
                            <text key={i} x={padL + plotW * t} y={H - 8} textAnchor="middle" fontSize="10" fill="#64748b" fontFamily="monospace">
                              {Math.round(maxQ * t)} u
                            </text>
                          ))}
                        </svg>
                      );
                    })()}
                  </div>

                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex flex-wrap items-center gap-4">
                      {chartMode === 'total' ? (
                        <>
                          <span className="flex items-center gap-1.5 text-sky-300 font-semibold"><span className="w-3 h-1 bg-sky-400 inline-block rounded" /> Total Revenue (TR)</span>
                          <span className="flex items-center gap-1.5 text-amber-300 font-semibold"><span className="w-3 h-1 bg-amber-400 inline-block rounded" /> Total Cost (TC)</span>
                        </>
                      ) : (
                        <>
                          <span className="flex items-center gap-1.5 text-sky-300 font-semibold"><span className="w-3 h-1 bg-sky-400 inline-block rounded" /> Demand / AR</span>
                          <span className="flex items-center gap-1.5 text-indigo-300 font-semibold"><span className="w-3 h-1 bg-indigo-400 inline-block rounded" /> Marginal Rev (MR)</span>
                          <span className="flex items-center gap-1.5 text-amber-300 font-semibold"><span className="w-3 h-1 bg-amber-400 inline-block rounded" /> Avg Total Cost (ATC)</span>
                          <span className="flex items-center gap-1.5 text-emerald-300 font-semibold"><span className="w-3 h-1 bg-emerald-400 inline-block rounded" /> Marginal Cost (MC)</span>
                        </>
                      )}
                    </div>

                    {hoveredCurvePoint && (
                      <div className="font-mono text-[11px] px-2.5 py-1 rounded-lg bg-slate-800 text-sky-200">
                        Q={hoveredCurvePoint.q} | TR=${Math.round(hoveredCurvePoint.tr).toLocaleString()} | TC=${Math.round(hoveredCurvePoint.tc).toLocaleString()} | P=${hoveredCurvePoint.p.toFixed(1)}
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 2: EXCEL-STYLE PAYROLL & PDF TRACKER */}
          {activeTab === 'payroll' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-[#09152e]/90 border border-sky-500/20 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-extrabold text-white">Excel-Style Compensation &amp; Payroll Ledger</h2>
                  <p className="text-xs text-slate-400">Supports Excel formulas (e.g. <code className="text-sky-300">=D2*0.1</code> or <code className="text-sky-300">=SUM(D2:D5)</code>) &amp; Ghana SSNIT/PAYE toggles</p>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <div className="flex bg-[#060d1f] p-1 rounded-xl border border-slate-800">
                    {['GHS ₵', 'USD $'].map(curr => (
                      <button
                        key={curr}
                        type="button"
                        onClick={() => setPayrollCurrency(curr)}
                        className={`px-3 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                          payrollCurrency === curr ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {curr}
                      </button>
                    ))}
                  </div>

                  <button
                    type="button"
                    onClick={() => setGhanaStatutory(s => !s)}
                    className={`px-3 py-2 rounded-xl text-xs font-bold border flex items-center gap-1.5 cursor-pointer ${
                      ghanaStatutory
                        ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                        : 'bg-slate-800 border-slate-700 text-slate-400'
                    }`}
                  >
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    Ghana SSNIT (5.5% / 13%) + PAYE
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadPayrollCSV}
                    className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" /> CSV
                  </button>

                  <button
                    type="button"
                    onClick={handleDownloadPayrollPDF}
                    className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg cursor-pointer"
                  >
                    <Printer className="w-3.5 h-3.5" /> Download Official PDF Report
                  </button>
                </div>
              </div>

              <div className="p-3 rounded-xl bg-[#09152e] border border-slate-800 flex items-center gap-3">
                <span className="px-2.5 py-1 rounded bg-sky-500/20 text-sky-300 font-mono text-xs font-bold">
                  {selectedCell.label}
                </span>
                <span className="text-xs font-mono text-slate-400 italic">fx</span>
                <input
                  type="text"
                  value={activeCompany.payroll[selectedCell.rowIdx]?.[selectedCell.colKey] ?? ''}
                  onChange={e => {
                    const val = e.target.value;
                    updateActiveCompany(co => ({
                      ...co,
                      payroll: co.payroll.map((r, i) => (i === selectedCell.rowIdx ? { ...r, [selectedCell.colKey]: val } : r))
                    }));
                  }}
                  placeholder="Enter numeric value or Excel formula e.g. =D2*0.1"
                  className="flex-1 bg-[#060d1f] border border-slate-700 rounded-lg px-3 py-1.5 text-xs font-mono text-white focus:border-sky-400 focus:outline-none"
                />
                <button
                  type="button"
                  onClick={() => {
                    updateActiveCompany(co => ({
                      ...co,
                      payroll: [
                        ...co.payroll,
                        {
                          id: `emp-${Date.now()}`,
                          name: 'New Staff Member',
                          role: 'Analyst',
                          dept: 'Operations',
                          base: '4500',
                          allowance: '600',
                          bonus: '200'
                        }
                      ]
                    }));
                    notify('Added new employee row.');
                  }}
                  className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Row
                </button>
              </div>

              <div className="rounded-2xl bg-[#09152e]/90 border border-slate-800 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#060d1f] border-b border-slate-800 text-slate-400 font-mono">
                      <th className="p-3 w-10 text-center">#</th>
                      <th className="p-3">A: Employee Name</th>
                      <th className="p-3">B: Role</th>
                      <th className="p-3">C: Department</th>
                      <th className="p-3">D: Base Salary</th>
                      <th className="p-3">E: Allowances</th>
                      <th className="p-3">F: Bonus / Formula</th>
                      <th className="p-3 text-right">Gross Pay</th>
                      <th className="p-3 text-right">Deductions</th>
                      <th className="p-3 text-right text-emerald-300">Net Pay</th>
                      <th className="p-3 text-center">Del</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {payrollSummary.computedRows.map((row, rIdx) => {
                      const sym = payrollCurrency === 'USD $' ? '$' : '₵';
                      const excelRowNum = rIdx + 2;
                      return (
                        <tr key={row.id} className="hover:bg-sky-500/5">
                          <td className="p-2.5 text-center font-mono text-slate-500">{excelRowNum}</td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={row.name}
                              onChange={e => updateActiveCompany(co => ({
                                ...co,
                                payroll: co.payroll.map((r, i) => (i === rIdx ? { ...r, name: e.target.value } : r))
                              }))}
                              className="w-full bg-transparent border border-transparent focus:border-sky-400 rounded px-2 py-1 text-white font-semibold focus:outline-none"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={row.role}
                              onChange={e => updateActiveCompany(co => ({
                                ...co,
                                payroll: co.payroll.map((r, i) => (i === rIdx ? { ...r, role: e.target.value } : r))
                              }))}
                              className="w-full bg-transparent border border-transparent focus:border-sky-400 rounded px-2 py-1 text-slate-300 focus:outline-none"
                            />
                          </td>
                          <td className="p-2">
                            <input
                              type="text"
                              value={row.dept}
                              onChange={e => updateActiveCompany(co => ({
                                ...co,
                                payroll: co.payroll.map((r, i) => (i === rIdx ? { ...r, dept: e.target.value } : r))
                              }))}
                              className="w-full bg-transparent border border-transparent focus:border-sky-400 rounded px-2 py-1 text-sky-300 focus:outline-none"
                            />
                          </td>
                          {['base', 'allowance', 'bonus'].map((colKey, cIdx) => {
                            const colLetter = ['D', 'E', 'F'][cIdx];
                            const cellLabel = `${colLetter}${excelRowNum}`;
                            const isSelected = selectedCell.rowIdx === rIdx && selectedCell.colKey === colKey;
                            return (
                              <td key={colKey} className="p-2">
                                <input
                                  type="text"
                                  value={row[colKey]}
                                  onFocus={() => setSelectedCell({ rowIdx: rIdx, colKey, label: cellLabel })}
                                  onChange={e => updateActiveCompany(co => ({
                                    ...co,
                                    payroll: co.payroll.map((r, i) => (i === rIdx ? { ...r, [colKey]: e.target.value } : r))
                                  }))}
                                  className={`w-24 font-mono rounded px-2 py-1 text-white focus:outline-none ${
                                    isSelected ? 'bg-sky-500/20 border border-sky-400' : 'bg-[#060d1f] border border-slate-800'
                                  }`}
                                />
                              </td>
                            );
                          })}
                          <td className="p-2.5 text-right font-mono text-slate-200">{sym}{row.gross.toFixed(2)}</td>
                          <td className="p-2.5 text-right font-mono text-amber-300">-{sym}{row.deductions.toFixed(2)}</td>
                          <td className="p-2.5 text-right font-mono font-bold text-emerald-400">{sym}{row.netPay.toFixed(2)}</td>
                          <td className="p-2 text-center">
                            <button
                              type="button"
                              onClick={() => {
                                if (activeCompany.payroll.length <= 1) return;
                                updateActiveCompany(co => ({
                                  ...co,
                                  payroll: co.payroll.filter((_, i) => i !== rIdx)
                                }));
                              }}
                              className="p-1 text-slate-500 hover:text-rose-400 cursor-pointer"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                <div className="lg:col-span-7 p-4 rounded-2xl bg-[#09152e]/90 border border-slate-800 grid grid-cols-2 sm:grid-cols-4 gap-3">
                  <div>
                    <div className="text-[11px] text-slate-400">Total Gross</div>
                    <div className="text-base font-extrabold text-white font-mono mt-0.5">
                      {payrollCurrency === 'USD $' ? '$' : '₵'}{payrollSummary.totalGross.toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400">Employee Deductions</div>
                    <div className="text-base font-extrabold text-amber-300 font-mono mt-0.5">
                      {payrollCurrency === 'USD $' ? '$' : '₵'}{payrollSummary.totalDeductions.toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400">Total Employer Cost</div>
                    <div className="text-base font-extrabold text-sky-300 font-mono mt-0.5">
                      {payrollCurrency === 'USD $' ? '$' : '₵'}{payrollSummary.totalEmployerCost.toFixed(2)}
                    </div>
                  </div>
                  <div>
                    <div className="text-[11px] text-slate-400">Total Net Pay</div>
                    <div className="text-base font-extrabold text-emerald-400 font-mono mt-0.5">
                      {payrollCurrency === 'USD $' ? '$' : '₵'}{payrollSummary.totalNet.toFixed(2)}
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 p-4 rounded-2xl bg-[#09152e]/90 border border-slate-800">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-sky-400 mb-2">Department Net Subtotals</div>
                  <div className="flex flex-wrap gap-2">
                    {payrollSummary.deptSubtotals.map(([dept, val]) => (
                      <span key={dept} className="px-2.5 py-1 rounded-lg bg-[#060d1f] border border-slate-800 text-xs font-mono">
                        <span className="text-slate-400">{dept}:</span>{' '}
                        <strong className="text-white">{payrollCurrency === 'USD $' ? '$' : '₵'}{Math.round(val).toLocaleString()}</strong>
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: WORD MEMO & PRESENTATION DECK STUDIO */}
          {activeTab === 'studio' && (
            <div className="space-y-6">
              <div className="p-5 rounded-2xl bg-[#09152e]/90 border border-sky-500/20 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-extrabold text-white">Executive Word Memo &amp; Presentation Studio</h2>
                  <p className="text-xs text-slate-400">Draft board memos on Welberg &amp; Co. letterhead or present full-screen client strategy decks</p>
                </div>

                <div className="flex items-center gap-2">
                  <div className="flex bg-[#060d1f] p-1 rounded-xl border border-slate-800">
                    <button
                      type="button"
                      onClick={() => setStudioSubTab('memo')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                        studioSubTab === 'memo' ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <FileText className="w-3.5 h-3.5" /> Word Memo Builder
                    </button>
                    <button
                      type="button"
                      onClick={() => setStudioSubTab('deck')}
                      className={`px-3.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 cursor-pointer ${
                        studioSubTab === 'deck' ? 'bg-sky-500 text-slate-950' : 'text-slate-400 hover:text-white'
                      }`}
                    >
                      <Presentation className="w-3.5 h-3.5" /> Presentation Deck ({activeCompany.slides.length})
                    </button>
                  </div>
                </div>
              </div>

              {studioSubTab === 'memo' ? (
                <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                  <div className="xl:col-span-6 p-5 rounded-2xl bg-[#09152e]/90 border border-slate-800 space-y-4">
                    <div className="flex items-center justify-between">
                      <h3 className="text-sm font-bold text-white">Document Editor</h3>
                      <div className="flex gap-2">
                        <button
                          type="button"
                          onClick={handleExportWordDoc}
                          className="px-3 py-1.5 rounded-lg bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Download className="w-3.5 h-3.5" /> Export Word (.doc)
                        </button>
                        <button
                          type="button"
                          onClick={handlePrintMemoPDF}
                          className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex items-center gap-1 cursor-pointer"
                        >
                          <Printer className="w-3.5 h-3.5" /> Print / PDF
                        </button>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">To</label>
                        <input
                          type="text"
                          value={activeCompany.memo.to}
                          onChange={e => updateActiveCompany(co => ({ ...co, memo: { ...co.memo, to: e.target.value } }))}
                          className="w-full px-3 py-2 rounded-lg bg-[#060d1f] border border-slate-700 text-xs text-white focus:border-sky-400 focus:outline-none"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] text-slate-400 mb-1">From</label>
                        <input
                          type="text"
                          value={activeCompany.memo.from}
                          onChange={e => updateActiveCompany(co => ({ ...co, memo: { ...co.memo, from: e.target.value } }))}
                          className="w-full px-3 py-2 rounded-lg bg-[#060d1f] border border-slate-700 text-xs text-white focus:border-sky-400 focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Memorandum Subject</label>
                      <input
                        type="text"
                        value={activeCompany.memo.subject}
                        onChange={e => updateActiveCompany(co => ({ ...co, memo: { ...co.memo, subject: e.target.value } }))}
                        className="w-full px-3 py-2 rounded-lg bg-[#060d1f] border border-slate-700 text-xs text-white font-semibold focus:border-sky-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Executive Summary</label>
                      <textarea
                        rows={4}
                        value={activeCompany.memo.summary}
                        onChange={e => updateActiveCompany(co => ({ ...co, memo: { ...co.memo, summary: e.target.value } }))}
                        className="w-full px-3 py-2 rounded-lg bg-[#060d1f] border border-slate-700 text-xs text-white leading-relaxed focus:border-sky-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Strategic Recommendations</label>
                      <textarea
                        rows={4}
                        value={activeCompany.memo.recommendations}
                        onChange={e => updateActiveCompany(co => ({ ...co, memo: { ...co.memo, recommendations: e.target.value } }))}
                        className="w-full px-3 py-2 rounded-lg bg-[#060d1f] border border-slate-700 text-xs text-white leading-relaxed focus:border-sky-400 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-[11px] text-slate-400 mb-1">Immediate Action Items</label>
                      <textarea
                        rows={3}
                        value={activeCompany.memo.actionItems}
                        onChange={e => updateActiveCompany(co => ({ ...co, memo: { ...co.memo, actionItems: e.target.value } }))}
                        className="w-full px-3 py-2 rounded-lg bg-[#060d1f] border border-slate-700 text-xs text-white leading-relaxed focus:border-sky-400 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="xl:col-span-6 rounded-2xl bg-white text-slate-900 p-6 sm:p-8 shadow-2xl border border-slate-200 flex flex-col justify-between">
                    <div>
                      <div className="flex items-start justify-between border-b-2 border-[#060d1f] pb-4 mb-5">
                        <div className="flex items-center gap-3">
                          <WelbergEagleEmblem className="w-12 h-12 shrink-0" />
                          <div>
                            <div className="text-xl font-black tracking-tight text-[#060d1f]">WELBERG &amp; CO.</div>
                            <div className="text-xs italic font-semibold text-sky-700">Business Developers</div>
                            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-600 mt-0.5">
                              Analysis. Solutions. Growth
                            </div>
                          </div>
                        </div>
                        <div className="text-right text-[11px] text-slate-600 leading-snug">
                          <div>Tabora Lapaz, Accra</div>
                          <div>Tel: 0508441232</div>
                          <div>joshpiah65@gmail.com</div>
                          <div className="text-sky-700 font-semibold">www.welberg&amp;co.com</div>
                        </div>
                      </div>

                      <div className="bg-slate-100 p-3.5 rounded-lg border-l-4 border-sky-600 text-xs space-y-1 mb-5">
                        <div><strong>TO:</strong> {activeCompany.memo.to}</div>
                        <div><strong>FROM:</strong> {activeCompany.memo.from}</div>
                        <div><strong>DATE:</strong> {activeCompany.memo.date}</div>
                        <div><strong>SUBJECT:</strong> {activeCompany.memo.subject}</div>
                      </div>

                      <div className="space-y-4 text-xs sm:text-sm leading-relaxed">
                        <div>
                          <h4 className="font-bold text-[#060d1f] uppercase tracking-wider text-xs border-b border-slate-200 pb-1 mb-1.5">
                            1. Executive Summary
                          </h4>
                          <p className="whitespace-pre-line text-slate-700">{activeCompany.memo.summary}</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-[#060d1f] uppercase tracking-wider text-xs border-b border-slate-200 pb-1 mb-1.5">
                            2. Strategic Recommendations
                          </h4>
                          <p className="whitespace-pre-line text-slate-700">{activeCompany.memo.recommendations}</p>
                        </div>
                        <div>
                          <h4 className="font-bold text-[#060d1f] uppercase tracking-wider text-xs border-b border-slate-200 pb-1 mb-1.5">
                            3. Action Plan
                          </h4>
                          <p className="whitespace-pre-line text-slate-700">{activeCompany.memo.actionItems}</p>
                        </div>
                      </div>
                    </div>

                    <div className="mt-8 pt-3 border-t border-slate-200 flex justify-between items-center text-[10px] text-slate-500">
                      <span>Confidential Advisory Document — Prepared for {activeCompany.name}</span>
                      <span>Welberg &amp; Co. © 2026</span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      {activeCompany.slides.map((sl, idx) => (
                        <button
                          key={sl.id}
                          type="button"
                          onClick={() => setActiveSlideIdx(idx)}
                          className={`px-3 py-1.5 rounded-lg text-xs font-bold cursor-pointer ${
                            activeSlideIdx === idx ? 'bg-sky-500 text-slate-950' : 'bg-[#09152e] text-slate-300 border border-slate-800'
                          }`}
                        >
                          Slide {idx + 1}
                        </button>
                      ))}
                      <button
                        type="button"
                        onClick={() => {
                          const newSlide = {
                            id: `sl-${Date.now()}`,
                            title: 'New Strategic Initiative',
                            subtitle: `${activeCompany.name} — Board Briefing`,
                            bullets: ['Key objective and expected financial impact', 'Execution timeline and ownership'],
                            metric: 'Key KPI'
                          };
                          updateActiveCompany(co => ({ ...co, slides: [...co.slides, newSlide] }));
                          setActiveSlideIdx(activeCompany.slides.length);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-300 text-xs font-bold flex items-center gap-1 cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Slide
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => setPitchFullScreen(true)}
                      className="px-4 py-2 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 text-white text-xs font-bold flex items-center gap-1.5 shadow-lg cursor-pointer"
                    >
                      <Maximize2 className="w-3.5 h-3.5" /> Launch Full-Screen Pitch Deck
                    </button>
                  </div>

                  {activeCompany.slides[activeSlideIdx] && (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-5 p-5 rounded-2xl bg-[#09152e]/90 border border-slate-800 space-y-3">
                        <div className="flex justify-between items-center">
                          <h3 className="text-sm font-bold text-white">Edit Slide #{activeSlideIdx + 1}</h3>
                          {activeCompany.slides.length > 1 && (
                            <button
                              type="button"
                              onClick={() => {
                                updateActiveCompany(co => ({
                                  ...co,
                                  slides: co.slides.filter((_, i) => i !== activeSlideIdx)
                                }));
                                setActiveSlideIdx(i => Math.max(0, i - 1));
                              }}
                              className="text-xs text-rose-400 hover:underline cursor-pointer"
                            >
                              Delete Slide
                            </button>
                          )}
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">Slide Title</label>
                          <input
                            type="text"
                            value={activeCompany.slides[activeSlideIdx].title}
                            onChange={e => updateActiveCompany(co => ({
                              ...co,
                              slides: co.slides.map((s, i) => (i === activeSlideIdx ? { ...s, title: e.target.value } : s))
                            }))}
                            className="w-full px-3 py-2 rounded-lg bg-[#060d1f] border border-slate-700 text-xs text-white font-bold"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">Subtitle</label>
                          <input
                            type="text"
                            value={activeCompany.slides[activeSlideIdx].subtitle}
                            onChange={e => updateActiveCompany(co => ({
                              ...co,
                              slides: co.slides.map((s, i) => (i === activeSlideIdx ? { ...s, subtitle: e.target.value } : s))
                            }))}
                            className="w-full px-3 py-2 rounded-lg bg-[#060d1f] border border-slate-700 text-xs text-sky-300"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">Key Metric Badge</label>
                          <input
                            type="text"
                            value={activeCompany.slides[activeSlideIdx].metric}
                            onChange={e => updateActiveCompany(co => ({
                              ...co,
                              slides: co.slides.map((s, i) => (i === activeSlideIdx ? { ...s, metric: e.target.value } : s))
                            }))}
                            className="w-full px-3 py-2 rounded-lg bg-[#060d1f] border border-slate-700 text-xs text-emerald-300 font-mono"
                          />
                        </div>
                        <div>
                          <label className="block text-[11px] text-slate-400 mb-1">Bullet Points (one per line)</label>
                          <textarea
                            rows={4}
                            value={activeCompany.slides[activeSlideIdx].bullets.join('\n')}
                            onChange={e => updateActiveCompany(co => ({
                              ...co,
                              slides: co.slides.map((s, i) => (i === activeSlideIdx ? { ...s, bullets: e.target.value.split('\n') } : s))
                            }))}
                            className="w-full px-3 py-2 rounded-lg bg-[#060d1f] border border-slate-700 text-xs text-white leading-relaxed"
                          />
                        </div>
                      </div>

                      <div className="lg:col-span-7 rounded-2xl bg-gradient-to-br from-[#0c1d3d] via-[#09152e] to-[#060d1f] border border-sky-400/35 p-8 flex flex-col justify-between min-h-[340px] shadow-2xl">
                        <div>
                          <div className="flex items-center justify-between mb-6">
                            <span className="text-[11px] font-bold uppercase tracking-widest text-sky-400">
                              Welberg &amp; Co. • {activeCompany.name}
                            </span>
                            <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-mono font-bold">
                              {activeCompany.slides[activeSlideIdx].metric}
                            </span>
                          </div>
                          <h3 className="text-2xl font-extrabold text-white mb-2">
                            {activeCompany.slides[activeSlideIdx].title}
                          </h3>
                          <p className="text-sm text-sky-300 mb-6">{activeCompany.slides[activeSlideIdx].subtitle}</p>
                          <ul className="space-y-3">
                            {activeCompany.slides[activeSlideIdx].bullets.filter(Boolean).map((b, idx) => (
                              <li key={idx} className="flex items-start gap-2.5 text-sm text-slate-200">
                                <ChevronRight className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                                <span>{b}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div className="pt-4 border-t border-slate-800 flex justify-between text-[11px] text-slate-400">
                          <span>www.welberg&amp;co.com • Accra</span>
                          <span>Slide {activeSlideIdx + 1} of {activeCompany.slides.length}</span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* TAB 4: PRODUCTION LINE & CAPEX INVESTMENT ADVISORY */}
          {activeTab === 'advisory' && (() => {
            const adv = activeCompany.advisory;
            const dailyShiftMinutes = 480;
            const rawMaxUnits = Math.floor(dailyShiftMinutes / Math.max(1, adv.cycleTimeMin));
            const effectiveYieldUnits = Math.round(rawMaxUnits * (1 - adv.defectRatePct / 100));
            const capacityGap = effectiveYieldUnits - adv.targetDailyUnits;

            const r = adv.capexDiscountRate / 100;
            let pvSum = 0;
            for (let t = 1; t <= adv.capexYears; t++) {
              pvSum += adv.capexAnnualInflow / Math.pow(1 + r, t);
            }
            const npv = pvSum - adv.capexInitial;
            const totalInflows = adv.capexAnnualInflow * adv.capexYears;
            const roiPct = adv.capexInitial > 0 ? ((totalInflows - adv.capexInitial) / adv.capexInitial) * 100 : 0;
            const paybackYears = adv.capexAnnualInflow > 0 ? adv.capexInitial / adv.capexAnnualInflow : 0;
            const approxIrr = adv.capexInitial > 0
              ? (((adv.capexAnnualInflow / adv.capexInitial) - (1 / (adv.capexYears * 1.6))) * 100)
              : 0;

            return (
              <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                <div className="p-6 rounded-2xl bg-[#09152e]/90 border border-sky-500/20 space-y-5">
                  <div className="flex items-center gap-2.5">
                    <Factory className="w-5 h-5 text-sky-400" />
                    <div>
                      <h2 className="text-base font-extrabold text-white">Production Line &amp; Bottleneck Diagnostic</h2>
                      <p className="text-xs text-slate-400">Evaluate throughput capacity, cycle times, and quality yield</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Workstation Count', key: 'stations' },
                      { label: 'Bottleneck Cycle Time (min)', key: 'cycleTimeMin' },
                      { label: 'Defect / Scrap Rate (%)', key: 'defectRatePct' },
                      { label: 'Target Daily Output (units)', key: 'targetDailyUnits' },
                    ].map(f => (
                      <div key={f.key} className="bg-[#060d1f] p-3 rounded-xl border border-slate-800">
                        <label className="block text-[11px] text-slate-400 mb-1">{f.label}</label>
                        <input
                          type="number"
                          step="0.1"
                          value={adv[f.key]}
                          onChange={e => updateActiveCompany(co => ({
                            ...co,
                            advisory: { ...co.advisory, [f.key]: parseFloat(e.target.value) || 0 }
                          }))}
                          className="w-full bg-transparent text-sm font-mono font-bold text-white focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="p-4 rounded-xl bg-[#060d1f] border border-slate-800 space-y-2 text-xs">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Effective Daily Good Output (8h Shift):</span>
                      <strong className="text-white font-mono">{effectiveYieldUnits} units/day</strong>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Capacity vs. Target Variance:</span>
                      <strong className={`font-mono ${capacityGap >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {capacityGap >= 0 ? `+${capacityGap} units surplus` : `${capacityGap} units bottleneck deficit`}
                      </strong>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-sky-500/10 border border-sky-400/25 text-xs space-y-1.5">
                    <div className="font-bold text-sky-300">Welberg Operational Recommendation:</div>
                    <p className="text-slate-200 leading-relaxed">
                      {capacityGap < 0
                        ? `Current bottleneck cycle time (${adv.cycleTimeMin}m) restricts output below your ${adv.targetDailyUnits}-unit daily target. Parallelize the slowest station or add a 2-hour overtime shift to eliminate the ${Math.abs(capacityGap)}-unit shortfall.`
                        : `Line capacity comfortably exceeds daily target by ${capacityGap} units. Focus on trimming the ${adv.defectRatePct}% scrap rate to capture immediate unit margin gains.`}
                    </p>
                  </div>
                </div>

                <div className="p-6 rounded-2xl bg-[#09152e]/90 border border-sky-500/20 space-y-5">
                  <div className="flex items-center gap-2.5">
                    <Calculator className="w-5 h-5 text-emerald-400" />
                    <div>
                      <h2 className="text-base font-extrabold text-white">Capital Investment (CapEx) Evaluator</h2>
                      <p className="text-xs text-slate-400">Discounted cash-flow NPV, IRR, ROI &amp; payback decision engine</p>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    {[
                      { label: 'Initial CapEx Outlay ($)', key: 'capexInitial' },
                      { label: 'Annual Net Cash Inflow ($)', key: 'capexAnnualInflow' },
                      { label: 'Project Horizon (Years)', key: 'capexYears' },
                      { label: 'Hurdle Discount Rate (%)', key: 'capexDiscountRate' },
                    ].map(f => (
                      <div key={f.key} className="bg-[#060d1f] p-3 rounded-xl border border-slate-800">
                        <label className="block text-[11px] text-slate-400 mb-1">{f.label}</label>
                        <input
                          type="number"
                          step="0.5"
                          value={adv[f.key]}
                          onChange={e => updateActiveCompany(co => ({
                            ...co,
                            advisory: { ...co.advisory, [f.key]: parseFloat(e.target.value) || 0 }
                          }))}
                          className="w-full bg-transparent text-sm font-mono font-bold text-white focus:outline-none"
                        />
                      </div>
                    ))}
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div className="p-3 rounded-xl bg-[#060d1f] border border-slate-800">
                      <div className="text-[10px] text-slate-400">Net Present Value</div>
                      <div className={`text-sm font-extrabold font-mono mt-0.5 ${npv >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                        {npv >= 0 ? '+' : '-'}${Math.abs(Math.round(npv)).toLocaleString()}
                      </div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#060d1f] border border-slate-800">
                      <div className="text-[10px] text-slate-400">Est. IRR</div>
                      <div className="text-sm font-extrabold font-mono text-sky-300 mt-0.5">{Math.max(0, approxIrr).toFixed(1)}%</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#060d1f] border border-slate-800">
                      <div className="text-[10px] text-slate-400">Total ROI</div>
                      <div className="text-sm font-extrabold font-mono text-white mt-0.5">{roiPct.toFixed(1)}%</div>
                    </div>
                    <div className="p-3 rounded-xl bg-[#060d1f] border border-slate-800">
                      <div className="text-[10px] text-slate-400">Payback Period</div>
                      <div className="text-sm font-extrabold font-mono text-amber-300 mt-0.5">{paybackYears.toFixed(2)} yrs</div>
                    </div>
                  </div>

                  <div className={`p-4 rounded-xl border text-xs flex items-center justify-between ${
                    npv >= 0
                      ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-200'
                      : 'bg-rose-500/15 border-rose-400/40 text-rose-200'
                  }`}>
                    <div>
                      <div className="font-extrabold uppercase tracking-wider">
                        Investment Verdict: {npv >= 0 ? 'APPROVE CAPITAL ALLOCATION (POSITIVE NPV)' : 'DEFER / RESTRUCTURE CAPEX'}
                      </div>
                      <div className="mt-0.5 opacity-90">
                        {npv >= 0
                          ? `Generates $${Math.round(npv).toLocaleString()} in discounted shareholder value above the ${adv.capexDiscountRate}% hurdle rate.`
                          : 'Projected discounted cash inflows do not recover the initial capital outlay at the current hurdle rate.'}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })()}

          {/* TAB 5: GLOBAL PERFORMING STOCKS MONITOR */}
          {activeTab === 'stocks' && (() => {
            const sectors = ['All', ...Array.from(new Set(stocks.map(s => s.sector)))];
            const filteredStocks = stocks.filter(s => {
              const matchesSearch = s.ticker.toLowerCase().includes(stockSearch.toLowerCase()) ||
                s.name.toLowerCase().includes(stockSearch.toLowerCase());
              const matchesSector = stockSector === 'All' || s.sector === stockSector;
              return matchesSearch && matchesSector;
            });

            return (
              <div className="space-y-5">
                <div className="p-5 rounded-2xl bg-[#09152e]/90 border border-sky-500/20 flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <h2 className="text-lg font-extrabold text-white">Global Performing Equities &amp; Market Watchlist</h2>
                    <p className="text-xs text-slate-400">Benchmark high-performing international corporations for corporate treasury &amp; sector intelligence</p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={stockSearch}
                        onChange={e => setStockSearch(e.target.value)}
                        placeholder="Search ticker or company..."
                        className="pl-8 pr-3 py-1.5 rounded-xl bg-[#060d1f] border border-slate-700 text-xs text-white focus:border-sky-400 focus:outline-none"
                      />
                    </div>

                    <select
                      value={stockSector}
                      onChange={e => setStockSector(e.target.value)}
                      className="px-3 py-1.5 rounded-xl bg-[#060d1f] border border-slate-700 text-xs text-slate-200 focus:outline-none cursor-pointer"
                    >
                      {sectors.map(sec => (
                        <option key={sec} value={sec} className="bg-[#09152e]">{sec}</option>
                      ))}
                    </select>

                    <button
                      type="button"
                      onClick={() => setLivePulse(p => !p)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 border cursor-pointer ${
                        livePulse
                          ? 'bg-emerald-500/15 border-emerald-400/40 text-emerald-300'
                          : 'bg-slate-800 border-slate-700 text-slate-400'
                      }`}
                    >
                      <Activity className="w-3.5 h-3.5" />
                      {livePulse ? 'Live Pulse: ON' : 'Live Pulse: PAUSED'}
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4">
                  {filteredStocks.map(st => {
                    const isUp = st.changePct >= 0;
                    return (
                      <div key={st.ticker} className="p-4 rounded-2xl bg-[#09152e]/90 border border-slate-800 hover:border-sky-500/40 transition flex flex-col justify-between">
                        <div>
                          <div className="flex items-center justify-between">
                            <span className="text-sm font-black text-white font-mono">{st.ticker}</span>
                            <span className={`px-2 py-0.5 rounded-full text-[11px] font-mono font-bold ${
                              isUp ? 'bg-emerald-500/15 text-emerald-400' : 'bg-rose-500/15 text-rose-400'
                            }`}>
                              {isUp ? '+' : ''}{st.changePct.toFixed(2)}%
                            </span>
                          </div>
                          <div className="text-xs font-semibold text-slate-300 mt-1 truncate">{st.name}</div>
                          <div className="text-[10px] text-sky-400 mt-0.5">{st.sector}</div>
                        </div>

                        <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-end justify-between">
                          <div>
                            <div className="text-[10px] text-slate-500">Last Price</div>
                            <div className="text-lg font-extrabold text-white font-mono">${st.price.toFixed(2)}</div>
                          </div>
                          <div className="text-right text-[10px] font-mono text-slate-400">
                            <div>Cap: {st.cap}</div>
                            <div>P/E: {st.pe}</div>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })()}

          {/* TAB 6: ONLINE CLIENT-CONSULTANT LIVE CHAT HUB */}
          {activeTab === 'chat' && (
            <div className="rounded-2xl bg-[#09152e]/90 border border-sky-500/20 overflow-hidden flex flex-col h-[560px]">
              <div className="p-4 border-b border-slate-800 bg-[#060d1f]/70 flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-5 h-5 text-sky-400" />
                  <div>
                    <h2 className="text-sm font-extrabold text-white">
                      Direct Advisory Channel — {activeCompany.name}
                    </h2>
                    <p className="text-[11px] text-slate-400">
                      Real-time online communication between Welberg &amp; Co. consultants and {activeCompany.name} executives
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleShareKpiSnapshotInChat}
                    className="px-3 py-1.5 rounded-xl bg-sky-500/15 hover:bg-sky-500/25 text-sky-300 border border-sky-400/30 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" /> Share Live KPI Snapshot
                  </button>
                  {portalMode === 'admin' && (
                    <button
                      type="button"
                      onClick={handleSimulateClientReply}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs font-semibold cursor-pointer"
                    >
                      Simulate Client Reply
                    </button>
                  )}
                </div>
              </div>

              <div className="flex-1 p-5 overflow-y-auto space-y-3">
                {activeCompany.chat.map(msg => {
                  const isMine = (portalMode === 'admin' && msg.sender === 'consultant') ||
                    (portalMode === 'client' && msg.sender === 'client');
                  return (
                    <div key={msg.id} className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
                      <div className="text-[10px] text-slate-400 mb-1 px-1">
                        {msg.senderName} • {msg.timestamp}
                      </div>
                      <div
                        className={`max-w-lg px-4 py-3 rounded-2xl text-xs leading-relaxed ${
                          isMine
                            ? 'bg-gradient-to-r from-sky-500 to-blue-600 text-white rounded-br-sm'
                            : 'bg-[#060d1f] border border-slate-800 text-slate-200 rounded-bl-sm'
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}
              </div>

              <form onSubmit={handleSendChatMessage} className="p-4 border-t border-slate-800 bg-[#060d1f]/80 flex gap-2">
                <input
                  type="text"
                  value={chatInput}
                  onChange={e => setChatInput(e.target.value)}
                  placeholder={`Message ${activeCompany.name} workspace...`}
                  className="flex-1 px-4 py-2.5 rounded-xl bg-[#09152e] border border-slate-700 focus:border-sky-400 focus:outline-none text-xs text-white"
                />
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Send className="w-3.5 h-3.5" /> Send
                </button>
              </form>
            </div>
          )}

          {/* TAB 7: PORTFOLIO COMPARISON MATRIX (ADMIN ONLY) */}
          {activeTab === 'portfolio' && portalMode === 'admin' && (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-[#09152e]/90 border border-sky-500/20 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-extrabold text-white">Multi-Client Portfolio Comparison Matrix</h2>
                  <p className="text-xs text-slate-400">Side-by-side financial, econometric &amp; payroll benchmark across all client companies</p>
                </div>
                <button
                  type="button"
                  onClick={() => setNewCoModalOpen(true)}
                  className="px-3.5 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Client Company
                </button>
              </div>

              <div className="rounded-2xl bg-[#09152e]/90 border border-slate-800 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#060d1f] border-b border-slate-800 text-slate-400">
                      <th className="p-3.5">Client Company</th>
                      <th className="p-3.5">Market Structure</th>
                      <th className="p-3.5 text-right">Monthly Revenue</th>
                      <th className="p-3.5 text-right">Total Cost</th>
                      <th className="p-3.5 text-right">Net Profit</th>
                      <th className="p-3.5 text-right">Margin %</th>
                      <th className="p-3.5 text-right">Break-Even Q</th>
                      <th className="p-3.5 text-right">Net Payroll (GHS)</th>
                      <th className="p-3.5 text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {companies.map(co => {
                      const m = computeEconomicsMetrics(co.economics);
                      const p = computeCompanyPayrollSummary(co.payroll, 'GHS ₵', true);
                      return (
                        <tr key={co.id} className="hover:bg-sky-500/5">
                          <td className="p-3.5">
                            <div className="font-bold text-white">{co.name}</div>
                            <div className="text-[11px] text-slate-400">{co.sector}</div>
                          </td>
                          <td className="p-3.5 text-sky-300 font-semibold">{co.economics.marketStructure}</td>
                          <td className="p-3.5 text-right font-mono text-white">${Math.round(m.TR).toLocaleString()}</td>
                          <td className="p-3.5 text-right font-mono text-amber-300">${Math.round(m.TC).toLocaleString()}</td>
                          <td className={`p-3.5 text-right font-mono font-bold ${m.profit >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                            ${Math.round(m.profit).toLocaleString()}
                          </td>
                          <td className="p-3.5 text-right font-mono text-slate-200">{m.marginPct.toFixed(1)}%</td>
                          <td className="p-3.5 text-right font-mono text-slate-300">{m.breakEvenQ} u</td>
                          <td className="p-3.5 text-right font-mono text-slate-200">₵{Math.round(p.totalNet).toLocaleString()}</td>
                          <td className="p-3.5 text-center">
                            <div className="flex items-center justify-center gap-2">
                              <button
                                type="button"
                                onClick={() => {
                                  setActiveCompanyId(co.id);
                                  setActiveTab('economics');
                                }}
                                className="px-2.5 py-1 rounded-lg bg-sky-500/20 hover:bg-sky-500/30 text-sky-300 font-bold cursor-pointer"
                              >
                                Open
                              </button>
                              {companies.length > 1 && (
                                <button
                                  type="button"
                                  onClick={() => handleDeleteCompany(co.id)}
                                  className="p-1 text-slate-500 hover:text-rose-400 cursor-pointer"
                                  title="Delete Company"
                                >
                                  <Trash2 className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* TAB 8: CONSULTANT APPROVALS & CLIENT ACCESS QUEUE (ADMIN ONLY) */}
          {activeTab === 'approvals' && portalMode === 'admin' && (
            <div className="space-y-5">
              <div className="p-5 rounded-2xl bg-[#09152e]/90 border border-sky-500/20 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-lg font-extrabold text-white">Client Account Approvals &amp; Access Governance</h2>
                  <p className="text-xs text-slate-400">Approve new client registrations (8+ char password verified) and assign dedicated company workspaces</p>
                </div>
                <div className="px-3 py-1.5 rounded-xl bg-amber-500/15 border border-amber-400/35 text-amber-300 text-xs font-bold">
                  {pendingAccountsCount} Pending Request{pendingAccountsCount === 1 ? '' : 's'}
                </div>
              </div>

              <div className="rounded-2xl bg-[#09152e]/90 border border-slate-800 overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-[#060d1f] border-b border-slate-800 text-slate-400">
                      <th className="p-3.5">Client Name &amp; Email</th>
                      <th className="p-3.5">Assigned Company Workspace</th>
                      <th className="p-3.5">Requested At</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5 text-right">Consultant Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/70">
                    {clientAccounts.map(acc => (
                      <tr key={acc.id} className="hover:bg-sky-500/5">
                        <td className="p-3.5">
                          <div className="font-bold text-white">{acc.fullName}</div>
                          <div className="text-[11px] font-mono text-slate-400">{acc.email}</div>
                        </td>
                        <td className="p-3.5">
                          <select
                            value={acc.companyId}
                            onChange={e => handleAssignAccountCompany(acc.id, e.target.value)}
                            className="px-2.5 py-1.5 rounded-lg bg-[#060d1f] border border-slate-700 text-xs text-sky-300 font-semibold focus:outline-none cursor-pointer"
                          >
                            {companies.map(co => (
                              <option key={co.id} value={co.id} className="bg-[#09152e]">{co.name}</option>
                            ))}
                          </select>
                        </td>
                        <td className="p-3.5 font-mono text-slate-400">{acc.createdAt}</td>
                        <td className="p-3.5">
                          <span
                            className={`px-2.5 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                              acc.status === 'approved'
                                ? 'bg-emerald-500/15 text-emerald-300 border border-emerald-400/35'
                                : acc.status === 'pending'
                                  ? 'bg-amber-500/15 text-amber-300 border border-amber-400/35'
                                  : 'bg-rose-500/15 text-rose-300 border border-rose-400/35'
                            }`}
                          >
                            {acc.status}
                          </span>
                        </td>
                        <td className="p-3.5 text-right">
                          <div className="flex items-center justify-end gap-2">
                            {acc.status !== 'approved' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateAccountStatus(acc.id, 'approved')}
                                className="px-3 py-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold flex items-center gap-1 cursor-pointer"
                              >
                                <Check className="w-3.5 h-3.5" /> Approve
                              </button>
                            )}
                            {acc.status === 'pending' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateAccountStatus(acc.id, 'rejected')}
                                className="px-3 py-1.5 rounded-lg bg-rose-500/20 hover:bg-rose-500/30 text-rose-300 border border-rose-400/35 font-bold flex items-center gap-1 cursor-pointer"
                              >
                                <XCircle className="w-3.5 h-3.5" /> Reject
                              </button>
                            )}
                            {acc.status === 'approved' && (
                              <button
                                type="button"
                                onClick={() => handleUpdateAccountStatus(acc.id, 'rejected')}
                                className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-rose-950/60 text-slate-300 hover:text-rose-300 font-semibold cursor-pointer"
                              >
                                Revoke Access
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* FLOATING QUICK-CHAT DRAWER */}
      <div className="fixed bottom-5 right-5 z-40">
        {chatDrawerOpen ? (
          <div className="w-80 sm:w-96 rounded-2xl bg-[#09152e] border border-sky-400/40 shadow-2xl overflow-hidden flex flex-col">
            <div className="px-4 py-3 bg-gradient-to-r from-sky-600 to-blue-700 text-white flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4" />
                <span className="text-xs font-extrabold truncate max-w-[200px]">{activeCompany.name} Chat</span>
              </div>
              <button
                type="button"
                onClick={() => setChatDrawerOpen(false)}
                className="text-white/80 hover:text-white cursor-pointer"
              >
                <Minimize2 className="w-4 h-4" />
              </button>
            </div>

            <div className="h-64 p-3 overflow-y-auto space-y-2.5 bg-[#060d1f]">
              {activeCompany.chat.map(msg => {
                const isMine = (portalMode === 'admin' && msg.sender === 'consultant') ||
                  (portalMode === 'client' && msg.sender === 'client');
                return (
                  <div key={msg.id} className={`flex flex-col ${isMine ? 'items-end' : 'items-start'}`}>
                    <span className="text-[9px] text-slate-500 mb-0.5">{msg.senderName}</span>
                    <div className={`px-3 py-2 rounded-xl text-[11px] max-w-[85%] ${
                      isMine ? 'bg-sky-500 text-slate-950 font-semibold' : 'bg-[#0b1936] text-slate-200 border border-slate-800'
                    }`}>
                      {msg.text}
                    </div>
                  </div>
                );
              })}
            </div>

            <form onSubmit={handleSendChatMessage} className="p-2.5 bg-[#09152e] border-t border-slate-800 flex gap-1.5">
              <input
                type="text"
                value={chatInput}
                onChange={e => setChatInput(e.target.value)}
                placeholder="Write a message..."
                className="flex-1 px-3 py-1.5 rounded-lg bg-[#060d1f] border border-slate-700 text-xs text-white focus:outline-none"
              />
              <button
                type="submit"
                className="px-3 py-1.5 rounded-lg bg-sky-500 text-slate-950 font-bold text-xs cursor-pointer"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </form>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => {
              setChatDrawerOpen(true);
              setUnreadChatCount(0);
            }}
            className="px-4 py-3 rounded-full bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs shadow-2xl shadow-sky-500/30 flex items-center gap-2 cursor-pointer"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Advisory Chat</span>
            {unreadChatCount > 0 && (
              <span className="px-1.5 py-0.5 rounded-full bg-amber-400 text-slate-950 text-[10px] font-black">
                {unreadChatCount}
              </span>
            )}
          </button>
        )}
      </div>

      {/* NEW COMPANY MODAL */}
      {newCoModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="w-full max-w-md rounded-2xl bg-[#09152e] border border-sky-400/40 p-6 shadow-2xl">
            <h3 className="text-base font-extrabold text-white mb-1">Create New Client Workspace</h3>
            <p className="text-xs text-slate-400 mb-4">Initialize a dedicated strategy, economics &amp; payroll environment</p>
            <form onSubmit={handleCreateCompany} className="space-y-3.5">
              <div>
                <label className="block text-xs text-slate-300 mb-1">Company Name *</label>
                <input
                  type="text"
                  required
                  value={newCoForm.name}
                  onChange={e => setNewCoForm({ ...newCoForm, name: e.target.value })}
                  placeholder="e.g. Gold Coast Mining Services"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#060d1f] border border-slate-700 text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Industry Sector</label>
                <input
                  type="text"
                  value={newCoForm.sector}
                  onChange={e => setNewCoForm({ ...newCoForm, sector: e.target.value })}
                  placeholder="e.g. Industrial Manufacturing"
                  className="w-full px-3.5 py-2 rounded-xl bg-[#060d1f] border border-slate-700 text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-xs text-slate-300 mb-1">Headquarters Location</label>
                <input
                  type="text"
                  value={newCoForm.location}
                  onChange={e => setNewCoForm({ ...newCoForm, location: e.target.value })}
                  className="w-full px-3.5 py-2 rounded-xl bg-[#060d1f] border border-slate-700 text-sm text-white focus:border-sky-400 focus:outline-none"
                />
              </div>
              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setNewCoModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-bold cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-sky-500 hover:bg-sky-400 text-slate-950 text-xs font-extrabold cursor-pointer"
                >
                  Launch Workspace
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* FULL-SCREEN PITCH DECK OVERLAY */}
      {pitchFullScreen && activeCompany.slides[activeSlideIdx] && (
        <div className="fixed inset-0 z-50 bg-[#050b1a] flex flex-col justify-between p-6 sm:p-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <WelbergEagleEmblem className="w-10 h-10" />
              <div>
                <span className="text-xs font-extrabold uppercase tracking-widest text-sky-400 block">
                  Welberg &amp; co. • {activeCompany.name}
                </span>
                <span className="text-[11px] italic text-slate-300">Business Developers • Analysis. Solutions. Growth</span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setPitchFullScreen(false)}
              className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold cursor-pointer"
            >
              Exit Presentation (ESC)
            </button>
          </div>

          <div className="max-w-4xl mx-auto w-full my-auto space-y-6">
            <span className="inline-block px-3.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-sm font-mono font-bold">
              {activeCompany.slides[activeSlideIdx].metric}
            </span>
            <h1 className="text-3xl sm:text-5xl font-black text-white leading-tight">
              {activeCompany.slides[activeSlideIdx].title}
            </h1>
            <p className="text-lg sm:text-xl text-sky-300">{activeCompany.slides[activeSlideIdx].subtitle}</p>
            <ul className="space-y-4 pt-4">
              {activeCompany.slides[activeSlideIdx].bullets.filter(Boolean).map((b, i) => (
                <li key={i} className="flex items-start gap-3 text-base sm:text-xl text-slate-200">
                  <ChevronRight className="w-6 h-6 text-sky-400 shrink-0 mt-0.5" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex items-center justify-between border-t border-slate-800 pt-4">
            <span className="text-xs text-slate-400">
              Slide {activeSlideIdx + 1} of {activeCompany.slides.length} • Use ← / → arrow keys
            </span>
            <div className="flex gap-2">
              <button
                type="button"
                disabled={activeSlideIdx === 0}
                onClick={() => setActiveSlideIdx(i => Math.max(0, i - 1))}
                className="px-4 py-2 rounded-xl bg-slate-800 disabled:opacity-40 text-white text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> Prev
              </button>
              <button
                type="button"
                disabled={activeSlideIdx >= activeCompany.slides.length - 1}
                onClick={() => setActiveSlideIdx(i => Math.min(activeCompany.slides.length - 1, i + 1))}
                className="px-4 py-2 rounded-xl bg-sky-500 disabled:opacity-40 text-slate-950 text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                Next <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ENTERPRISE FOOTER WITH WELBERG & CO. DETAILS & QR CODE */}
      <footer className="relative z-10 border-t border-sky-500/20 bg-[#09152e]/95 px-4 lg:px-8 py-6 mt-8">
        <div className="max-w-[1600px] mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3.5">
            <WelbergEagleEmblem className="w-12 h-12 shrink-0" />
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-sm font-extrabold text-white">Welberg &amp; co. — Business Developers</span>
                <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-sky-500/15 text-sky-300 border border-sky-400/30">
                  Analysis. Solutions. Growth
                </span>
              </div>
              <div className="text-xs text-slate-400 mt-0.5">Tabora Lapaz, Accra • Tel: 0508441232 • joshpiah65@gmail.com</div>
              <div className="text-xs text-sky-400 font-semibold mt-0.5">www.welberg&amp;co.com</div>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="text-right text-[11px] text-slate-400 hidden sm:block">
              <div className="font-bold text-slate-200">Scan Executive Card</div>
              <div>Instant Portal &amp; Advisory Access</div>
            </div>
            <WelbergQR />
          </div>
        </div>
      </footer>
    </div>
  );
}import React from 'react';
import ReactDOM from 'react-dom/client';
import WelbergApp from '../app'; // adjust path if your entry file is at root: './app'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <WelbergApp />
  </React.StrictMode>
);
