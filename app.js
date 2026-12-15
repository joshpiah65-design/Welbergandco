import React, { useState, useEffect, useMemo } from "react";
import {
  Building2,
  TrendingUp,
  Users,
  FileText,
  BarChart3,
  ShieldCheck,
  UserCheck,
  MessageSquare,
  LogOut,
  Plus,
  CheckCircle2,
  XCircle,
  Send,
  Sparkles,
  Lock,
  Globe,
  Phone,
  Mail,
  MapPin,
  Sliders,
  ArrowUpRight,
  AlertCircle
} from "lucide-react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  onAuthStateChanged
} from "firebase/auth";
import {
  doc,
  setDoc,
  getDoc,
  updateDoc,
  collection,
  addDoc,
  query,
  where,
  orderBy,
  onSnapshot,
  serverTimestamp
} from "firebase/firestore";
import { auth, db } from "./firebase";

const CONSULTANT_EMAIL = "joshpiah65@gmail.com";

const INITIAL_COMPANIES = [
  {
    id: "comp_nexit",
    name: "Nexit Construction Ltd",
    sector: "Civil Engineering & Real Estate",
    currency: "GHS",
    monthlyRevenue: 485000,
    operatingCosts: 312000,
    cashReserve: 920000,
    growthRate: 14.5,
    employees: [
      { id: "e1", name: "Kwame Mensah", role: "Site Lead Engineer", basicSalary: 11500 },
      { id: "e2", name: "Abena Osei", role: "Quantity Surveyor", basicSalary: 9200 },
      { id: "e3", name: "Kofi Boateng", role: "Procurement Officer", basicSalary: 6800 }
    ],
    capexProjects: [
      { id: "c1", title: "Excavator Fleet Expansion", cost: 340000, expectedAnnualReturn: 118000, status: "Active" },
      { id: "c2", title: "Solar Site Office Grid", cost: 85000, expectedAnnualReturn: 29000, status: "Proposed" }
    ]
  },
  {
    id: "comp_welberg_ventures",
    name: "Welberg Agro-Processing",
    sector: "Agribusiness & Export",
    currency: "GHS",
    monthlyRevenue: 310000,
    operatingCosts: 198000,
    cashReserve: 540000,
    growthRate: 18.2,
    employees: [
      { id: "e4", name: "Efua Darko", role: "Plant Operations Manager", basicSalary: 10400 },
      { id: "e5", name: "Yaw Asante", role: "Export Logistics Lead", basicSalary: 7900 }
    ],
    capexProjects: [
      { id: "c3", title: "Cold Storage Facility Phase II", cost: 220000, expectedAnnualReturn: 84000, status: "Active" }
    ]
  }
];

function BrandLogo({ size = "md" }) {
  const dim = size === "lg" ? 48 : 36;
  return (
    <div className="flex items-center gap-3 select-none">
      <div
        style={{ width: dim, height: dim }}
        className="rounded-xl bg-gradient-to-br from-cyan-400 via-sky-500 to-blue-700 p-[2px] shadow-lg shadow-cyan-500/20"
      >
        <div className="w-full h-full rounded-[10px] bg-[#060D1F] flex items-center justify-center">
          <svg viewBox="0 0 36 36" className="w-6 h-6 text-cyan-400" fill="none">
            <path
              d="M18 4L6 13L11 15L18 10L25 15L30 13L18 4Z"
              fill="currentColor"
              fillOpacity="0.9"
            />
            <path
              d="M9 17L18 31L27 17L21 19L18 24L15 19L9 17Z"
              stroke="currentColor"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
          </svg>
        </div>
      </div>
      <div>
        <div className="flex items-center gap-1.5">
          <span className="font-bold tracking-tight text-white text-lg">
            WELBERG <span className="text-cyan-400">&amp; CO.</span>
          </span>
        </div>
        <p className="text-[10px] uppercase tracking-[0.22em] text-cyan-300/80 font-medium">
          Analysis. Solutions. Growth
        </p>
      </div>
    </div>
  );
}

function calculateGhanaPayroll(basicSalary) {
  const ssnitEmployee = basicSalary * 0.055;
  const ssnitEmployer = basicSalary * 0.13;
  const taxable = Math.max(0, basicSalary - ssnitEmployee);

  let tax = 0;
  let rem = taxable;
  const bands = [
    { limit: 490, rate: 0 },
    { limit: 110, rate: 0.05 },
    { limit: 130, rate: 0.10 },
    { limit: 3166.67, rate: 0.175 },
    { limit: 16000, rate: 0.25 },
    { limit: Infinity, rate: 0.30 }
  ];

  for (const band of bands) {
    if (rem <= 0) break;
    const chunk = Math.min(rem, band.limit);
    tax += chunk * band.rate;
    rem -= chunk;
  }

  const netPay = basicSalary - ssnitEmployee - tax;
  return { ssnitEmployee, ssnitEmployer, paye: tax, netPay };
}

export default function App() {
  const [authReady, setAuthReady] = useState(false);
  const [currentUser, setCurrentUser] = useState(null);
  const [userRole, setUserRole] = useState(null);
  const [clientProfile, setClientProfile] = useState(null);

  const [gateMode, setGateMode] = useState("login");
  const [authEmail, setAuthEmail] = useState("");
  const [authPassword, setAuthPassword] = useState("");
  const [authFullName, setAuthFullName] = useState("");
  const [authCompanyName, setAuthCompanyName] = useState("");
  const [authError, setAuthError] = useState("");
  const [authNotice, setAuthNotice] = useState("");
  const [authLoading, setAuthLoading] = useState(false);

  const [activeTab, setActiveTab] = useState("workspaces");
  const [companies, setCompanies] = useState(INITIAL_COMPANIES);
  const [selectedCompanyId, setSelectedCompanyId] = useState(INITIAL_COMPANIES[0].id);

  const [showNewCompany, setShowNewCompany] = useState(false);
  const [newCompName, setNewCompName] = useState("");
  const [newCompSector, setNewCompSector] = useState("");
  const [newCompRev, setNewCompRev] = useState("250000");
  const [newCompCost, setNewCompCost] = useState("160000");

  const [inflationShock, setInflationShock] = useState(18);
  const [fxRateGhsUsd, setFxRateGhsUsd] = useState(15.4);
  const [interestRate, setInterestRate] = useState(27);
  const [demandShift, setDemandShift] = useState(6);

  const [empName, setEmpName] = useState("");
  const [empRole, setEmpRole] = useState("");
  const [empSalary, setEmpSalary] = useState("");

  const [capexTitle, setCapexTitle] = useState("");
  const [capexCost, setCapexCost] = useState("");
  const [capexReturn, setCapexReturn] = useState("");

  const [memoAudience, setMemoAudience] = useState("Board of Directors");
  const [memoObjective, setMemoObjective] = useState("Q1 Margin Expansion & Capital Allocation");
  const [memoDraft, setMemoDraft] = useState("");

  const [clientAccounts, setClientAccounts] = useState([]);
  const [chatMessages, setChatMessages] = useState([]);
  const [chatInput, setChatInput] = useState("");
  const [attachKpi, setAttachKpi] = useState(false);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (user) => {
      if (!user) {
        setCurrentUser(null);
        setUserRole(null);
        setClientProfile(null);
        setAuthReady(true);
        return;
      }

      if (user.email?.toLowerCase() === CONSULTANT_EMAIL) {
        setCurrentUser(user);
        setUserRole("consultant");
        setClientProfile(null);
        setAuthReady(true);
        return;
