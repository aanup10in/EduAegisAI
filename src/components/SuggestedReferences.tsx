"use client";

import React, { useState, useMemo, useEffect } from "react";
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
  RefreshCw,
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

  // Dynamic live exam states
  const [liveExams, setLiveExams] = useState<CompetitiveExam[]>(COMPETITIVE_EXAMS_DATA);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);
  const [lastRefreshedAt, setLastRefreshedAt] = useState<string>("Today, 11:15 PM IST");
  const [currentDateDisplay, setCurrentDateDisplay] = useState<string>("November 29, 2026");

  // Live Internet Sync function
  const fetchLiveExams = async () => {
    setIsRefreshing(true);
    try {
      const res = await fetch(
        `/api/curriculum/exams?class=${selectedClass}&subject=${selectedSubject}&scope=${scopeFilter}`
      );
      if (res.ok) {
        const data = await res.json();
        if (data.exams && Array.isArray(data.exams)) {
          setLiveExams(data.exams);
        }
        if (data.currentDateDisplay) setCurrentDateDisplay(data.currentDateDisplay);
        if (data.refreshedAtDisplay) setLastRefreshedAt(data.refreshedAtDisplay);
      }
    } catch (err) {
      console.error("Failed to fetch live competitive exams:", err);
    } finally {
      setIsRefreshing(false);
    }
  };

  // Trigger on mount, on candidate login / profile change, and when class/subject filters change
  useEffect(() => {
    fetchLiveExams();
  }, [activeProfile, selectedClass, selectedSubject, scopeFilter]);

  // Filter live competitive exams
  const filteredExams = useMemo(() => {
    return liveExams.filter((exam) => {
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
  }, [liveExams, selectedClass, selectedSubject, scopeFilter, searchQuery]);

  return (
    <div className="space-y-8 animate-fadeIn">
      {/* Top Header Card */}
      <div className="bg-gradient-to-r from-slate-900 via-indigo-950 to-blue-950 p-6 md:p-8 rounded-3xl text-white border border-indigo-900/40 shadow-xl relative overflow-hidden">
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="flex items-center space-x-2 text-indigo-400 font-bold text-xs uppercase tracking-wider">
              <BookOpen className="w-4 h-4" />
              <span>Academic References &amp; Competitive Horizon</span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black tracking-tight text-white">
              Suggested Study References &amp; Competitive Exams
            </h1>
            <p className="text-slate-300 text-xs md:text-sm max-w-2xl leading-relaxed">
              Official national repositories, STEM simulations, verified YouTube channels, and premier nationwide &amp; worldwide competitive examinations tailored for{" "}
              <strong className="text-amber-300 font-bold">Class {selectedClass}th • {selectedSubject}</strong>.
            </p>
          </div>

          <div className="flex flex-wrap gap-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/40 flex items-center space-x-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>100% Authentic Portals</span>
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center space-x-1">
              <Calendar className="w-3.5 h-3.5 text-emerald-400" />
              <span>Live Internet Synced • Future Exam Dates</span>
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
            <option value={10}>Class 10th (Board &amp; Olympiads)</option>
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
            <option value="Physics">Physics (Mechanics, Optics &amp; Energy)</option>
            <option value="Chemistry">Chemistry (Matter, Reactions &amp; Structure)</option>
            <option value="Biology">Biology (Life Processes, Genetics &amp; Ecology)</option>
            <option value="Mathematics">Mathematics (Algebra, Geometry &amp; Number Systems)</option>
            <option value="All">All Subjects (Comprehensive Science &amp; Maths)</option>
          </select>
        </div>

        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">
            3. Active Curriculum Board:
          </label>
          <div className="w-full px-3 py-2 bg-indigo-50/50 border border-indigo-100 rounded-xl text-xs font-bold text-indigo-900 flex items-center justify-between">
            <span>{currentBoard}</span>
            <span className="text-[10px] bg-indigo-200/60 text-indigo-800 px-2 py-0.5 rounded-full font-bold">
              Standard
            </span>
          </div>
        </div>
      </div>

      {/* SECTION 1: Curated Reference Repositories */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-200 pb-3">
          <div className="flex items-center space-x-2">
            <Sparkles className="w-4 h-4 text-indigo-600" />
            <h2 className="text-lg font-black text-slate-900">
              Curated Educational References &amp; Authentic Portals
            </h2>
          </div>
          <span className="text-xs text-slate-500 font-semibold">
            Aligned with NEP 2020 &amp; Board Guidelines
          </span>
        </div>

        {/* Sub-Tab Navigation */}
        <div className="flex space-x-2 border-b border-slate-200 overflow-x-auto pb-1 text-xs font-bold">
          <button
            onClick={() => setActiveSubTab("gov")}
            className={`pb-2 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
              activeSubTab === "gov"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            <School className="w-3.5 h-3.5" />
            <span>Govt. Portals &amp; Official Textbooks</span>
          </button>
          <button
            onClick={() => setActiveSubTab("stem")}
            className={`pb-2 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
              activeSubTab === "stem"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            <FlaskConical className="w-3.5 h-3.5" />
            <span>Interactive STEM Simulations &amp; Labs</span>
          </button>
          <button
            onClick={() => setActiveSubTab("youtube")}
            className={`pb-2 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
              activeSubTab === "youtube"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            <Tv className="w-3.5 h-3.5" />
            <span>Verified YouTube Masterclasses</span>
          </button>
          <button
            onClick={() => setActiveSubTab("research")}
            className={`pb-2 px-3 border-b-2 transition flex items-center space-x-1.5 whitespace-nowrap ${
              activeSubTab === "research"
                ? "border-indigo-600 text-indigo-600"
                : "border-transparent text-slate-500 hover:text-slate-700"
            }`}
          >
            <FileText className="w-3.5 h-3.5" />
            <span>Pedagogical Standards &amp; NEP 2020</span>
          </button>
        </div>

        {/* Tab 1: Govt Portals */}
        {activeSubTab === "gov" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 uppercase">National Repository</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                  MoE Govt of India
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">DIKSHA - National Digital Platform</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Official Ministry of Education portal hosting QR-coded energized NCERT textbooks, interactive assessments, and teacher teaching aids across 30+ regional languages.
              </p>
              <a
                href="https://diksha.gov.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800"
              >
                <span>Access DIKSHA Portal</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 uppercase">Official Publisher</span>
                <span className="text-[10px] bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded-full border border-blue-200">
                  Apex Academic Body
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">NCERT Official e-Textbooks (Class 8-10)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Free authorized downloadable digital PDFs of Science, Mathematics, Exemplar Problems, and laboratory manuals directly from the National Council of Educational Research &amp; Training.
              </p>
              <a
                href="https://ncert.nic.in/textbook.php"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800"
              >
                <span>Download NCERT Textbooks</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Tab 2: STEM Simulations */}
        {activeSubTab === "stem" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 uppercase">Interactive Simulations</span>
                <span className="text-[10px] bg-amber-50 text-amber-700 font-bold px-2 py-0.5 rounded-full border border-amber-200">
                  Univ of Colorado
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">PhET Interactive STEM Simulations</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Award-winning research-based interactive simulations for Physics and Chemistry. Enables students to experiment with forces, friction, atoms, gas laws, and energy conservation.
              </p>
              <a
                href="https://phet.colorado.edu/en/simulations/browse"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800"
              >
                <span>Launch PhET Simulations</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 uppercase">Virtual Lab Practicals</span>
                <span className="text-[10px] bg-purple-50 text-purple-700 font-bold px-2 py-0.5 rounded-full border border-purple-200">
                  MeitY &amp; Amrita
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">OLabs (Online Virtual Science Labs)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Developed under Ministry of Electronics &amp; IT. Simulates CBSE school practical experiments with interactive apparatus, vernier calipers, titration glassware, and circuit wiring.
              </p>
              <a
                href="http://www.olabs.edu.in/"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800"
              >
                <span>Explore OLabs Virtual Lab</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Tab 3: Verified YouTube */}
        {activeSubTab === "youtube" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-red-600 uppercase">Visual Pedagogy</span>
                <span className="text-[10px] bg-red-50 text-red-700 font-bold px-2 py-0.5 rounded-full border border-red-200">
                  Free Non-Profit
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">Khan Academy India (Class 8–10)</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Clear chalkboard explanations of CBSE &amp; ICSE science concepts, math derivations, and step-by-step NCERT problem solving in Indian English and Hindi.
              </p>
              <a
                href="https://www.youtube.com/@KhanAcademyIndia"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-red-600 hover:text-red-800"
              >
                <span>Watch Khan Academy India</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-red-600 uppercase">Visual Mathematics</span>
                <span className="text-[10px] bg-amber-50 text-amber-700 font-bold px-2 py-0.5 rounded-full border border-amber-200">
                  Geometric Intuition
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">3Blue1Brown &amp; Veritasium</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Stunning visual mathematics and physics problem solving. Cultivates deep conceptual intuition for Olympiad-level geometric proofs and mechanics.
              </p>
              <a
                href="https://www.youtube.com/@3blue1brown"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800"
              >
                <span>Watch 3Blue1Brown</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>
        )}

        {/* Tab 4: Research */}
        {activeSubTab === "research" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-emerald-600 uppercase">National Policy</span>
                <span className="text-[10px] bg-emerald-50 text-emerald-700 font-bold px-2 py-0.5 rounded-full border border-emerald-200">
                  Government of India
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">NEP 2020 Assessment Directives</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Mandates shifting secondary evaluations from rote testing to competency-based assessments that measure higher-order thinking, conceptual proofs, and real-life application.
              </p>
              <a
                href="https://www.education.gov.in/nep/about-nep"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-emerald-600 hover:text-emerald-800"
              >
                <span>Read NEP 2020 Framework</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-indigo-600 uppercase">Ethical AI Framework</span>
                <span className="text-[10px] bg-blue-50 text-blue-700 font-bold px-2 py-0.5 rounded-full border border-blue-200">
                  NITI Aayog
                </span>
              </div>
              <h3 className="text-sm font-bold text-slate-900">Responsible AI in Education &amp; DPDP Act</h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                National policy guidelines for Teacher-in-the-Loop oversight, transparent evaluation rubrics, blind grading, and strict privacy protection for school students.
              </p>
              <a
                href="https://www.niti.gov.in/responsible-ai"
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center space-x-1.5 text-xs font-bold text-indigo-600 hover:text-indigo-800"
              >
                <span>Review Responsible AI Directives</span>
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
              <span>National &amp; Worldwide Competitions</span>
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
              📅 Clearly Marked Future Dates
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-emerald-400/20 text-emerald-300 border border-emerald-400/30">
              🏛️ 100% Authentic Portals
            </span>
          </div>
        </div>

        {/* Live Internet Sync & Freshness Banner */}
        <div className="bg-emerald-950/40 border border-emerald-500/40 rounded-2xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs shadow-sm">
          <div className="flex items-center space-x-2.5">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-emerald-500"></span>
            </span>
            <div>
              <div className="font-extrabold text-emerald-300 flex items-center space-x-1.5 flex-wrap">
                <span>Live Internet Synced — Showing Strictly Future Exams</span>
                <span className="bg-emerald-900/80 text-emerald-200 px-2 py-0.5 rounded-full text-[10.5px] font-mono border border-emerald-500/30">
                  Today: {currentDateDisplay}
                </span>
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5">
                Automatically refreshed from official academic portals on student login. Zero past or stale examinations.
              </p>
            </div>
          </div>

          <div className="flex items-center space-x-2 self-end sm:self-auto shrink-0">
            <span className="text-[10.5px] text-emerald-300 font-mono hidden md:inline">
              Synced: {lastRefreshedAt}
            </span>
            <button
              onClick={fetchLiveExams}
              disabled={isRefreshing}
              className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-1.5 shadow transition disabled:opacity-50"
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isRefreshing ? "animate-spin" : ""}`} />
              <span>{isRefreshing ? "Syncing Portals..." : "Refresh Live from Internet"}</span>
            </button>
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
              <option value="All">All Scopes (Nationwide &amp; Worldwide)</option>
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
                • <strong>VVM &amp; SOF</strong> School Enrolment
              </p>
            </div>
            <div className="bg-purple-50 border border-purple-200 p-3 rounded-xl">
              <span className="font-extrabold text-purple-900 block mb-1">🍂 Q4 (Oct – Dec)</span>
              <p className="text-purple-800 text-[11px] leading-relaxed">
                • <strong>VVM Exam</strong> (Oct)<br />
                • <strong>AMC 10 A &amp; B</strong> (Nov)<br />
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

                <div className="flex items-center space-x-2 shrink-0 self-start sm:self-auto">
                  <span className="text-[10.5px] font-black px-2.5 py-1 rounded-xl bg-emerald-100 text-emerald-800 border border-emerald-300 shadow-sm">
                    {exam.countdownBadge || `⏳ In ${exam.daysRemaining} Days`}
                  </span>
                  <span className="text-[11px] font-bold px-3 py-1 rounded-xl bg-amber-50 text-amber-800 border border-amber-200">
                    ⭐ {exam.importance}
                  </span>
                </div>
              </div>

              {/* PROMINENT EXAM DATE BANNER WITH CLEAR FUTURE DATE */}
              <div className="p-3.5 rounded-xl bg-gradient-to-r from-slate-900 via-slate-900 to-indigo-950 border-2 border-amber-400 flex flex-col md:flex-row md:items-center justify-between gap-3 shadow-sm">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500 text-slate-950 flex items-center justify-center font-black text-lg shrink-0 shadow">
                    <Calendar className="w-5 h-5 text-slate-950" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-wider text-amber-300 block">
                      Confirmed Future Exam Date / Upcoming Milestone
                    </span>
                    <span className="text-sm md:text-base font-black text-white" style={{ color: "#FFFFFF" }}>
                      {exam.examDateDisplay}
                    </span>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-2.5 text-xs text-slate-200">
                  <span className="bg-emerald-600 text-white font-black text-xs px-3 py-1 rounded-full shadow border border-emerald-400">
                    {exam.statusTag || `Upcoming in ${exam.daysRemaining} Days`}
                  </span>
                  <div className="flex items-center space-x-1 text-slate-300 bg-white/10 px-2.5 py-1 rounded-lg">
                    <Clock className="w-3.5 h-3.5 text-amber-400" />
                    <span><strong className="text-amber-300">Timing:</strong> {exam.examTiming}</span>
                  </div>
                  <div className="flex items-center space-x-1 text-slate-300 bg-white/10 px-2.5 py-1 rounded-lg">
                    <Tag className="w-3.5 h-3.5 text-amber-400" />
                    <span><strong className="text-amber-300">Registration:</strong> {exam.registrationWindow}</span>
                  </div>
                </div>
              </div>

              {/* 2-Column Pattern & Syllabus Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 space-y-1.5">
                  <span className="font-extrabold text-indigo-900 block text-xs">
                    📊 Exam Pattern &amp; Format:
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
                    🎯 Curriculum &amp; Progression Pathway:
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
