"use client";

import React, { useState, useMemo } from "react";
import {
  BookOpen,
  Calendar,
  ExternalLink,
  Award,
  Globe,
  Search,
  CheckCircle2,
  ChevronDown,
  Sparkles,
  School,
  FlaskConical,
  Tv,
  FileText,
  Clock,
  MapPin,
  Tag,
} from "lucide-react";
import { COMPETITIVE_EXAMS_DATA, CompetitiveExam } from "@/data/competitiveExams";
import { StudentProfile } from "@/data/curriculumData";

interface SuggestedReferencesProps {
  currentBoard: string;
  activeProfile: StudentProfile | null;
}

export const SuggestedReferences: React.FC<SuggestedReferencesProps> = ({
  currentBoard,
  activeProfile,
}) => {
  const defaultClass = activeProfile?.studentClass || 9;
  const defaultSubject = (activeProfile?.preferredSubject || "Physics") as "Physics" | "Chemistry" | "Mathematics";

  const [selectedClass, setSelectedClass] = useState<number>(defaultClass);
  const [selectedSubject, setSelectedSubject] = useState<string>(defaultSubject);
  const [scopeFilter, setScopeFilter] = useState<string>("All");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [activeSubTab, setActiveSubTab] = useState<"gov" | "stem" | "youtube" | "research">("gov");

  // Filter competitive exams
  const filteredExams = useMemo(() => {
    return COMPETITIVE_EXAMS_DATA.filter((exam) => {
      // 1. Class filter
      if (!exam.classes.includes(selectedClass)) return false;

      // 2. Scope filter
      if (scopeFilter === "Nationwide" && !exam.scope.includes("Nationwide")) return false;
      if (scopeFilter === "Worldwide" && !exam.scope.includes("Worldwide")) return false;

      // 3. Subject filter
      if (selectedSubject !== "All") {
        const matchesPrimary = exam.subject.toLowerCase() === selectedSubject.toLowerCase();
        const matchesSecondary = exam.secondarySubjects?.some(
          (s) => s.toLowerCase() === selectedSubject.toLowerCase()
        );
        if (!matchesPrimary && !matchesSecondary) return false;
      }

      // 4. Search query
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchName = exam.name.toLowerCase().includes(q) || exam.shortName.toLowerCase().includes(q);
        const matchBody = exam.conductingBody.toLowerCase().includes(q);
        const matchSyllabus = exam.syllabus.toLowerCase().includes(q);
        if (!matchName && !matchBody && !matchSyllabus) return false;
      }

      return true;
    });
  }, [selectedClass, selectedSubject, scopeFilter, searchQuery]);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Header Card */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 p-6 md:p-8 rounded-3xl text-white border border-indigo-900/40 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Academic References & Competitive Horizon</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
              Suggested Study References & Competitive Exams
            </h1>
            <p className="text-slate-300 text-xs md:text-sm max-w-2xl leading-relaxed">
              Official national repositories, STEM simulations, verified YouTube channels, and premier nationwide & worldwide competitive examinations tailored for{" "}
              <strong className="text-amber-300 font-bold">Class {selectedClass}th • {selectedSubject}</strong>.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Verified Portals</span>
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-amber-400" />
              <span>Confirmed 2025–26 Dates</span>
            </span>
          </div>
        </div>
      </div>

      {/* Target Filtering Ribbon */}
      <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            1. Target Curriculum Class:
          </label>
          <select
            value={selectedClass}
            onChange={(e) => setSelectedClass(Number(e.target.value))}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value={8}>Class 8th (Middle Secondary)</option>
            <option value={9}>Class 9th (Secondary Foundation)</option>
            <option value={10}>Class 10th (Board & Olympiads)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            2. Target Subject:
          </label>
          <select
            value={selectedSubject}
            onChange={(e) => setSelectedSubject(e.target.value)}
            className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            <option value="Physics">Physics</option>
            <option value="Chemistry">Chemistry</option>
            <option value="Mathematics">Mathematics</option>
            <option value="All">All Subjects</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            3. Active Board Profile:
          </label>
          <div className="px-3 py-2 bg-indigo-50/70 border border-indigo-200 rounded-xl text-xs font-bold text-indigo-900 flex items-center justify-between">
            <span>{currentBoard}</span>
            <span className="text-[10px] bg-indigo-200 text-indigo-800 px-2 py-0.5 rounded-full font-mono">
              Auto-Synced
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 1: Suggested Academic Study References (4 Subtabs) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-black text-slate-900 flex items-center space-x-2">
            <School className="w-5 h-5 text-indigo-600" />
            <span>Authenticated Academic Study References</span>
          </h2>
          <span className="text-xs text-slate-500">Government portals, labs, and research</span>
        </div>

        {/* Sub-tab navigation */}
        <div className="flex flex-wrap gap-2 border-b border-slate-200 pb-2">
          <button
            onClick={() => setActiveSubTab("gov")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              activeSubTab === "gov"
                ? "bg-indigo-600 text-white shadow"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <School className="w-3.5 h-3.5" />
            <span>🏛️ Official Portals & Boards</span>
          </button>
          <button
            onClick={() => setActiveSubTab("stem")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              activeSubTab === "stem"
                ? "bg-indigo-600 text-white shadow"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            <span>🧪 Interactive STEM Labs</span>
          </button>
          <button
            onClick={() => setActiveSubTab("youtube")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              activeSubTab === "youtube"
                ? "bg-indigo-600 text-white shadow"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <Tv className="w-3.5 h-3.5" />
            <span>🎥 Verified YouTube Masterclasses</span>
          </button>
          <button
            onClick={() => setActiveSubTab("research")}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-1.5 ${
              activeSubTab === "research"
                ? "bg-indigo-600 text-white shadow"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>📑 Educational Research & Standards</span>
          </button>
        </div>

        {/* Tab 1 Content: Government & Board Portals */}
        {activeSubTab === "gov" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-slate-900">🌐 DIKSHA Portal (Govt. of India)</span>
                <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full">
                  Ministry of Education
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                National Digital Infrastructure for Knowledge Sharing. QR-code energized textbooks, question banks, and learning outcome assessments for CBSE, ICSE, and State Boards.
              </p>
              <a
                href="https://diksha.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200"
              >
                <span>Explore DIKSHA Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-slate-900">📖 NCERT Official & e-Pathshala</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  National Council
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Complete official digital textbooks (PDF & Flipbook), exemplar numerical problems, laboratory manuals, and teacher manuals for Classes 8, 9, and 10.
              </p>
              <div className="flex gap-2">
                <a
                  href="https://ncert.nic.in/textbook.php"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1 text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200"
                >
                  <span>NCERT Textbooks</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
                <a
                  href="https://epathshala.nic.in/"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center space-x-1 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200"
                >
                  <span>e-Pathshala App</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-slate-900">🏛️ CISCE Official Portal (ICSE)</span>
                <span className="text-[10px] bg-purple-100 text-purple-800 font-bold px-2 py-0.5 rounded-full">
                  CISCE Council
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Council for the Indian School Certificate Examinations official syllabi regulations, specimen question papers, marking keys, and pupil diagnostic performance analytics.
              </p>
              <a
                href="https://cisce.org/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200"
              >
                <span>Official CISCE Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-slate-900">📊 CBSE Academic Unit</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  CBSE Academic
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Central Board of Secondary Education question banks, curriculum circulars, competency-based question books, and marking rubrics for secondary classes.
              </p>
              <a
                href="https://cbseacademic.nic.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200"
              >
                <span>CBSE Academic Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Tab 2 Content: Interactive STEM Labs */}
        {activeSubTab === "stem" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-slate-900">⚡ PhET Interactive Simulations</span>
                <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                  Univ. of Colorado
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                World-renowned HTML5 interactive simulations for Physics, Chemistry, and Mathematics. Manipulate mass, acceleration, friction, atomic charges, and chemical equilibrium.
              </p>
              <a
                href="https://phet.colorado.edu/en/simulations/browse"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200"
              >
                <span>Launch PhET Simulations</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-slate-900">🔬 OLabs Online Labs (MeitY)</span>
                <span className="text-[10px] bg-blue-100 text-blue-800 font-bold px-2 py-0.5 rounded-full">
                  CDAC & Amrita
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Simulates CBSE curriculum school practicals with interactive apparatus, vernier calipers, titration burettes, and virtual chemical reagents.
              </p>
              <a
                href="http://www.olabs.edu.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200"
              >
                <span>Access OLabs India</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Tab 3 Content: YouTube Masterclasses */}
        {activeSubTab === "youtube" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-slate-900">▶️ Khan Academy India</span>
                <span className="text-[10px] bg-emerald-100 text-emerald-800 font-bold px-2 py-0.5 rounded-full">
                  100% Free Non-Profit
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Structured playlists aligned with CBSE and ICSE Classes 8, 9, and 10. Clear derivations of physics formulas, chemical reactions, and mathematical proofs.
              </p>
              <a
                href="https://www.youtube.com/@KhanAcademyIndia"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-red-600 hover:text-red-700 bg-red-50 px-3 py-1.5 rounded-lg border border-red-200"
              >
                <span>Watch Khan Academy India</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="font-extrabold text-sm text-slate-900">▶️ 3Blue1Brown & Veritasium</span>
                <span className="text-[10px] bg-amber-100 text-amber-800 font-bold px-2 py-0.5 rounded-full">
                  Visual Intuition
                </span>
              </div>
              <p className="text-xs text-slate-600 leading-relaxed">
                Visual mathematics and physics storytelling. Ideal for cultivating deep geometrical intuition and curious scientific thinking beyond textbooks.
              </p>
              <a
                href="https://www.youtube.com/@3blue1brown"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200"
              >
                <span>Explore 3Blue1Brown</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Tab 4 Content: Research Standards */}
        {activeSubTab === "research" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <span className="font-extrabold text-sm text-slate-900 block">
                📜 National Education Policy (NEP 2020) Assessment Paradigm
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                NEP 2020 mandates transforming assessment from rote memorization testing to competency-based evaluation, measuring conceptual clarity, higher-order critical thinking, and real-life problem solving.
              </p>
              <a
                href="https://www.education.gov.in/nep/about-nep"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-700 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-200"
              >
                <span>Read Official NEP 2020 Directive</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <span className="font-extrabold text-sm text-slate-900 block">
                🛡️ NITI Aayog Responsible AI & DPDP Act 2023 Principles
              </span>
              <p className="text-xs text-slate-600 leading-relaxed">
                National strategy guidelines for ethical AI in education: mandatory Teacher-in-the-Loop audit governance, algorithmic transparency, zero hallucination guardrails, and minor data protection.
              </p>
              <a
                href="https://www.niti.gov.in/responsible-ai"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 bg-indigo-50 px-3 py-1.5 rounded-lg border border-indigo-200"
              >
                <span>NITI Aayog Responsible AI</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}
      </div>

      {/* SECTION 2: Upcoming Subject-Wise Competitive Examinations (Nationwide & Worldwide) */}
      <div className="pt-6 border-t-2 border-slate-200 space-y-6">
        {/* Banner */}
        <div className="bg-gradient-to-r from-indigo-950 via-slate-900 to-blue-950 p-6 rounded-3xl text-white border border-indigo-800 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center space-x-2 text-amber-400 font-black text-xs uppercase tracking-wider">
              <Award className="w-4 h-4" />
              <span>National & Worldwide Competitions</span>
            </div>
            <h2 className="text-xl md:text-2xl font-black text-white" style={{ color: "#FFFFFF" }}>
              Upcoming Subject-Wise Competitive Examinations (Nationwide &amp; Worldwide)
            </h2>
            <p className="text-xs md:text-sm text-indigo-200 max-w-2xl">
              Authentic Olympiads and prestigious competitions for{" "}
              <strong className="text-amber-300">Class {selectedClass}th • {selectedSubject}</strong>. Verified schedules from official nodal agencies (IAPT, HBCSE, MTA, SOF, NCERT, MAA, SIMCC).
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-400/20 text-amber-300 border border-amber-400/30">
              📅 Clearly Marked Dates
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
              🏛️ 100% Authentic Portals
            </span>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-center gap-3">
          <div className="flex items-center space-x-2 w-full sm:w-auto">
            <Globe className="w-4 h-4 text-slate-500" />
            <select
              value={scopeFilter}
              onChange={(e) => setScopeFilter(e.target.value)}
              className="px-3 py-2 bg-white border border-slate-300 rounded-xl text-xs font-semibold text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              <option value="All">All Scopes (Nationwide & Worldwide)</option>
              <option value="Nationwide">🇮🇳 Nationwide (India)</option>
              <option value="Worldwide">🌐 Worldwide (Global)</option>
            </select>
          </div>

          <div className="relative flex-1 w-full">
            <Search className="w-4 h-4 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search exam by name (e.g., NSEJS, IOQM, SOF, AMC 10, VVM, SASMO)..."
              className="w-full pl-9 pr-4 py-2 bg-white border border-slate-300 rounded-xl text-xs font-medium text-slate-800 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <span className="text-xs text-slate-500 font-semibold shrink-0">
            {filteredExams.length} Exams Matching
          </span>
        </div>

        {/* Annual Timeline Roadmap Banner */}
        <div className="bg-white p-4 rounded-2xl border border-slate-200 shadow-sm space-y-3">
          <span className="text-xs font-bold text-slate-800 flex items-center space-x-1.5">
            <Calendar className="w-4 h-4 text-indigo-600" />
            <span>Annual Competitive Exam Roadmap at a Glance (Class {selectedClass}th):</span>
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 text-xs">
            <div className="bg-blue-50 border border-blue-200 p-3 rounded-xl">
              <span className="font-extrabold text-blue-900 block mb-1">❄️ Q1 (Jan – Mar)</span>
              <p className="text-blue-800 text-[11px] leading-relaxed">
                • <strong>AMC 8</strong> (Late Jan)<br />
                • <strong>Olympiad Level 2</strong> (Feb: SOF NSO/IMO)<br />
                • <strong>SASMO Registration</strong> (Closes Feb)
              </p>
            </div>
            <div className="bg-emerald-50 border border-emerald-200 p-3 rounded-xl">
              <span className="font-extrabold text-emerald-900 block mb-1">🌱 Q2 (Apr – Jun)</span>
              <p className="text-emerald-800 text-[11px] leading-relaxed">
                • <strong>SASMO Asian Olympiad</strong> (Early April)<br />
                • <strong>Aryabhata Competition</strong> (May)<br />
                • <strong>INSPIRE Awards MANAK</strong> Open
              </p>
            </div>
            <div className="bg-amber-50 border border-amber-200 p-3 rounded-xl">
              <span className="font-extrabold text-amber-900 block mb-1">☀️ Q3 (Jul – Sep)</span>
              <p className="text-amber-800 text-[11px] leading-relaxed">
                • <strong>IOQM / PRMO (Maths)</strong> Exam (Early Sep)<br />
                • <strong>NSEJS (Science)</strong> Registration (Aug–Sep)<br />
                • <strong>VVM & SOF</strong> School Enrolment
              </p>
            </div>
            <div className="bg-purple-50 border border-purple-200 p-3 rounded-xl">
              <span className="font-extrabold text-purple-900 block mb-1">🍂 Q4 (Oct – Dec)</span>
              <p className="text-purple-800 text-[11px] leading-relaxed">
                • <strong>VVM Exam</strong> (Oct)<br />
                • <strong>AMC 10 A & B</strong> (Nov)<br />
                • <strong>NSEJS National Exam</strong> (Late Nov)<br />
                • <strong>SOF Level 1</strong> (Oct/Nov/Dec)<br />
                • <strong>IJSO Global Final</strong> (Dec)
              </p>
            </div>
          </div>
        </div>

        {/* Exam Cards Grid */}
        <div className="space-y-4">
          {filteredExams.map((exam) => (
            <div
              key={exam.id}
              className="bg-white p-5 md:p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition space-y-4"
            >
              {/* Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-100 pb-3">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                    <span
                      className={`text-[10px] font-extrabold px-2.5 py-0.5 rounded-full ${
                        exam.scope.includes("Nationwide")
                          ? "bg-blue-100 text-blue-800 border border-blue-200"
                          : "bg-purple-100 text-purple-800 border border-purple-200"
                      }`}
                    >
                      {exam.scope.includes("Nationwide") ? "🇮🇳 Nationwide (India)" : "🌐 Worldwide (Global)"}
                    </span>
                    <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-800">
                      {exam.subject}
                    </span>
                    <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-50 text-slate-500">
                      Classes: {exam.classes.map((c) => `${c}th`).join(", ")}
                    </span>
                  </div>
                  <h3 className="text-base md:text-lg font-black text-slate-900 leading-snug">
                    {exam.name}
                  </h3>
                  <div className="text-xs text-slate-500 font-semibold">
                    🏛️ Conducting Authority: <strong className="text-slate-700">{exam.conductingBody}</strong>
                  </div>
                </div>

                <span className="text-[11px] font-bold px-3 py-1 rounded-xl bg-amber-50 text-amber-800 border border-amber-200 shrink-0 self-start sm:self-auto">
                  ⭐ {exam.importance}
                </span>
              </div>

              {/* PROMINENT EXAM DATE BANNER */}
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 border-2 border-amber-400 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-lg shrink-0 shadow">
                    <Calendar className="w-5 h-5 text-slate-950" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 block">
                      Confirmed Exam Date / Testing Window
                    </span>
                    <span className="text-sm md:text-base font-black text-white" style={{ color: "#FFFFFF" }}>
                      {exam.examDateDisplay}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-3 text-xs text-slate-200">
                  <div className="flex items-center space-x-1">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span><strong className="text-amber-300">Timing:</strong> {exam.examTiming}</span>
                  </div>
                  <div className="flex items-center space-x-1">
                    <Tag className="w-3.5 h-3.5 text-amber-400" />
                    <span><strong className="text-amber-300">Registration:</strong> {exam.registrationWindow}</span>
                  </div>
                </div>
              </div>

              {/* 2-Column Pattern & Syllabus Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="font-extrabold text-indigo-900 block text-xs">
                    📊 Exam Pattern & Format:
                  </span>
                  <p className="text-slate-700 leading-relaxed">
                    {exam.pattern}
                  </p>
                  <div className="text-[11px] text-slate-500 pt-1">
                    <strong>Mode:</strong> {exam.mode} • <strong>Fee:</strong> {exam.fee}
                  </div>
                </div>

                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="font-extrabold text-indigo-900 block text-xs">
                    🎯 Curriculum & Progression Pathway:
                  </span>
                  <p className="text-slate-700 leading-relaxed">
                    {exam.syllabus}
                  </p>
                  <div className="text-[11px] text-emerald-700 font-bold pt-1">
                    🚀 {exam.stageInfo}
                  </div>
                </div>
              </div>

              {/* Footer with Direct Official Link */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2 border-t border-slate-100">
                <span className="text-[11px] text-slate-500">
                  💡 <strong>EduAegis Practice Tip:</strong> Use the <strong>AI Tutor</strong> for foundational clarity and <strong>AI Grader</strong> for step-by-step numerical mastery.
                </span>

                <a
                  href={exam.officialUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center space-x-1.5 px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs transition shadow shrink-0"
                >
                  <span>Visit {exam.portalLabel}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          ))}

          {filteredExams.length === 0 && (
            <div className="p-8 text-center bg-slate-50 rounded-2xl border border-slate-200 text-slate-500 space-y-2">
              <p className="text-sm font-bold">No competitive exams found matching your current filter.</p>
              <p className="text-xs">Try selecting &quot;All Subjects&quot; or clearing your search term.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
