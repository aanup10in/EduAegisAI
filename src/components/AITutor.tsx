"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  BookOpen,
  Volume2,
  VolumeX,
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  Video,
  Upload,
  ArrowRight,
  CheckCircle,
  AlertCircle,
  ExternalLink,
  ChevronRight,
  Layers,
  HelpCircle,
  FileText,
  Search,
  GraduationCap,
  Atom,
  FlaskConical,
  Calculator,
  Gamepad2,
  Trophy,
  Flame,
  Wind,
  Zap
} from "lucide-react";
import { CURRICULUM_DATA, AVAILABLE_BOARDS, Subject, Chapter, ConceptDetail } from "@/lib/curriculum";

// Interactive Concept Game Arcade Component (Gamified Concept Mastery)
interface ConceptGameProps {
  topic: string;
  subject?: string;
}

const InteractiveConceptGame: React.FC<ConceptGameProps> = ({ topic, subject = "" }) => {
  const topLower = topic.toLowerCase();
  const subLower = subject.toLowerCase();

  const getInitialGame = () => {
    if (topLower.includes("evaporat") || topLower.includes("matter")) return "latent_heat";
    if (topLower.includes("atom") || topLower.includes("bohr") || topLower.includes("rutherford")) return "bohr_atom";
    if (
      topLower.includes("rational") ||
      topLower.includes("irrational") ||
      topLower.includes("linear") ||
      topLower.includes("equation") ||
      topLower.includes("coordinate") ||
      topLower.includes("number") ||
      subLower.includes("math")
    ) {
      return "rational_sort";
    }
    return "newton_dock";
  };

  const [activeGame, setActiveGame] = useState<"newton_dock" | "latent_heat" | "bohr_atom" | "rational_sort">(getInitialGame);

  useEffect(() => {
    setActiveGame(getInitialGame());
  }, [topic, subject]);

  // ==========================================
  // GAME 1: NEWTON'S FORCE DOCKING CHALLENGE (F = ma)
  // ==========================================
  const [newtonDist, setNewtonDist] = useState(300); // meters
  const [newtonVel, setNewtonVel] = useState(0); // m/s
  const [newtonMass, setNewtonMass] = useState(5); // kg
  const [newtonForce, setNewtonForce] = useState(0); // N
  const [newtonFuel, setNewtonFuel] = useState(100); // %
  const [newtonScore, setNewtonScore] = useState(0);
  const [newtonStreak, setNewtonStreak] = useState(0);
  const [newtonStatus, setNewtonStatus] = useState<"ready" | "flying" | "docked_perfect" | "docked_slow" | "crashed">("ready");
  const [newtonFeedback, setNewtonFeedback] = useState("Target: Dock probe at 0m. Safe docking speed: 15 - 45 m/s. Accelerate then brake!");

  useEffect(() => {
    if (newtonStatus !== "flying") return;
    const interval = setInterval(() => {
      setNewtonDist((prevDist) => {
        const nextDist = prevDist - newtonVel * 0.12;
        if (nextDist <= 0) {
          if (newtonVel >= 15 && newtonVel <= 45) {
            setNewtonStatus("docked_perfect");
            setNewtonScore((s) => s + 100 * (newtonStreak + 1));
            setNewtonStreak((st) => st + 1);
            setNewtonFeedback(`🎉 PERFECT DOCK! Velocity v = ${newtonVel.toFixed(1)} m/s (safe window: 15-45 m/s). F = ma applied flawlessly! +100 PTS`);
          } else if (newtonVel > 45) {
            setNewtonStatus("crashed");
            setNewtonStreak(0);
            setNewtonFeedback(`💥 CRASH! Docked at ${newtonVel.toFixed(1)} m/s (>45 m/s max safe limit). Apply retro braking thrusters earlier!`);
          } else {
            setNewtonStatus("docked_slow");
            setNewtonScore((s) => s + 40);
            setNewtonFeedback(`✓ Slow Landing: v = ${newtonVel.toFixed(1)} m/s. Probe docked safely but took extra time.`);
          }
          return 0;
        }
        return nextDist;
      });
    }, 100);
    return () => clearInterval(interval);
  }, [newtonStatus, newtonVel, newtonStreak]);

  const applyNewtonThrust = (forceVal: number) => {
    if (newtonFuel <= 0 || newtonStatus === "docked_perfect" || newtonStatus === "docked_slow" || newtonStatus === "crashed") return;
    const accel = forceVal / newtonMass;
    setNewtonVel((v) => Math.max(0, +(v + accel * 0.4).toFixed(1)));
    setNewtonForce(forceVal);
    setNewtonFuel((f) => Math.max(0, f - 4));
    if (newtonStatus === "ready") setNewtonStatus("flying");
  };

  const resetNewtonGame = () => {
    setNewtonDist(300);
    setNewtonVel(0);
    setNewtonForce(0);
    setNewtonFuel(100);
    setNewtonStatus("ready");
    setNewtonFeedback("Mission Reset: Apply forward thrust (F > 0) to accelerate and retro thruster (F < 0) to decelerate.");
  };

  // ==========================================
  // GAME 2: MOLECULAR LATENT HEAT ESCAPE (Q = m · Lv)
  // ==========================================
  const [potTemp, setPotTemp] = useState(42); // °C
  const [evapCount, setEvapCount] = useState(0);
  const [latentHeatJ, setLatentHeatJ] = useState(0); // Joules
  const [evapScore, setEvapScore] = useState(0);
  const [evapFeedback, setEvapFeedback] = useState("Click hot bouncing molecules or fan the breeze to evaporate them and cool the pot below 28°C!");

  const canvasEvapRef = useRef<HTMLCanvasElement | null>(null);
  const moleculesRef = useRef<Array<{ x: number; y: number; vx: number; vy: number; r: number; energy: number }>>([]);

  useEffect(() => {
    const mols = [];
    for (let i = 0; i < 22; i++) {
      mols.push({
        x: 35 + Math.random() * 180,
        y: 45 + Math.random() * 95,
        vx: (Math.random() - 0.5) * 2.8,
        vy: (Math.random() - 0.5) * 2.8,
        r: 6,
        energy: Math.random() > 0.6 ? 2 : 1,
      });
    }
    moleculesRef.current = mols;
  }, []);

  useEffect(() => {
    const canvas = canvasEvapRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;

    const render = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Draw clay pot beaker
      ctx.strokeStyle = "#EA580C";
      ctx.lineWidth = 3;
      ctx.fillStyle = "rgba(186, 230, 253, 0.22)";
      ctx.beginPath();
      ctx.moveTo(35, 25);
      ctx.bezierCurveTo(20, 85, 30, 140, 60, 150);
      ctx.lineTo(200, 150);
      ctx.bezierCurveTo(230, 140, 240, 85, 225, 25);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();

      // Water surface
      ctx.strokeStyle = "#38BDF8";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(32, 40);
      ctx.lineTo(228, 40);
      ctx.stroke();

      // Pores label
      ctx.fillStyle = "#94A3B8";
      ctx.font = "9px sans-serif";
      ctx.fillText("Porous Wall", 4, 100);

      // Render molecules
      const speedMult = Math.max(0.4, (potTemp - 20) / 22);
      moleculesRef.current.forEach((m) => {
        m.x += m.vx * speedMult;
        m.y += m.vy * speedMult;

        if (m.x < 38 || m.x > 222) m.vx *= -1;
        if (m.y < 42 || m.y > 144) m.vy *= -1;

        ctx.fillStyle = m.energy === 2 ? "#F59E0B" : "#38BDF8";
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.strokeStyle = m.energy === 2 ? "#FEF08A" : "#BAE6FD";
        ctx.lineWidth = 1.2;
        ctx.stroke();
      });

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [potTemp]);

  const triggerEvaporation = (bonusCount = 1) => {
    if (potTemp <= 24) return;
    const nextTemp = Math.max(24, +(potTemp - 0.7 * bonusCount).toFixed(1));
    setPotTemp(nextTemp);
    setEvapCount((c) => c + bonusCount);
    setLatentHeatJ((j) => j + 2260 * bonusCount);
    setEvapScore((s) => s + 25 * bonusCount);

    if (nextTemp <= 28) {
      setEvapFeedback(`🎉 NATURAL COOLING SUCCESS! Pot cooled to ${nextTemp}°C! Latent Heat Q = m · Lv removed from the water!`);
    } else {
      setEvapFeedback(`💨 Evaporated ${bonusCount} high-KE molecule(s)! Drew ${2260 * bonusCount} J latent heat. Pot cooled to ${nextTemp}°C.`);
    }
  };

  const resetEvapGame = () => {
    setPotTemp(42);
    setEvapCount(0);
    setLatentHeatJ(0);
    setEvapFeedback("Game Reset: Evaporate high-kinetic energy water molecules to cool the pot down to 28°C!");
  };

  // ==========================================
  // GAME 3: BOHR ATOMIC SHELL BUILDER (2n²)
  // ==========================================
  const ELEMENTS = [
    { name: "Carbon (C)", Z: 6, k: 2, l: 4, m: 0, desc: "Valence 4 • Forms 4 covalent bonds" },
    { name: "Nitrogen (N)", Z: 7, k: 2, l: 5, m: 0, desc: "Valence 3 • Diatomic gas (N₂)" },
    { name: "Oxygen (O)", Z: 8, k: 2, l: 6, m: 0, desc: "Valence 2 • Essential for combustion & respiration" },
    { name: "Neon (Ne)", Z: 10, k: 2, l: 8, m: 0, desc: "Valence 0 • Completely stable inert octet!" },
    { name: "Sodium (Na)", Z: 11, k: 2, l: 8, m: 1, desc: "Valence 1 • Readily loses 1e⁻ to form Na⁺" },
  ];

  const [elIdx, setElIdx] = useState(0);
  const activeEl = ELEMENTS[elIdx];
  const [userK, setUserK] = useState(0);
  const [userL, setUserL] = useState(0);
  const [userM, setUserM] = useState(0);
  const [bohrScore, setBohrScore] = useState(0);
  const [bohrFeedback, setBohrFeedback] = useState("Target: Add electrons to fill K-Shell (max 2), L-Shell (max 8), and M-Shell (max 18) following the 2n² rule!");

  const totalUserElectrons = userK + userL + userM;

  const addElectron = () => {
    if (userK < 2) {
      setUserK((k) => k + 1);
      setBohrFeedback("Added e⁻ to K-Shell (n=1, capacity: 2).");
    } else if (userL < 8) {
      setUserL((l) => l + 1);
      setBohrFeedback("K-Shell full! Added e⁻ to L-Shell (n=2, capacity: 8).");
    } else if (userM < 18) {
      setUserM((m) => m + 1);
      setBohrFeedback("L-Shell full! Added e⁻ to M-Shell (n=3, capacity: 18).");
    } else {
      setBohrFeedback("All available shell capacities full!");
    }
  };

  const removeElectron = () => {
    if (userM > 0) {
      setUserM((m) => m - 1);
    } else if (userL > 0) {
      setUserL((l) => l - 1);
    } else if (userK > 0) {
      setUserK((k) => k - 1);
    }
  };

  const autoBuildElement = () => {
    setUserK(activeEl.k);
    setUserL(activeEl.l);
    setUserM(activeEl.m);
    setBohrScore((s) => s + 50);
    setBohrFeedback(`🎉 Correct neutral atom built for ${activeEl.name}! Configuration: (${activeEl.k}, ${activeEl.l}${activeEl.m > 0 ? `, ${activeEl.m}` : ""}).`);
  };

  const isBohrCorrect = userK === activeEl.k && userL === activeEl.l && userM === activeEl.m;

  // ==========================================
  // GAME 4: RATIONAL VS IRRATIONAL SPEED SORT
  // ==========================================
  const MATH_ITEMS = [
    { num: "√2", type: "irrational", exp: "Non-terminating, non-recurring decimal (1.41421356...)" },
    { num: "3/5", type: "rational", exp: "Expressed in p/q form (p=3, q=5, q≠0) = 0.6" },
    { num: "0.333...", type: "rational", exp: "Recurring decimal can be converted to 1/3 (p/q form)" },
    { num: "π", type: "irrational", exp: "Circumference / Diameter = 3.14159... transcendental irrational" },
    { num: "√16", type: "rational", exp: "Perfect square √16 = 4 = 4/1, integer rational" },
    { num: "-0.75", type: "rational", exp: "Terminating decimal = -3/4 (p/q form)" },
    { num: "√7", type: "irrational", exp: "Square root of non-perfect square is always irrational" },
    { num: "0", type: "rational", exp: "Zero can be written as 0/1 (p=0, q=1, q≠0), rational!" },
    { num: "22/7", type: "rational", exp: "Explicit fraction p=22, q=7 (rational approximation of π)" },
    { num: "√3 + 2", type: "irrational", exp: "Sum of rational and irrational is always irrational" },
  ];

  const [mathIdx, setMathIdx] = useState(0);
  const currentMathItem = MATH_ITEMS[mathIdx];
  const [mathScore, setMathScore] = useState(0);
  const [mathStreak, setMathStreak] = useState(0);
  const [mathResult, setMathResult] = useState<{ isCorrect: boolean; exp: string } | null>(null);

  const handleMathSort = (selectedType: "rational" | "irrational") => {
    const isCorrect = selectedType === currentMathItem.type;
    if (isCorrect) {
      setMathScore((s) => s + 20 * (mathStreak + 1));
      setMathStreak((st) => st + 1);
      setMathResult({ isCorrect: true, exp: `✓ Correct! ${currentMathItem.num} is ${currentMathItem.type.toUpperCase()}: ${currentMathItem.exp}` });
    } else {
      setMathStreak(0);
      setMathResult({ isCorrect: false, exp: `✗ Incorrect! ${currentMathItem.num} is actually ${currentMathItem.type.toUpperCase()}: ${currentMathItem.exp}` });
    }
  };

  const nextMathItem = () => {
    setMathResult(null);
    setMathIdx((i) => (i + 1) % MATH_ITEMS.length);
  };

  return (
    <div className="space-y-3 bg-slate-950 p-3.5 rounded-2xl border border-slate-800 text-slate-100">
      {/* Game Selector Bar & Score */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex flex-wrap gap-1.5">
          <button
            onClick={() => setActiveGame("newton_dock")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
              activeGame === "newton_dock" ? "bg-sky-600 text-white shadow" : "bg-slate-900 text-slate-400 hover:text-slate-200"
            }`}
          >
            🚀 Newton Docking (F = ma)
          </button>
          <button
            onClick={() => setActiveGame("latent_heat")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
              activeGame === "latent_heat" ? "bg-amber-600 text-white shadow" : "bg-slate-900 text-slate-400 hover:text-slate-200"
            }`}
          >
            💨 Latent Heat Escape (Lv)
          </button>
          <button
            onClick={() => setActiveGame("bohr_atom")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
              activeGame === "bohr_atom" ? "bg-indigo-600 text-white shadow" : "bg-slate-900 text-slate-400 hover:text-slate-200"
            }`}
          >
            ⚛️ Bohr Atom Builder (2n²)
          </button>
          <button
            onClick={() => setActiveGame("rational_sort")}
            className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition ${
              activeGame === "rational_sort" ? "bg-emerald-600 text-white shadow" : "bg-slate-900 text-slate-400 hover:text-slate-200"
            }`}
          >
            🔢 Rational Speed Sort (ℚ)
          </button>
        </div>

        <div className="flex items-center space-x-2 text-xs font-mono">
          <span className="text-slate-400">ARCADE SCORE:</span>
          <span className="text-amber-400 font-black">
            {activeGame === "newton_dock"
              ? newtonScore
              : activeGame === "latent_heat"
              ? evapScore
              : activeGame === "bohr_atom"
              ? bohrScore
              : mathScore} PTS
          </span>
        </div>
      </div>

      {/* GAME 1: NEWTON DOCKING VIEW */}
      {activeGame === "newton_dock" && (
        <div className="space-y-3">
          {/* Status Metrics */}
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-2 text-center text-xs">
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">DISTANCE TO DOCK</span>
              <strong className="text-base text-sky-400 font-mono">{newtonDist.toFixed(1)} m</strong>
            </div>
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">VELOCITY (v)</span>
              <strong
                className={`text-base font-mono ${
                  newtonVel >= 15 && newtonVel <= 45
                    ? "text-emerald-400"
                    : newtonVel > 45
                    ? "text-red-400"
                    : "text-amber-400"
                }`}
              >
                {newtonVel.toFixed(1)} m/s
              </strong>
            </div>
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">ACCELERATION (a=F/m)</span>
              <strong className="text-base text-indigo-400 font-mono">
                {(newtonForce / newtonMass).toFixed(2)} m/s²
              </strong>
            </div>
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">MASS (m)</span>
              <strong className="text-base text-amber-300 font-mono">{newtonMass} kg</strong>
            </div>
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">THRUSTER FUEL</span>
              <strong className="text-base text-teal-400 font-mono">{newtonFuel}%</strong>
            </div>
          </div>

          {/* Graphical Space Dock Track */}
          <div className="relative h-28 bg-gradient-to-r from-slate-950 via-slate-900 to-indigo-950 rounded-xl border border-slate-800 overflow-hidden px-4 flex items-center">
            {/* Safe Dock target */}
            <div className="absolute right-3 top-3 bottom-3 w-16 border-2 border-dashed border-emerald-400 bg-emerald-500/10 rounded-lg flex flex-col items-center justify-center text-[10px] text-emerald-300 font-bold">
              <span>TARGET</span>
              <span className="text-[9px]">15-45 m/s</span>
            </div>

            {/* Moving Craft */}
            <div
              className="absolute transition-all duration-100 flex items-center space-x-1"
              style={{
                left: `${Math.max(10, Math.min(84, ((300 - newtonDist) / 300) * 82))}%`,
              }}
            >
              <div className="px-2.5 py-1.5 bg-sky-600 border border-sky-300 rounded-lg shadow-lg flex items-center space-x-1 text-xs font-bold text-white">
                <Atom className="w-3.5 h-3.5 animate-spin" />
                <span>Rover ({newtonMass}kg)</span>
              </div>
              {newtonForce > 0 && <span className="text-amber-400 font-mono text-xs animate-pulse">🔥</span>}
              {newtonForce < 0 && <span className="text-cyan-400 font-mono text-xs animate-pulse">🛑</span>}
            </div>

            <div className="absolute bottom-2 left-4 text-[10px] text-slate-500 font-mono">
              Green Safe Speed: 15–45 m/s • Current: {newtonVel.toFixed(1)} m/s
            </div>
          </div>

          {/* Feedback Bar */}
          <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-xs font-medium text-sky-200">
            {newtonFeedback}
          </div>

          {/* Action Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-400">Mass:</span>
              <input
                type="range"
                min="2"
                max="20"
                value={newtonMass}
                disabled={newtonStatus === "flying"}
                onChange={(e) => setNewtonMass(Number(e.target.value))}
                className="w-24 accent-sky-400"
              />
              <span className="text-xs font-mono text-sky-300">{newtonMass} kg</span>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => applyNewtonThrust(45)}
                disabled={newtonFuel <= 0 || newtonDist <= 0}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:opacity-40 text-white rounded-lg font-bold text-xs flex items-center space-x-1 shadow"
              >
                <Flame className="w-3.5 h-3.5" />
                <span>🔥 Fire Forward (+45N)</span>
              </button>
              <button
                onClick={() => applyNewtonThrust(-45)}
                disabled={newtonFuel <= 0 || newtonDist <= 0}
                className="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 disabled:opacity-40 text-white rounded-lg font-bold text-xs flex items-center space-x-1 shadow"
              >
                <Zap className="w-3.5 h-3.5" />
                <span>🛑 Retro Brake (-45N)</span>
              </button>
              <button
                onClick={resetNewtonGame}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-bold text-xs flex items-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GAME 2: LATENT HEAT ESCAPE VIEW */}
      {activeGame === "latent_heat" && (
        <div className="space-y-3">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 text-center text-xs">
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">WATER TEMPERATURE</span>
              <strong
                className={`text-base font-mono ${
                  potTemp <= 28 ? "text-emerald-400" : potTemp > 35 ? "text-red-400" : "text-amber-400"
                }`}
              >
                {potTemp.toFixed(1)} °C
              </strong>
            </div>
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">MOLECULES VAPORIZED</span>
              <strong className="text-base text-sky-400 font-mono">{evapCount}</strong>
            </div>
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">LATENT HEAT REMOVED (Q)</span>
              <strong className="text-base text-amber-300 font-mono">{latentHeatJ} J</strong>
            </div>
            <div className="bg-slate-900 p-2 rounded-xl border border-slate-800">
              <span className="text-[10px] text-slate-400 block">TARGET</span>
              <strong className="text-base text-teal-400 font-mono">≤ 28.0 °C</strong>
            </div>
          </div>

          <div className="relative h-44 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-center overflow-hidden">
            <canvas ref={canvasEvapRef} width={260} height={170} className="block" />
            <div className="absolute right-3 top-3 max-w-[140px] text-[10px] text-slate-400 leading-snug space-y-1">
              <div>🟡 <strong>Amber</strong> = High Kinetic Energy</div>
              <div>🔵 <strong>Blue</strong> = Normal KE</div>
              <div className="text-emerald-300">Each vapor molecule carries away Lv = 2260 J/g</div>
            </div>
          </div>

          <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-xs font-medium text-amber-200">
            {evapFeedback}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs text-slate-400">Evaporation Controls:</span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => triggerEvaporation(1)}
                disabled={potTemp <= 24}
                className="px-3 py-1.5 bg-sky-600 hover:bg-sky-500 disabled:opacity-40 text-white rounded-lg font-bold text-xs flex items-center space-x-1 shadow"
              >
                <span>⚡ Evaporate 1 Molecule</span>
              </button>
              <button
                onClick={() => triggerEvaporation(3)}
                disabled={potTemp <= 24}
                className="px-3 py-1.5 bg-amber-600 hover:bg-amber-500 disabled:opacity-40 text-white rounded-lg font-bold text-xs flex items-center space-x-1 shadow"
              >
                <Wind className="w-3.5 h-3.5" />
                <span>💨 Wind Breeze (+3 Evap)</span>
              </button>
              <button
                onClick={resetEvapGame}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-bold text-xs flex items-center space-x-1"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>Reset (42°C)</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GAME 3: BOHR ATOM BUILDER VIEW */}
      {activeGame === "bohr_atom" && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-2">
              <span className="text-xs text-slate-400 font-bold">Element:</span>
              <select
                value={elIdx}
                onChange={(e) => {
                  setElIdx(Number(e.target.value));
                  setUserK(0);
                  setUserL(0);
                  setUserM(0);
                  setBohrFeedback(`Selected ${ELEMENTS[Number(e.target.value)].name}. Fill the shells!`);
                }}
                className="px-2.5 py-1 bg-slate-900 border border-slate-700 rounded-lg text-xs font-bold text-sky-300"
              >
                {ELEMENTS.map((el, i) => (
                  <option key={i} value={i}>
                    {el.name} (Z = {el.Z})
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-center space-x-2 text-xs">
              <span className="text-slate-400">Total Electrons:</span>
              <strong className={`font-mono ${totalUserElectrons === activeEl.Z ? "text-emerald-400" : "text-amber-400"}`}>
                {totalUserElectrons} / {activeEl.Z}
              </strong>
            </div>
          </div>

          {/* SVG Orbit Visualizer */}
          <div className="relative h-44 bg-slate-900 rounded-xl border border-slate-800 flex items-center justify-center overflow-hidden">
            <svg viewBox="0 0 300 170" className="w-full max-h-40 block">
              {/* Nucleus */}
              <circle cx="150" cy="85" r="16" fill="#DC2626" stroke="#FCA5A5" strokeWidth="2" />
              <text x="150" y="89" fontSize="10" fontWeight="bold" fill="#FFFFFF" textAnchor="middle">
                Z={activeEl.Z}
              </text>

              {/* K Shell (n=1) */}
              <circle cx="150" cy="85" r="36" fill="none" stroke="#38BDF8" strokeWidth="1.5" strokeDasharray="3,3" />
              <text x="150" y="44" fontSize="8" fill="#38BDF8" textAnchor="middle">
                K (max 2)
              </text>
              {Array.from({ length: userK }).map((_, i) => {
                const angle = (i / 2) * Math.PI * 2;
                const cx = 150 + 36 * Math.cos(angle);
                const cy = 85 + 36 * Math.sin(angle);
                return <circle key={`k-${i}`} cx={cx} cy={cy} r="4" fill="#38BDF8" stroke="#FFFFFF" strokeWidth="1" />;
              })}

              {/* L Shell (n=2) */}
              <circle cx="150" cy="85" r="58" fill="none" stroke="#A855F7" strokeWidth="1.5" strokeDasharray="3,3" />
              <text x="150" y="23" fontSize="8" fill="#A855F7" textAnchor="middle">
                L (max 8)
              </text>
              {Array.from({ length: userL }).map((_, i) => {
                const angle = (i / 8) * Math.PI * 2;
                const cx = 150 + 58 * Math.cos(angle);
                const cy = 85 + 58 * Math.sin(angle);
                return <circle key={`l-${i}`} cx={cx} cy={cy} r="4" fill="#A855F7" stroke="#FFFFFF" strokeWidth="1" />;
              })}

              {/* M Shell (n=3) */}
              {activeEl.m > 0 && (
                <>
                  <circle cx="150" cy="85" r="76" fill="none" stroke="#F59E0B" strokeWidth="1.5" strokeDasharray="3,3" />
                  {Array.from({ length: userM }).map((_, i) => {
                    const angle = (i / 18) * Math.PI * 2;
                    const cx = 150 + 76 * Math.cos(angle);
                    const cy = 85 + 76 * Math.sin(angle);
                    return <circle key={`m-${i}`} cx={cx} cy={cy} r="4" fill="#F59E0B" stroke="#FFFFFF" strokeWidth="1" />;
                  })}
                </>
              )}
            </svg>

            {isBohrCorrect && (
              <div className="absolute top-2 right-3 bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold px-2 py-0.5 rounded-full">
                ✓ Neutral Atom Validated!
              </div>
            )}
          </div>

          <div className="p-2.5 bg-slate-900 rounded-xl border border-slate-800 text-xs font-medium text-indigo-200">
            {bohrFeedback}
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center space-x-1.5 text-xs">
              <span className="text-slate-400 font-mono">
                K: {userK}/2 • L: {userL}/8 • M: {userM}/18
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={addElectron}
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-bold text-xs"
              >
                + Add Electron
              </button>
              <button
                onClick={removeElectron}
                disabled={totalUserElectrons === 0}
                className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 disabled:opacity-40 text-slate-200 rounded-lg font-bold text-xs"
              >
                - Remove
              </button>
              <button
                onClick={autoBuildElement}
                className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded-lg font-bold text-xs shadow"
              >
                Auto-Build Atom
              </button>
            </div>
          </div>
        </div>
      )}

      {/* GAME 4: RATIONAL VS IRRATIONAL SPEED SORT VIEW */}
      {activeGame === "rational_sort" && (
        <div className="space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-400">
              QUESTION {mathIdx + 1} OF {MATH_ITEMS.length}:
            </span>
            <div className="flex items-center space-x-2">
              <span className="text-amber-400 font-mono font-bold">STREAK: {mathStreak}x</span>
            </div>
          </div>

          {/* Big Number Card */}
          <div className="p-6 bg-gradient-to-b from-slate-900 to-slate-950 rounded-2xl border border-slate-800 flex flex-col items-center justify-center space-y-2">
            <span className="text-xs uppercase tracking-wider text-slate-400 font-bold">Classify Number</span>
            <div className="text-4xl font-black font-mono text-amber-400 py-1">{currentMathItem.num}</div>
            <span className="text-[11px] text-slate-500">Is this number Rational (p/q) or Irrational?</span>
          </div>

          {/* Feedback & Explanation */}
          {mathResult && (
            <div
              className={`p-3 rounded-xl border text-xs font-semibold ${
                mathResult.isCorrect
                  ? "bg-emerald-950/50 border-emerald-600 text-emerald-200"
                  : "bg-rose-950/50 border-rose-600 text-rose-200"
              }`}
            >
              {mathResult.exp}
            </div>
          )}

          {/* Buttons */}
          <div className="grid grid-cols-2 gap-3 pt-1">
            <button
              onClick={() => handleMathSort("rational")}
              disabled={mathResult !== null}
              className="p-3 bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white font-extrabold rounded-xl text-xs flex flex-col items-center justify-center shadow transition"
            >
              <span className="text-sm">ℚ RATIONAL</span>
              <span className="text-[10px] text-blue-200 font-normal">p/q form, q ≠ 0</span>
            </button>
            <button
              onClick={() => handleMathSort("irrational")}
              disabled={mathResult !== null}
              className="p-3 bg-purple-600 hover:bg-purple-500 disabled:opacity-50 text-white font-extrabold rounded-xl text-xs flex flex-col items-center justify-center shadow transition"
            >
              <span className="text-sm">ℚ&apos; IRRATIONAL</span>
              <span className="text-[10px] text-purple-200 font-normal">Non-terminating &amp; Non-repeating</span>
            </button>
          </div>

          {mathResult && (
            <div className="flex justify-end pt-1">
              <button
                onClick={nextMathItem}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl font-bold text-xs shadow flex items-center space-x-1"
              >
                <span>Next Number</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>
      )}

      {/* Footer / Pedagogical Note */}
      <div className="flex justify-between items-center text-[11px] text-slate-400 pt-1 border-t border-slate-900 px-1">
        <span>🕹️ <strong>Interactive Concept Game Suite</strong> • Curriculum-aligned gamified mastery</span>
        <span className="text-emerald-400 font-mono">100% Client-Side Physics &amp; Math</span>
      </div>
    </div>
  );
};

interface AITutorProps {
  currentBoard: string;
  onNavigateToGrader: (chapterId: string) => void;
}

export const AITutor: React.FC<AITutorProps> = ({ currentBoard, onNavigateToGrader }) => {
  // Navigation states
  const [selectedClass, setSelectedClass] = useState<number>(9);
  const classCurriculum = CURRICULUM_DATA[selectedClass] || CURRICULUM_DATA[9];

  const [selectedSubject, setSelectedSubject] = useState<Subject>(classCurriculum.subjects[0]);
  const [selectedChapter, setSelectedChapter] = useState<Chapter>(classCurriculum.subjects[0].chapters[0]);
  const [selectedConcept, setSelectedConcept] = useState<ConceptDetail>(
    classCurriculum.subjects[0].chapters[0].concepts[0]
  );

  // Open box text for custom topic inquiry
  const [customTopicQuery, setCustomTopicQuery] = useState("");
  const [isSearchingTopic, setIsSearchingTopic] = useState(false);
  const [searchedTopicResult, setSearchedTopicResult] = useState<ConceptDetail | null>(null);

  // Teaching input modes
  const [learningMode, setLearningMode] = useState<"standard" | "custom_ingest">("standard");
  const [customInputType, setCustomInputType] = useState<"youtube" | "document">("youtube");
  const [youtubeUrl, setYoutubeUrl] = useState("https://www.youtube.com/watch?v=kKKM8Y-u7ds");
  const [documentText, setDocumentText] = useState("");
  const [ingestedLesson, setIngestedLesson] = useState<any>(null);
  const [ingesting, setIngesting] = useState(false);

  // Progressive Interactive Examples Loop
  const [revealedExamplesCount, setRevealedExamplesCount] = useState<number>(1);
  const [studentMasteryStatus, setStudentMasteryStatus] = useState<"learning" | "mastered">("learning");

  // Audio Speech Synthesis
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [selectedVoiceMode, setSelectedVoiceMode] = useState<string>("google_hindi");
  const speechUtteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  // Interactive Visualizer Mode (5 Sources)
  const [selectedVisualMode, setSelectedVisualMode] = useState<"canvas_sim" | "workflow" | "phet" | "concept_game" | "diagram">("canvas_sim");
  const [simForce, setSimForce] = useState<number>(40);
  const [simMass, setSimMass] = useState<number>(5);

  // Student Personal Notes
  const [studentNotes, setStudentNotes] = useState<string>("");
  const [notesSaveStatus, setNotesSaveStatus] = useState<string>("");

  useEffect(() => {
    if (typeof window !== "undefined") {
      const activeId = (searchedTopicResult || selectedConcept).id;
      const saved = localStorage.getItem("eduaegis_notes_" + activeId);
      setStudentNotes(saved || "");
      setNotesSaveStatus("");
    }
  }, [selectedConcept, searchedTopicResult]);

  const handleSaveNotes = () => {
    if (typeof window !== "undefined") {
      const activeId = (searchedTopicResult || selectedConcept).id;
      localStorage.setItem("eduaegis_notes_" + activeId, studentNotes);
      setNotesSaveStatus("Saved on " + new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }));
    }
  };

  const handleDownloadNotes = () => {
    const activeConcept = searchedTopicResult || selectedConcept;
    const content = `EduAegis Student Study Notes\nTopic: ${activeConcept.name}\nDate: ${new Date().toLocaleDateString()}\n\n${studentNotes}`;
    const blob = new Blob([content], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `Notes_${activeConcept.name.replace(/\s+/g, "_")}.txt`;
    a.click();
  };

  // Update selected subject/chapter when class changes
  useEffect(() => {
    const cur = CURRICULUM_DATA[selectedClass] || CURRICULUM_DATA[9];
    if (cur.subjects.length > 0) {
      setSelectedSubject(cur.subjects[0]);
      if (cur.subjects[0].chapters.length > 0) {
        setSelectedChapter(cur.subjects[0].chapters[0]);
        if (cur.subjects[0].chapters[0].concepts.length > 0) {
          setSelectedConcept(cur.subjects[0].chapters[0].concepts[0]);
        }
      }
    }
  }, [selectedClass]);

  // Clean speech synthesis on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && window.speechSynthesis) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Stop speech when concept changes
  useEffect(() => {
    if (typeof window !== "undefined" && window.speechSynthesis) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
    }
    setRevealedExamplesCount(1);
    setStudentMasteryStatus("learning");
  }, [selectedConcept, searchedTopicResult, learningMode]);

  // Search custom topic from internet/curriculum
  const handleSearchTopic = async () => {
    if (!customTopicQuery.trim()) {
      alert("Please type a topic to search.");
      return;
    }
    setIsSearchingTopic(true);
    try {
      const res = await fetch("/api/curriculum/fetch-topic", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          topic: customTopicQuery.trim(),
          subject: selectedSubject.id,
          studentClass: selectedClass,
          board: currentBoard
        })
      });
      const data = await res.json();
      if (data.success && data.chapter && data.chapter.concepts.length > 0) {
        setSearchedTopicResult(data.chapter.concepts[0]);
        setSelectedConcept(data.chapter.concepts[0]);
        setSelectedChapter(data.chapter);
      }
    } catch (err: any) {
      alert("Search error: " + err.message);
    } finally {
      setIsSearchingTopic(false);
    }
  };

  // Handle Speech Synthesis
  const handleToggleAudio = () => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      alert("Speech synthesis is not supported on this browser.");
      return;
    }

    if (isPlayingAudio) {
      window.speechSynthesis.cancel();
      setIsPlayingAudio(false);
      return;
    }

    const scriptToSpeak =
      learningMode === "custom_ingest" && ingestedLesson
        ? ingestedLesson.audioScript
        : (searchedTopicResult || selectedConcept).audioScript;

    const utterance = new SpeechSynthesisUtterance(scriptToSpeak);
    utterance.rate = selectedVoiceMode === "google_hindi" ? 0.88 : speechRate;
    utterance.pitch = 1.03;

    const voices = window.speechSynthesis.getVoices();
    let targetVoice: SpeechSynthesisVoice | undefined = undefined;
    if (selectedVoiceMode === "google_hindi") {
      utterance.lang = "hi-IN";
      targetVoice = voices.find(
        (v) => (v.name.toLowerCase().includes("google") && (v.name.toLowerCase().includes("hindi") || v.name.includes("हिन्दी") || v.lang.toLowerCase().includes("hi")))
      ) || voices.find(
        (v) => v.lang.includes("hi-IN") || v.lang.includes("en-IN") || v.name.toLowerCase().includes("india")
      );
    } else {
      utterance.lang = "en-IN";
      targetVoice = voices.find(
        (v) => v.lang.includes("en-IN") || v.name.toLowerCase().includes("india")
      );
    }
    if (!targetVoice) {
      targetVoice = voices.find(
        (v) => v.lang.includes("en-IN") || v.lang.includes("en-US") || v.lang.includes("en-GB")
      );
    }
    if (targetVoice) {
      utterance.voice = targetVoice;
    }

    utterance.onend = () => {
      setIsPlayingAudio(false);
    };

    utterance.onerror = () => {
      setIsPlayingAudio(false);
    };

    speechUtteranceRef.current = utterance;
    window.speechSynthesis.speak(utterance);
    setIsPlayingAudio(true);
  };

  // Ingest custom resource
  const handleCustomIngest = async () => {
    setIngesting(true);
    try {
      const res = await fetch("/api/tutor/ingest", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sourceType: customInputType,
          youtubeUrl: customInputType === "youtube" ? youtubeUrl : undefined,
          content: customInputType === "document" ? documentText : undefined
        })
      });
      const data = await res.json();
      if (data.lesson) {
        setIngestedLesson(data.lesson);
      }
    } catch (err: any) {
      alert("Failed to ingest resource: " + err.message);
    } finally {
      setIngesting(false);
    }
  };

  const activeConceptToDisplay = searchedTopicResult || selectedConcept;

  return (
    <div className="space-y-6 animate-in fade-in duration-300">
      {/* Top Banner */}
      <div className="bg-gradient-to-r from-indigo-900 via-blue-900 to-slate-900 rounded-3xl p-6 text-white shadow-xl border border-indigo-800/60 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2 text-xs font-semibold text-indigo-300 uppercase tracking-wider mb-1">
            <BookOpen className="w-3.5 h-3.5 text-emerald-400" />
            <span>AI Tutor: Concept Learning & Clearing</span>
            <span>•</span>
            <span className="text-emerald-400 font-bold">{currentBoard}</span>
          </div>
          <h1 className="text-2xl font-black tracking-tight text-white">
            Socratic Concept Learning in Simple Audio & Everyday English
          </h1>
          <p className="text-xs text-indigo-200 mt-1 max-w-2xl">
            Taught in plain, engaging English with conversational audio narration, progressive real-world examples, and multi-modal document/video ingestion across Physics, Chemistry, and Mathematics.
          </p>
        </div>

        {/* Quick Class Selection (8th, 9th, 10th) */}
        <div className="flex items-center space-x-1.5 bg-slate-950/70 p-1.5 rounded-2xl border border-indigo-700/50 shrink-0">
          {[8, 9, 10].map((c) => (
            <button
              key={c}
              onClick={() => setSelectedClass(c)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition flex items-center space-x-1 ${
                selectedClass === c
                  ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/40"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              <span>Class {c}th</span>
              {c === 9 && (
                <span className="text-[9px] bg-emerald-500 text-slate-950 px-1 rounded font-black">
                  Core
                </span>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Open Box Text for Student to Type ANY Concept/Topic */}
      <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-2">
        <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider flex items-center justify-between">
          <span className="flex items-center space-x-1.5">
            <Search className="w-3.5 h-3.5 text-indigo-600" />
            <span>Type any topic or doubt to explain in simple English:</span>
          </span>
          <span className="text-[11px] font-normal text-slate-500">
            Concept clearing open box text
          </span>
        </label>
        <div className="flex flex-col sm:flex-row gap-2">
          <input
            type="text"
            value={customTopicQuery}
            onChange={(e) => setCustomTopicQuery(e.target.value)}
            placeholder="e.g. Why do clouds float?, Law of Conservation of Mass, Pythagoras Theorem, Archimedes Principle..."
            className="flex-1 px-4 py-2.5 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none bg-slate-50 focus:bg-white transition"
          />
          <button
            onClick={handleSearchTopic}
            disabled={isSearchingTopic || !customTopicQuery.trim()}
            className="px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl shadow-md transition flex items-center justify-center space-x-1.5 shrink-0"
          >
            {isSearchingTopic ? (
              <span>Synthesizing from Internet...</span>
            ) : (
              <>
                <Sparkles className="w-3.5 h-3.5" />
                <span>Explain Concept & Listen</span>
              </>
            )}
          </button>
        </div>
        {searchedTopicResult && (
          <div className="p-2.5 bg-emerald-50 rounded-xl border border-emerald-200 text-xs text-emerald-900 flex items-center justify-between">
            <span>
              💡 Active Concept Explanation: <strong>{searchedTopicResult.name}</strong>
            </span>
            <button
              onClick={() => {
                setSearchedTopicResult(null);
                setCustomTopicQuery("");
              }}
              className="text-[11px] underline font-bold text-emerald-700"
            >
              Reset to Standard Topics
            </button>
          </div>
        )}
      </div>

      {/* Subject Navigation Ribbon */}
      <div>
        <div className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-2">
          Select Subject for Class {selectedClass}th:
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {classCurriculum.subjects.map((sub) => (
            <button
              key={sub.id}
              onClick={() => {
                setSelectedSubject(sub);
                setSearchedTopicResult(null);
                if (sub.chapters.length > 0) {
                  setSelectedChapter(sub.chapters[0]);
                  if (sub.chapters[0].concepts.length > 0) {
                    setSelectedConcept(sub.chapters[0].concepts[0]);
                  }
                }
              }}
              className={`p-4 rounded-2xl border text-left transition flex items-center space-x-3.5 ${
                selectedSubject.id === sub.id
                  ? "bg-white border-indigo-600 shadow-md ring-2 ring-indigo-500/20"
                  : "bg-white/80 hover:bg-white border-slate-200"
              }`}
            >
              <div
                className={`w-10 h-10 rounded-xl bg-gradient-to-tr ${sub.accentColor} text-white flex items-center justify-center font-bold shadow`}
              >
                {sub.id === "physics" || sub.id === "physics_8" || sub.id === "physics_10" ? (
                  <Atom className="w-5 h-5" />
                ) : sub.id.includes("chem") ? (
                  <FlaskConical className="w-5 h-5" />
                ) : (
                  <Calculator className="w-5 h-5" />
                )}
              </div>
              <div>
                <div className="text-sm font-bold text-slate-900">{sub.name}</div>
                <div className="text-[11px] text-slate-500 font-medium">
                  {sub.chapters.length} Chapter{sub.chapters.length !== 1 ? "s" : ""}
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Main Grid: Left Column = Chapters & Concepts, Right Column = Interactive Teaching Pane */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Chapters and Concepts */}
        <div className="lg:col-span-4 space-y-4">
          {/* Chapter Selector */}
          <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
            <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
              <span>Chapters in {selectedSubject.name}</span>
              <span className="text-[10px] text-indigo-600 font-bold bg-indigo-50 px-2 py-0.5 rounded-full">
                NCERT
              </span>
            </div>

            <div className="space-y-1.5">
              {selectedSubject.chapters.map((ch) => (
                <button
                  key={ch.id}
                  onClick={() => {
                    setSelectedChapter(ch);
                    setSearchedTopicResult(null);
                    if (ch.concepts.length > 0) {
                      setSelectedConcept(ch.concepts[0]);
                    }
                  }}
                  className={`w-full p-3 rounded-2xl text-left transition flex items-center justify-between ${
                    selectedChapter.id === ch.id
                      ? "bg-indigo-50/80 border border-indigo-300 text-indigo-950 font-bold shadow-sm"
                      : "hover:bg-slate-50 text-slate-700 border border-transparent font-medium"
                  }`}
                >
                  <div>
                    <div className="text-xs font-bold">{ch.title}</div>
                    <div className="text-[10px] text-slate-500">{ch.ncertChapter}</div>
                  </div>
                  <ChevronRight className={`w-4 h-4 ${selectedChapter.id === ch.id ? "text-indigo-600" : "text-slate-400"}`} />
                </button>
              ))}
            </div>
          </div>

          {/* Concepts Selector under Chosen Chapter */}
          {selectedChapter.concepts.length > 0 && (
            <div className="bg-white p-5 rounded-3xl border border-slate-200 shadow-sm space-y-3">
              <div className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center justify-between">
                <span>Concepts in {selectedChapter.title.split(" ")[0]}</span>
                <Layers className="w-3.5 h-3.5 text-slate-400" />
              </div>

              <div className="space-y-1.5">
                {selectedChapter.concepts.map((concept) => (
                  <button
                    key={concept.id}
                    onClick={() => {
                      setSelectedConcept(concept);
                      setSearchedTopicResult(null);
                    }}
                    className={`w-full p-3 rounded-2xl text-left text-xs transition flex items-center justify-between ${
                      activeConceptToDisplay.id === concept.id
                        ? "bg-emerald-50 border border-emerald-300 text-emerald-950 font-bold"
                        : "hover:bg-slate-50 text-slate-700 border border-transparent"
                    }`}
                  >
                    <div className="flex items-center space-x-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-500"></span>
                      <span>{concept.name}</span>
                    </div>
                    <ChevronRight className="w-3.5 h-3.5 text-slate-400" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Direct Navigation to Grader Button */}
          <div className="bg-gradient-to-br from-indigo-900 to-slate-900 p-5 rounded-3xl text-white shadow-lg space-y-3">
            <div className="flex items-center space-x-2 text-xs font-bold text-emerald-400 uppercase tracking-wider">
              <Sparkles className="w-4 h-4" />
              <span>Ready for Assessment?</span>
            </div>
            <p className="text-xs text-indigo-200">
              Test your subjective problem solving on <strong>{selectedChapter.title}</strong> with step-by-step scoring!
            </p>
            <button
              onClick={() => onNavigateToGrader(selectedChapter.id)}
              className="w-full py-2.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black rounded-xl text-xs transition flex items-center justify-center space-x-1.5 shadow-md"
            >
              <span>Go to AI Grader for this Chapter</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Right Column: Concept Teaching Pane */}
        <div className="lg:col-span-8 space-y-5">
          {/* Mode Switcher */}
          <div className="flex bg-slate-200/80 p-1.5 rounded-2xl">
            <button
              onClick={() => setLearningMode("standard")}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
                learningMode === "standard"
                  ? "bg-white text-indigo-950 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <BookOpen className="w-3.5 h-3.5" />
              <span>Curriculum & Internet Concept Guide</span>
            </button>
            <button
              onClick={() => setLearningMode("custom_ingest")}
              className={`flex-1 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 ${
                learningMode === "custom_ingest"
                  ? "bg-white text-indigo-950 shadow-sm"
                  : "text-slate-600 hover:text-slate-900"
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              <span>Learn from Notes PDF / YouTube Lecture</span>
            </button>
          </div>

          {learningMode === "custom_ingest" ? (
            /* Custom Ingest Mode */
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-5">
              <div>
                <h3 className="text-base font-bold text-slate-900">
                  Ingest External Study Material
                </h3>
                <p className="text-xs text-slate-500 mt-0.5">
                  Paste a YouTube lecture link or paste notes from your PDF/Word document. EduAegis will synthesize it into plain English for Class 9.
                </p>
              </div>

              {/* Source Switcher */}
              <div className="flex space-x-2">
                <button
                  type="button"
                  onClick={() => setCustomInputType("youtube")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition ${
                    customInputType === "youtube"
                      ? "bg-rose-50 text-rose-700 border border-rose-300"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <Video className="w-3.5 h-3.5 text-rose-600" />
                  <span>YouTube Video Link</span>
                </button>
                <button
                  type="button"
                  onClick={() => setCustomInputType("document")}
                  className={`px-3 py-1.5 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition ${
                    customInputType === "document"
                      ? "bg-indigo-50 text-indigo-700 border border-indigo-300"
                      : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                  }`}
                >
                  <FileText className="w-3.5 h-3.5 text-indigo-600" />
                  <span>PDF / Notes Document</span>
                </button>
              </div>

              {customInputType === "youtube" ? (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    YouTube Educational Video URL
                  </label>
                  <div className="flex space-x-2">
                    <input
                      type="url"
                      value={youtubeUrl}
                      onChange={(e) => setYoutubeUrl(e.target.value)}
                      placeholder="https://www.youtube.com/watch?v=..."
                      className="flex-1 px-3.5 py-2 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                    />
                    <button
                      onClick={handleCustomIngest}
                      disabled={ingesting}
                      className="px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition shadow"
                    >
                      {ingesting ? "Analyzing Video..." : "Teach from Video"}
                    </button>
                  </div>
                </div>
              ) : (
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Paste Document Text or Lesson Notes
                  </label>
                  <textarea
                    rows={5}
                    value={documentText}
                    onChange={(e) => setDocumentText(e.target.value)}
                    placeholder="Paste textbook excerpt, teacher PDF summary, or study material here..."
                    className="w-full p-3 text-xs border border-slate-300 rounded-xl focus:ring-2 focus:ring-indigo-500 outline-none"
                  ></textarea>
                  <button
                    onClick={handleCustomIngest}
                    disabled={ingesting || !documentText.trim()}
                    className="mt-2 px-4 py-2 bg-indigo-600 hover:bg-indigo-700 text-white font-bold text-xs rounded-xl transition shadow"
                  >
                    {ingesting ? "Analyzing Document..." : "Teach from Notes"}
                  </button>
                </div>
              )}

              {/* Ingested Lesson Output */}
              {ingestedLesson && (
                <div className="mt-4 p-5 rounded-2xl bg-indigo-50/60 border border-indigo-200 space-y-3">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-indigo-950">{ingestedLesson.title}</h4>
                    <span className="text-[10px] font-bold bg-indigo-200 text-indigo-800 px-2 py-0.5 rounded-full">
                      Custom Ingested
                    </span>
                  </div>

                  {/* Audio Controls for Ingested Lesson */}
                  <div className="p-3 bg-white rounded-xl border border-indigo-100 flex items-center justify-between">
                    <div className="flex items-center space-x-2 text-xs font-bold text-indigo-900">
                      <Volume2 className="w-4 h-4 text-indigo-600 animate-pulse" />
                      <span>Audio Teacher Voice:</span>
                    </div>
                    <button
                      onClick={handleToggleAudio}
                      className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg text-xs font-bold flex items-center space-x-1.5 transition shadow"
                    >
                      {isPlayingAudio ? (
                        <>
                          <Pause className="w-3 h-3" />
                          <span>Pause Voice</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3 h-3" />
                          <span>Listen to Teacher</span>
                        </>
                      )}
                    </button>
                  </div>

                  <p className="text-xs text-slate-700 whitespace-pre-line leading-relaxed">
                    {ingestedLesson.explanation}
                  </p>
                </div>
              )}
            </div>
          ) : (
            /* Standard Concept Explanation */
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm space-y-6">
              {/* Concept Title & Summary */}
              <div className="border-b border-slate-100 pb-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-bold text-indigo-600 uppercase tracking-wider">
                    {selectedChapter.title}
                  </span>
                  <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-700">
                    {selectedSubject.name} • Class {selectedClass}th
                  </span>
                </div>
                <h2 className="text-xl font-black text-slate-900 mt-1">{activeConceptToDisplay.name}</h2>
                <p className="text-xs text-slate-500 mt-1.5 leading-relaxed">{activeConceptToDisplay.summary}</p>
              </div>

              {/* Audio Teacher Player Bar (Speech Synthesis) */}
              <div className="p-4 rounded-2xl bg-gradient-to-r from-indigo-950 via-slate-900 to-indigo-950 text-white shadow-md flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-600/60 flex items-center justify-center text-white">
                    <Volume2 className={`w-5 h-5 ${isPlayingAudio ? "text-emerald-400 animate-bounce" : "text-indigo-200"}`} />
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white flex items-center space-x-1.5">
                      <span>Audio Teacher Narration</span>
                      {isPlayingAudio && (
                        <span className="text-[10px] bg-emerald-500/30 text-emerald-300 px-2 py-0.5 rounded-full font-mono">
                          Playing...
                        </span>
                      )}
                    </div>
                    <div className="text-[11px] text-indigo-300">
                      Explains in plain conversational English like your best subject teacher
                    </div>
                  </div>
                </div>

                <div className="flex items-center space-x-2 flex-wrap gap-y-2">
                  {/* Voice Selector (Defaults to In Google Hindi) */}
                  <select
                    value={selectedVoiceMode}
                    onChange={(e) => setSelectedVoiceMode(e.target.value)}
                    className="bg-slate-800 text-xs text-indigo-200 font-bold px-2.5 py-1.5 rounded-lg border border-indigo-700/60 outline-none"
                    title="Active Voice Selection (Defaults to In Google Hindi)"
                  >
                    <option value="google_hindi">🇮🇳 In Google Hindi (Indian English)</option>
                    <option value="en_in_educator">🇮🇳 Indian English (Educator Neutral)</option>
                    <option value="en_in_natural">🇮🇳 Indian English (Natural Cadence)</option>
                  </select>

                  {/* Speed control */}
                  <select
                    value={speechRate}
                    onChange={(e) => setSpeechRate(Number(e.target.value))}
                    className="bg-slate-800 text-xs text-slate-200 px-2 py-1.5 rounded-lg border border-slate-700 outline-none"
                    title="Audio Speed"
                  >
                    <option value={0.85}>0.85x</option>
                    <option value={1.0}>1.0x Normal</option>
                    <option value={1.2}>1.2x Fast</option>
                  </select>

                  <button
                    onClick={handleToggleAudio}
                    className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-1.5 transition shadow-lg ${
                      isPlayingAudio
                        ? "bg-rose-600 hover:bg-rose-700 text-white"
                        : "bg-emerald-500 hover:bg-emerald-400 text-slate-950"
                    }`}
                  >
                    {isPlayingAudio ? (
                      <>
                        <Pause className="w-3.5 h-3.5" />
                        <span>Pause Audio</span>
                      </>
                    ) : (
                      <>
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Listen to Teacher</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* 1. Formal Definition (Board Standard) */}
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 shadow-sm space-y-1">
                <div className="text-[11px] font-black uppercase tracking-wider text-emerald-800 flex items-center space-x-1.5">
                  <span>📌 Formal Definition (Board Exam Standard)</span>
                </div>
                <p className="text-xs font-semibold leading-relaxed text-emerald-950">
                  {activeConceptToDisplay.summary}
                </p>
              </div>

              {/* 2. Core Governing Formulas & SI Units */}
              {activeConceptToDisplay.keyFormulas && activeConceptToDisplay.keyFormulas.length > 0 && (
                <div className="p-4 rounded-2xl bg-blue-50/80 border border-blue-300 space-y-2 shadow-sm">
                  <div className="text-[11px] font-black uppercase tracking-wider text-blue-900">
                    📐 Core Mathematical Formulas & SI Units
                  </div>
                  <ul className="space-y-1 text-xs text-blue-950 font-mono font-medium">
                    {activeConceptToDisplay.keyFormulas.map((f, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <span className="text-blue-500 font-bold">›</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* 3. Interactive Visual, Diagram & 3D Concept Explorer (5 Learning Sources) */}
              <div className="p-5 rounded-3xl bg-slate-900 text-white border border-slate-800 shadow-xl space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <div>
                    <h3 className="text-sm font-black text-sky-400 flex items-center space-x-2">
                      <Sparkles className="w-4 h-4 text-amber-400" />
                      <span>Interactive Visual, Diagram & 3D Learning Suite</span>
                    </h3>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      Explore concepts in 5 interactive modes: hands-on canvas labs, workflow maps, PhET virtual labs, and 3D models.
                    </p>
                  </div>
                  <span className="text-[10px] font-bold px-2.5 py-1 rounded-full bg-indigo-950 text-indigo-300 border border-indigo-800 self-start sm:self-auto">
                    5 Learning Sources
                  </span>
                </div>

                {/* 5 Selectable Mode Tabs */}
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 p-1 bg-slate-950/80 rounded-2xl border border-slate-800">
                  <button
                    onClick={() => setSelectedVisualMode("canvas_sim")}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold transition flex items-center justify-center space-x-1 ${
                      selectedVisualMode === "canvas_sim"
                        ? "bg-sky-600 text-white shadow"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <span>🎮 1. Animated Lab</span>
                  </button>
                  <button
                    onClick={() => setSelectedVisualMode("workflow")}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold transition flex items-center justify-center space-x-1 ${
                      selectedVisualMode === "workflow"
                        ? "bg-sky-600 text-white shadow"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <span>📊 2. Workflow</span>
                  </button>
                  <button
                    onClick={() => setSelectedVisualMode("phet")}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold transition flex items-center justify-center space-x-1 ${
                      selectedVisualMode === "phet"
                        ? "bg-sky-600 text-white shadow"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <span>🔬 3. PhET Sim</span>
                  </button>
                  <button
                    onClick={() => setSelectedVisualMode("concept_game")}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold transition flex items-center justify-center space-x-1 ${
                      selectedVisualMode === "concept_game"
                        ? "bg-sky-600 text-white shadow"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <span>🕹️ 4. Concept Game</span>
                  </button>
                  <button
                    onClick={() => setSelectedVisualMode("diagram")}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold transition flex items-center justify-center space-x-1 ${
                      selectedVisualMode === "diagram"
                        ? "bg-sky-600 text-white shadow"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <span>🖼️ 5. Exam Diagram</span>
                  </button>
                </div>

                {/* Mode Display Pane */}
                <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800">
                  {selectedVisualMode === "canvas_sim" && (
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                        <div className="flex-1 min-w-[140px]">
                          <label className="text-slate-400 font-bold block mb-1">
                            Applied Force (F): <span className="text-amber-400">{simForce} N</span>
                          </label>
                          <input
                            type="range"
                            min="5"
                            max="100"
                            value={simForce}
                            onChange={(e) => setSimForce(Number(e.target.value))}
                            className="w-full accent-amber-400"
                          />
                        </div>
                        <div className="flex-1 min-w-[140px]">
                          <label className="text-slate-400 font-bold block mb-1">
                            Object Mass (m): <span className="text-sky-400">{simMass} kg</span>
                          </label>
                          <input
                            type="range"
                            min="1"
                            max="25"
                            value={simMass}
                            onChange={(e) => setSimMass(Number(e.target.value))}
                            className="w-full accent-sky-400"
                          />
                        </div>
                      </div>

                      {/* Interactive Canvas Simulation Visualizer */}
                      <div className="relative h-28 bg-slate-900 rounded-xl border border-slate-800 flex items-center px-6 overflow-hidden">
                        <div className="absolute bottom-4 left-0 right-0 h-0.5 bg-slate-700"></div>
                        <div
                          className="bg-sky-500 border border-sky-300 text-slate-950 font-black text-xs px-3 py-2 rounded-lg shadow-lg flex items-center space-x-1.5 transition-all duration-300"
                          style={{
                            transform: `translateX(${Math.min((simForce / simMass) * 12, 380)}px)`,
                          }}
                        >
                          <Atom className="w-3.5 h-3.5 animate-spin" />
                          <span>{simMass} kg</span>
                        </div>
                        <div className="absolute right-4 top-2 text-[10px] text-slate-400 font-mono">
                          Track Friction: 0 (Ideal Plane)
                        </div>
                      </div>

                      {/* Real-Time Metrics */}
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 pt-1 text-center">
                        <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                          <div className="text-[10px] text-slate-400">ACCELERATION (a = F/m)</div>
                          <div className="text-sm font-extrabold text-sky-400">{(simForce / simMass).toFixed(2)} m/s²</div>
                        </div>
                        <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                          <div className="text-[10px] text-slate-400">VELOCITY in 1s (v = a·t)</div>
                          <div className="text-sm font-extrabold text-amber-400">{(simForce / simMass).toFixed(2)} m/s</div>
                        </div>
                        <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                          <div className="text-[10px] text-slate-400">MOMENTUM (p = m·v)</div>
                          <div className="text-sm font-extrabold text-emerald-400">{simForce.toFixed(1)} kg·m/s</div>
                        </div>
                        <div className="bg-slate-900/80 p-2.5 rounded-xl border border-slate-800">
                          <div className="text-[10px] text-slate-400">SI UNIT CHECK</div>
                          <div className="text-sm font-extrabold text-indigo-400">1 N = 1 kg·m/s² ✓</div>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedVisualMode === "workflow" && (
                    <div className="space-y-3 py-2">
                      <div className="text-xs font-bold text-sky-400">📊 Step-by-Step Mechanism & Cause-Effect Workflow:</div>
                      <div className="grid grid-cols-1 sm:grid-cols-4 gap-2 text-xs">
                        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                          <span className="text-[10px] font-bold text-slate-400">STAGE 1: INPUT</span>
                          <div className="font-bold text-sky-300 mt-1">Applied Unbalanced Force</div>
                          <p className="text-[10px] text-slate-400 mt-0.5">External action accelerates the mass</p>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                          <span className="text-[10px] font-bold text-slate-400">STAGE 2: MECHANISM</span>
                          <div className="font-bold text-amber-300 mt-1">Rate of Change of Momentum</div>
                          <p className="text-[10px] text-slate-400 mt-0.5">Δp/Δt = m(v - u) / t</p>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                          <span className="text-[10px] font-bold text-slate-400">STAGE 3: LAW</span>
                          <div className="font-bold text-emerald-300 mt-1">F = m · a (Newtons)</div>
                          <p className="text-[10px] text-slate-400 mt-0.5">Fundamental equation of motion</p>
                        </div>
                        <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                          <span className="text-[10px] font-bold text-slate-400">STAGE 4: REAL-WORLD</span>
                          <div className="font-bold text-purple-300 mt-1">Impact Cushioning</div>
                          <p className="text-[10px] text-slate-400 mt-0.5">Pulling hands back prolongs Δt</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {selectedVisualMode === "phet" && (
                    <div className="space-y-2">
                      <iframe
                        src="https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html"
                        className="w-full h-80 rounded-xl border border-slate-800"
                        title="PhET Virtual Lab"
                      ></iframe>
                      <div className="flex justify-between items-center text-[11px] text-slate-400 px-1">
                        <span>🔬 Provided by <strong>PhET Interactive Simulations, University of Colorado</strong></span>
                        <a
                          href="https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html"
                          target="_blank"
                          rel="noreferrer"
                          className="text-sky-400 hover:text-sky-300 flex items-center space-x-1"
                        >
                          <span>Open Fullscreen</span>
                          <ExternalLink className="w-3 h-3" />
                        </a>
                      </div>
                    </div>
                  )}

                  {selectedVisualMode === "concept_game" && (
                    <InteractiveConceptGame topic={activeConceptToDisplay.name} subject={selectedSubject.name} />
                  )}

                  {selectedVisualMode === "diagram" && (
                    <div className="p-4 bg-slate-900 rounded-xl border border-slate-800 space-y-4">
                      <div className="flex items-center justify-between">
                        <div className="text-xs font-bold text-amber-300 flex items-center space-x-1.5">
                          <FileText className="w-3.5 h-3.5" />
                          <span>🖼️ Board Exam Standard Labeled Diagram & Vector Guide</span>
                        </div>
                        <span className="text-[10px] bg-indigo-950 text-indigo-300 px-2 py-0.5 rounded-full border border-indigo-800 font-semibold">
                          Examiner Marking Guide
                        </span>
                      </div>

                      {/* Render Visual Vector SVG tailored to active concept */}
                      <div className="bg-slate-50 p-3 rounded-xl border border-slate-200 flex justify-center items-center overflow-hidden">
                        {activeConceptToDisplay.name.toLowerCase().includes("evaporat") ||
                        activeConceptToDisplay.name.toLowerCase().includes("matter") ? (
                          <svg viewBox="0 0 540 220" className="w-full max-h-52 block">
                            <path d="M 120 70 Q 70 120 120 190 L 220 190 Q 270 120 220 70 Z" fill="#FDBA74" stroke="#C2410C" strokeWidth="3" />
                            <ellipse cx="170" cy="70" rx="50" ry="14" fill="#FED7AA" stroke="#C2410C" strokeWidth="2" />
                            <path d="M 124 100 Q 86 135 125 186 L 215 186 Q 254 135 216 100 Z" fill="#93C5FD" opacity="0.8" />
                            <text x="170" y="145" fontSize="12" fontWeight="bold" fill="#1E40AF" textAnchor="middle">Water (Cooler)</text>
                            <line x1="82" y1="130" x2="42" y2="120" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="3,3" />
                            <path d="M 42 116 L 30 120 L 42 124 Z" fill="#0284C7" />
                            <text x="35" y="105" fontSize="10" fontWeight="bold" fill="#0369A1">Vapor escaping</text>
                            <text x="35" y="140" fontSize="9" fill="#0284C7">via Microscopic Pores</text>
                            <line x1="258" y1="130" x2="298" y2="120" stroke="#0284C7" strokeWidth="2.5" strokeDasharray="3,3" />
                            <path d="M 298 116 L 310 120 L 298 124 Z" fill="#0284C7" />
                            <text x="312" y="115" fontSize="10" fontWeight="bold" fill="#0369A1">Latent Heat Drawn</text>
                            <text x="312" y="132" fontSize="9" fill="#0284C7">from Pot &amp; Water</text>
                            <rect x="330" y="20" width="195" height="180" rx="8" fill="#EFF6FF" stroke="#3B82F6" strokeWidth="1.5" />
                            <text x="340" y="42" fontSize="12" fontWeight="bold" fill="#1E40AF">4 Determinant Factors:</text>
                            <text x="340" y="70" fontSize="10.5" fill="#1E293B">1. Surface Area: High -&gt; Rate High</text>
                            <text x="340" y="95" fontSize="10.5" fill="#1E293B">2. Temperature: High -&gt; Rate High</text>
                            <text x="340" y="120" fontSize="10.5" fill="#1E293B">3. Wind Speed: High -&gt; Rate High</text>
                            <text x="340" y="145" fontSize="10.5" fill="#DC2626" fontWeight="bold">4. Humidity: High -&gt; Rate Low</text>
                            <text x="340" y="178" fontSize="9.5" fill="#059669" fontWeight="bold">Latent Heat: Q = m * L_v</text>
                          </svg>
                        ) : activeConceptToDisplay.name.toLowerCase().includes("atom") ||
                          activeConceptToDisplay.name.toLowerCase().includes("bohr") ||
                          activeConceptToDisplay.name.toLowerCase().includes("rutherford") ? (
                          <svg viewBox="0 0 540 220" className="w-full max-h-52 block">
                            <rect x="240" y="25" width="8" height="170" fill="#F59E0B" stroke="#B45309" strokeWidth="1.5" />
                            <text x="244" y="208" fontSize="10" fontWeight="bold" fill="#B45309" textAnchor="middle">Gold Foil (1000 atoms thick)</text>
                            <rect x="25" y="85" width="55" height="50" rx="6" fill="#1E293B" />
                            <text x="52" y="115" fontSize="11" fontWeight="bold" fill="#F8FAFC" textAnchor="middle">Alpha-Ray</text>
                            <text x="52" y="128" fontSize="8" fill="#94A3B8" textAnchor="middle">Source (He2+)</text>
                            <line x1="80" y1="95" x2="480" y2="95" stroke="#16A34A" strokeWidth="2.5" />
                            <path d="M 480 90 L 492 95 L 480 100 Z" fill="#16A34A" />
                            <text x="350" y="88" fontSize="10" fontWeight="bold" fill="#15803D">99.9% Pass Undeflected (Empty Space)</text>
                            <line x1="80" y1="125" x2="480" y2="125" stroke="#16A34A" strokeWidth="2.5" />
                            <path d="M 480 120 L 492 125 L 480 130 Z" fill="#16A34A" />
                            <path d="M 80 110 L 244 110 Q 255 108 380 60" fill="none" stroke="#2563EB" strokeWidth="2.5" />
                            <path d="M 380 55 L 392 56 L 385 67 Z" fill="#2563EB" />
                            <text x="320" y="48" fontSize="10" fontWeight="bold" fill="#1D4ED8">Deflected (Near Positive Nucleus)</text>
                            <path d="M 80 102 L 244 102 L 110 148" fill="none" stroke="#DC2626" strokeWidth="2.5" />
                            <path d="M 110 140 L 100 152 L 115 152 Z" fill="#DC2626" />
                            <text x="120" y="172" fontSize="10" fontWeight="bold" fill="#B91C1C">1 in 12,000 Rebounds (Direct Hit on Nucleus)</text>
                          </svg>
                        ) : activeConceptToDisplay.name.toLowerCase().includes("rational") ||
                          activeConceptToDisplay.name.toLowerCase().includes("irrational") ||
                          activeConceptToDisplay.name.toLowerCase().includes("linear") ||
                          activeConceptToDisplay.name.toLowerCase().includes("equation") ||
                          activeConceptToDisplay.name.toLowerCase().includes("coordinate") ||
                          activeConceptToDisplay.name.toLowerCase().includes("exponent") ||
                          activeConceptToDisplay.name.toLowerCase().includes("polynomial") ||
                          activeConceptToDisplay.name.toLowerCase().includes("factorization") ||
                          activeConceptToDisplay.name.toLowerCase().includes("number") ||
                          selectedSubject.name.toLowerCase().includes("math") ? (
                          <svg viewBox="0 0 540 220" className="w-full max-h-52 block">
                            <rect x="20" y="20" width="500" height="180" rx="14" fill="#F1F5F9" stroke="#64748B" strokeWidth="2" />
                            <text x="40" y="42" fontSize="13" fontWeight="bold" fill="#334155">Real Numbers Set (R)</text>
                            <ellipse cx="180" cy="115" rx="140" ry="65" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
                            <text x="180" y="80" fontSize="13" fontWeight="bold" fill="#1E40AF" textAnchor="middle">Rational Numbers Q (p/q, q != 0)</text>
                            <text x="180" y="105" fontSize="11" fill="#1D4ED8" textAnchor="middle">Integers Z (...-2, -1, 0, 1, 2...)</text>
                            <text x="180" y="125" fontSize="11" fill="#1D4ED8" textAnchor="middle">Fractions: 1/2, 3/8, -4/5</text>
                            <text x="180" y="145" fontSize="10.5" fill="#1E3A8A" textAnchor="middle">Repeating Decimals: 0.333... = 1/3</text>
                            <ellipse cx="400" cy="115" rx="95" ry="65" fill="#FEF3C7" stroke="#D97706" strokeWidth="2.5" />
                            <text x="400" y="80" fontSize="12.5" fontWeight="bold" fill="#92400E" textAnchor="middle">Irrational Q-prime</text>
                            <text x="400" y="105" fontSize="11" fill="#78350F" textAnchor="middle">Non-Terminating &amp; Non-Recurring</text>
                            <text x="400" y="150" fontSize="12" fontWeight="bold" fill="#B45309" textAnchor="middle">sqrt(2), sqrt(3), pi</text>
                          </svg>
                        ) : (
                          <svg viewBox="0 0 540 220" className="w-full max-h-52 block">
                            <rect x="180" y="70" width="160" height="70" rx="8" fill="#DBEAFE" stroke="#2563EB" strokeWidth="2.5" />
                            <text x="260" y="105" fontSize="14" fontWeight="bold" fill="#1E3A8A" textAnchor="middle">Mass (m = constant)</text>
                            <text x="260" y="125" fontSize="11" fill="#3B82F6" textAnchor="middle">Linear Momentum: p = mv</text>
                            <line x1="40" y1="165" x2="500" y2="165" stroke="#64748B" strokeWidth="3" />
                            <line x1="340" y1="105" x2="470" y2="105" stroke="#EA580C" strokeWidth="4" />
                            <path d="M 470 98 L 485 105 L 470 112 Z" fill="#EA580C" />
                            <text x="410" y="95" fontSize="12" fontWeight="bold" fill="#C2410C">F_net = m * a</text>
                            <line x1="260" y1="45" x2="360" y2="45" stroke="#0284C7" strokeWidth="3" strokeDasharray="4,3" />
                            <path d="M 360 40 L 372 45 L 360 50 Z" fill="#0284C7" />
                            <text x="310" y="38" fontSize="11" fontWeight="bold" fill="#0369A1">Acceleration (a proportional to F)</text>
                            <line x1="260" y1="70" x2="260" y2="15" stroke="#16A34A" strokeWidth="2.5" />
                            <path d="M 255 15 L 260 3 L 265 15 Z" fill="#16A34A" />
                            <text x="272" y="22" fontSize="11" fontWeight="bold" fill="#15803D">Normal Force (N)</text>
                            <line x1="260" y1="140" x2="260" y2="195" stroke="#DC2626" strokeWidth="2.5" />
                            <path d="M 255 195 L 260 207 L 265 195 Z" fill="#DC2626" />
                            <text x="272" y="200" fontSize="11" fontWeight="bold" fill="#B91C1C">Weight (W = m * g)</text>
                            <rect x="20" y="15" width="140" height="42" rx="6" fill="#FEF3C7" stroke="#F59E0B" strokeWidth="1.5" />
                            <text x="26" y="30" fontSize="9.5" fontWeight="bold" fill="#92400E">Board Exam Standard:</text>
                            <text x="26" y="46" fontSize="9" fill="#78350F">Always draw F_net and W = mg</text>
                          </svg>
                        )}
                      </div>

                      <div className="p-3 bg-white rounded-xl text-slate-900 font-sans text-xs">
                        <div className="border border-indigo-200 rounded-lg p-2.5 bg-indigo-50/50">
                          <span className="font-bold text-indigo-900">Examiner Scoring Keyword Guidelines:</span>
                          <ul className="list-disc pl-5 mt-1 space-y-0.5 text-[11px] text-indigo-950">
                            <li><strong>Directional Vectors:</strong> State arrows explicitly showing resultant forces and normal reactions</li>
                            <li><strong>SI Dimensions:</strong> Mandatory mention of units (e.g., N, kg·m/s, J/g, m/s²)</li>
                            <li><strong>Physical Boundary:</strong> Mark high-kinetic vs low-kinetic boundaries clearly</li>
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </div>

              {/* 4. Conversational Explanation */}
              <div className="space-y-3">
                <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider flex items-center space-x-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-indigo-600" />
                  <span>Teacher's Plain English Breakdown & Physical Mechanism</span>
                </h4>
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 text-xs text-slate-800 leading-relaxed font-sans whitespace-pre-line">
                  {activeConceptToDisplay.teacherExplanation}
                </div>
              </div>

              {/* 5. Student Private Notes & Revision Pointers Box */}
              <div className="p-5 rounded-3xl bg-amber-50/80 border border-amber-300 space-y-3 shadow-sm">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-amber-200 pb-2">
                  <div className="flex items-center space-x-2">
                    <FileText className="w-4 h-4 text-amber-700" />
                    <div>
                      <h4 className="text-xs font-black uppercase tracking-wider text-amber-950">
                        My Personal Study Notes & Pointers
                      </h4>
                      <p className="text-[10px] text-amber-800">
                        Private to your profile • Automatically available on your next login
                      </p>
                    </div>
                  </div>
                  {notesSaveStatus && (
                    <span className="text-[10px] font-bold text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-full border border-emerald-300 self-start sm:self-auto">
                      ✓ {notesSaveStatus}
                    </span>
                  )}
                </div>

                <textarea
                  rows={4}
                  value={studentNotes}
                  onChange={(e) => setStudentNotes(e.target.value)}
                  placeholder={`Write your personal formulas, memory mnemonics, or revision pointers for ${activeConceptToDisplay.name} here...`}
                  className="w-full p-3 text-xs border border-amber-300 rounded-xl focus:ring-2 focus:ring-amber-500 bg-white text-slate-900 outline-none"
                ></textarea>

                <div className="flex items-center justify-between flex-wrap gap-2">
                  <div className="flex space-x-2">
                    <button
                      onClick={handleSaveNotes}
                      className="px-4 py-2 bg-amber-600 hover:bg-amber-700 text-white font-bold text-xs rounded-xl transition shadow flex items-center space-x-1.5"
                    >
                      <span>💾 Save My Notes</span>
                    </button>
                    <button
                      onClick={handleDownloadNotes}
                      className="px-3 py-2 bg-white hover:bg-amber-100 text-amber-900 border border-amber-300 font-bold text-xs rounded-xl transition"
                    >
                      <span>📥 Download (.txt)</span>
                    </button>
                  </div>
                  <span className="text-[10px] text-amber-800 font-medium">
                    Topic: <strong>{activeConceptToDisplay.name}</strong>
                  </span>
                </div>
              </div>

              {/* Everyday Analogies */}
              {activeConceptToDisplay.analogies && activeConceptToDisplay.analogies.length > 0 && (
                <div className="space-y-2">
                  <h4 className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Everyday Real-World Analogies:
                  </h4>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {activeConceptToDisplay.analogies.map((an, idx) => (
                      <div
                        key={idx}
                        className="p-3 bg-amber-50/70 border border-amber-200 rounded-xl text-[11px] text-amber-900 leading-snug"
                      >
                        💡 {an}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Key Formulas & Units */}
              {activeConceptToDisplay.keyFormulas && activeConceptToDisplay.keyFormulas.length > 0 && (
                <div className="p-4 rounded-2xl bg-indigo-50/60 border border-indigo-200 space-y-2">
                  <div className="text-xs font-bold text-indigo-950 uppercase tracking-wider">
                    Core Mathematical Formulas & SI Units:
                  </div>
                  <ul className="space-y-1 text-xs text-indigo-900 font-mono font-medium">
                    {activeConceptToDisplay.keyFormulas.map((f, i) => (
                      <li key={i} className="flex items-center space-x-2">
                        <span className="text-indigo-500 font-bold">›</span>
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Progressive Interactive Examples Loop */}
              <div className="space-y-3 pt-2 border-t border-slate-100">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider flex items-center space-x-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Progressive Examples & Socratic Check</span>
                  </h4>
                  <span className="text-[11px] font-semibold text-slate-500">
                    Showing {Math.min(revealedExamplesCount, activeConceptToDisplay.examples.length)} of{" "}
                    {activeConceptToDisplay.examples.length} examples
                  </span>
                </div>

                <div className="space-y-3">
                  {activeConceptToDisplay.examples.slice(0, revealedExamplesCount).map((ex, index) => (
                    <div
                      key={index}
                      className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-indigo-700">{ex.title}</span>
                        <span className="text-[10px] font-semibold bg-slate-100 text-slate-600 px-2 py-0.5 rounded-full">
                          Example #{index + 1}
                        </span>
                      </div>
                      <div className="text-xs font-medium text-slate-800 bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                        <strong>Scenario:</strong> {ex.scenario}
                      </div>
                      <div className="text-xs text-slate-600 leading-relaxed">
                        <strong>Explanation:</strong> {ex.explanation}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Socratic Confirmation Box */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-3">
                  <div className="text-xs text-slate-700 text-center sm:text-left">
                    <span className="font-bold">Student Check:</span> Did you understand this concept, or would you like another example?
                  </div>
                  <div className="flex space-x-2">
                    {revealedExamplesCount < activeConceptToDisplay.examples.length && (
                      <button
                        onClick={() => setRevealedExamplesCount((prev) => prev + 1)}
                        className="px-3 py-1.5 text-xs font-bold text-indigo-700 bg-indigo-100 hover:bg-indigo-200 rounded-xl transition"
                      >
                        Explain with another real-life example
                      </button>
                    )}
                    <button
                      onClick={() => setStudentMasteryStatus("mastered")}
                      className={`px-3.5 py-1.5 text-xs font-bold rounded-xl transition flex items-center space-x-1 ${
                        studentMasteryStatus === "mastered"
                          ? "bg-emerald-600 text-white"
                          : "bg-emerald-100 hover:bg-emerald-200 text-emerald-800"
                      }`}
                    >
                      <CheckCircle className="w-3.5 h-3.5" />
                      <span>{studentMasteryStatus === "mastered" ? "Concept Understood!" : "I Understood!"}</span>
                    </button>
                  </div>
                </div>

                {studentMasteryStatus === "mastered" && (
                  <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center justify-between">
                    <div className="text-xs font-medium">
                      🎉 <strong>Superb!</strong> You have confirmed understanding of <em>{activeConceptToDisplay.name}</em>.
                      Ready to test your subjective problem solving?
                    </div>
                    <button
                      onClick={() => onNavigateToGrader(selectedChapter.id)}
                      className="px-3.5 py-1.5 bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold rounded-xl shadow transition"
                    >
                      Go to Grader ➔
                    </button>
                  </div>
                )}
              </div>

              {/* Authentic References & Links */}
              {activeConceptToDisplay.authenticReferences && activeConceptToDisplay.authenticReferences.length > 0 && (
                <div className="pt-3 border-t border-slate-100">
                  <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-2">
                    Verified Authentic Curriculum References:
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {activeConceptToDisplay.authenticReferences.map((ref, i) => (
                      <a
                        key={i}
                        href={ref.url}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[11px] font-semibold text-indigo-600 hover:text-indigo-800 bg-indigo-50 hover:bg-indigo-100 px-3 py-1 rounded-xl border border-indigo-200 flex items-center space-x-1.5 transition"
                      >
                        <span>{ref.title}</span>
                        <ExternalLink className="w-3 h-3" />
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
