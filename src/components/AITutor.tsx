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
  Calculator
} from "lucide-react";
import { CURRICULUM_DATA, AVAILABLE_BOARDS, Subject, Chapter, ConceptDetail } from "@/lib/curriculum";

// 3D Spatial Interactive Explorer Component (Client-Side WebGL / 3D Canvas)
const Interactive3DViewer: React.FC<{ topic: string }> = ({ topic }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [isSpinning, setIsSpinning] = useState(true);
  const [zoom, setZoom] = useState(1.0);
  const isDraggingRef = useRef(false);
  const lastMouseRef = useRef({ x: 0, y: 0 });
  const rotRef = useRef({ x: 0.35, y: -0.55 });
  const isSpinningRef = useRef(true);
  const zoomRef = useRef(1.0);

  useEffect(() => {
    isSpinningRef.current = isSpinning;
  }, [isSpinning]);

  useEffect(() => {
    zoomRef.current = zoom;
  }, [zoom]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    let animId: number;
    let tick = 0;

    const render = () => {
      tick += 0.03;
      if (isSpinningRef.current && !isDraggingRef.current) {
        rotRef.current.y += 0.008;
      }
      const rX = rotRef.current.x;
      const rY = rotRef.current.y;
      const zScale = zoomRef.current;

      ctx.clearRect(0, 0, canvas.width, canvas.height);

      const project = (p: { x: number; y: number; z: number }) => {
        const cosY = Math.cos(rY), sinY = Math.sin(rY);
        const x1 = p.x * cosY + p.z * sinY;
        const z1 = -p.x * sinY + p.z * cosY;

        const cosX = Math.cos(rX), sinX = Math.sin(rX);
        const y2 = p.y * cosX - z1 * sinX;
        const z2 = p.y * sinX + z1 * cosX;

        const d = 380;
        const scale = (d / (d + z2)) * zScale;
        return {
          x: canvas.width / 2 + x1 * scale,
          y: canvas.height / 2 - y2 * scale,
          z: z2,
          scale: scale,
        };
      };

      const topLower = topic.toLowerCase();

      if (topLower.includes("evaporat") || topLower.includes("matter")) {
        // H2O Molecular Model in 3D
        const bondLen = 65;
        const thetaHalf = (104.5 / 2) * Math.PI / 180;
        const oPos = { x: 0, y: 15, z: 0 };
        const h1Pos = { x: -bondLen * Math.sin(thetaHalf), y: 15 - bondLen * Math.cos(thetaHalf), z: 0 };
        const h2Pos = { x: bondLen * Math.sin(thetaHalf), y: 15 - bondLen * Math.cos(thetaHalf), z: 0 };

        // Escaping Vapor Dots
        for (let v = 0; v < 16; v++) {
          const vx = Math.sin(tick + v) * 70;
          const vy = -40 - ((tick * 15 + v * 12) % 110);
          const vz = Math.cos(tick * 0.8 + v) * 70;
          const prVap = project({ x: vx, y: vy, z: vz });
          ctx.fillStyle = "rgba(252, 211, 77, 0.75)";
          ctx.beginPath();
          ctx.arc(prVap.x, prVap.y, 2.5 * prVap.scale, 0, Math.PI * 2);
          ctx.fill();
        }

        // Bonds
        [h1Pos, h2Pos].forEach((h) => {
          const prO = project(oPos);
          const prH = project(h);
          ctx.strokeStyle = "#94A3B8";
          ctx.lineWidth = 6 * ((prO.scale + prH.scale) / 2);
          ctx.beginPath();
          ctx.moveTo(prO.x, prO.y);
          ctx.lineTo(prH.x, prH.y);
          ctx.stroke();
        });

        // Oxygen (Red)
        const prO = project(oPos);
        const rO = 32 * prO.scale;
        const gradO = ctx.createRadialGradient(prO.x - rO * 0.3, prO.y - rO * 0.3, rO * 0.1, prO.x, prO.y, rO);
        gradO.addColorStop(0, "#FFFFFF");
        gradO.addColorStop(0.3, "#EF4444");
        gradO.addColorStop(1, "#991B1B");
        ctx.fillStyle = gradO;
        ctx.beginPath();
        ctx.arc(prO.x, prO.y, rO, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "bold 11px sans-serif";
        ctx.textAlign = "center";
        ctx.fillText("O", prO.x, prO.y + 4);

        // Hydrogens (White/Cyan)
        [h1Pos, h2Pos].forEach((h) => {
          const prH = project(h);
          const rH = 20 * prH.scale;
          const gradH = ctx.createRadialGradient(prH.x - rH * 0.3, prH.y - rH * 0.3, rH * 0.1, prH.x, prH.y, rH);
          gradH.addColorStop(0, "#FFFFFF");
          gradH.addColorStop(0.3, "#BAE6FD");
          gradH.addColorStop(1, "#0284C7");
          ctx.fillStyle = gradH;
          ctx.beginPath();
          ctx.arc(prH.x, prH.y, rH, 0, Math.PI * 2);
          ctx.fill();
          ctx.fillStyle = "#FFFFFF";
          ctx.font = "bold 9px sans-serif";
          ctx.fillText("H", prH.x, prH.y + 3);
        });
      } else if (topLower.includes("atom") || topLower.includes("bohr") || topLower.includes("rutherford")) {
        // Bohr Quantized Atom
        const prN = project({ x: 0, y: 0, z: 0 });
        const rN = 16 * prN.scale;
        const gradN = ctx.createRadialGradient(prN.x - rN * 0.3, prN.y - rN * 0.3, rN * 0.1, prN.x, prN.y, rN);
        gradN.addColorStop(0, "#FFFFFF");
        gradN.addColorStop(0.3, "#EF4444");
        gradN.addColorStop(1, "#991B1B");
        ctx.fillStyle = gradN;
        ctx.beginPath();
        ctx.arc(prN.x, prN.y, rN, 0, Math.PI * 2);
        ctx.fill();

        // Tilted Rings
        const shells = [
          { r: 42, tiltX: 0, tiltY: 0, color: "rgba(56, 189, 248, 0.45)" },
          { r: 75, tiltX: 0.9, tiltY: 0.4, color: "rgba(244, 114, 182, 0.45)" },
          { r: 105, tiltX: -0.9, tiltY: 0.8, color: "rgba(52, 211, 153, 0.45)" },
        ];
        shells.forEach((s) => {
          ctx.strokeStyle = s.color;
          ctx.lineWidth = 1.5;
          ctx.beginPath();
          for (let i = 0; i <= 36; i++) {
            const th = (i / 36) * Math.PI * 2;
            const x0 = s.r * Math.cos(th);
            const y0 = s.r * Math.sin(th);
            const y1 = y0 * Math.cos(s.tiltX);
            const z1 = y0 * Math.sin(s.tiltX);
            const x2 = x0 * Math.cos(s.tiltY) + z1 * Math.sin(s.tiltY);
            const z2 = -x0 * Math.sin(s.tiltY) + z1 * Math.cos(s.tiltY);
            const pt = project({ x: x2, y: y1, z: z2 });
            if (i === 0) ctx.moveTo(pt.x, pt.y);
            else ctx.lineTo(pt.x, pt.y);
          }
          ctx.stroke();
        });
      } else if (
        topLower.includes("rational") ||
        topLower.includes("irrational") ||
        topLower.includes("linear") ||
        topLower.includes("equation") ||
        topLower.includes("coordinate") ||
        topLower.includes("exponent") ||
        topLower.includes("polynomial") ||
        topLower.includes("factorization") ||
        topLower.includes("number")
      ) {
        // 3D Cartesian Coordinate System with Axes & Vectors
        // X-axis (Red)
        const pX1 = project({ x: -110, y: 0, z: 0 });
        const pX2 = project({ x: 110, y: 0, z: 0 });
        ctx.strokeStyle = "#EF4444";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(pX1.x, pX1.y);
        ctx.lineTo(pX2.x, pX2.y);
        ctx.stroke();
        ctx.fillStyle = "#EF4444";
        ctx.font = "bold 11px sans-serif";
        ctx.fillText("+X (Real Axis)", pX2.x + 4, pX2.y);

        // Y-axis (Green)
        const pY1 = project({ x: 0, y: -90, z: 0 });
        const pY2 = project({ x: 0, y: 90, z: 0 });
        ctx.strokeStyle = "#10B981";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(pY1.x, pY1.y);
        ctx.lineTo(pY2.x, pY2.y);
        ctx.stroke();
        ctx.fillStyle = "#10B981";
        ctx.fillText("+Y (Ordinate)", pY2.x, pY2.y - 8);

        // Z-axis (Blue)
        const pZ1 = project({ x: 0, y: 0, z: -110 });
        const pZ2 = project({ x: 0, y: 0, z: 110 });
        ctx.strokeStyle = "#3B82F6";
        ctx.lineWidth = 2.5;
        ctx.beginPath();
        ctx.moveTo(pZ1.x, pZ1.y);
        ctx.lineTo(pZ2.x, pZ2.y);
        ctx.stroke();
        ctx.fillStyle = "#3B82F6";
        ctx.fillText("+Z (Depth)", pZ2.x + 4, pZ2.y);

        // Grid in X-Z Plane
        ctx.strokeStyle = "rgba(100, 116, 139, 0.25)";
        ctx.lineWidth = 1;
        for (let g = -80; g <= 80; g += 40) {
          const g1 = project({ x: g, y: 0, z: -80 });
          const g2 = project({ x: g, y: 0, z: 80 });
          ctx.beginPath();
          ctx.moveTo(g1.x, g1.y);
          ctx.lineTo(g2.x, g2.y);
          ctx.stroke();

          const g3 = project({ x: -80, y: 0, z: g });
          const g4 = project({ x: 80, y: 0, z: g });
          ctx.beginPath();
          ctx.moveTo(g3.x, g3.y);
          ctx.lineTo(g4.x, g4.y);
          ctx.stroke();
        }

        // 3D Linear Plane Surface
        const pl1 = project({ x: -70, y: -30, z: -70 });
        const pl2 = project({ x: 70, y: 40, z: -70 });
        const pl3 = project({ x: 70, y: 40, z: 70 });
        const pl4 = project({ x: -70, y: -30, z: 70 });
        ctx.fillStyle = "rgba(168, 85, 247, 0.25)";
        ctx.beginPath();
        ctx.moveTo(pl1.x, pl1.y);
        ctx.lineTo(pl2.x, pl2.y);
        ctx.lineTo(pl3.x, pl3.y);
        ctx.lineTo(pl4.x, pl4.y);
        ctx.closePath();
        ctx.fill();
        ctx.strokeStyle = "#A855F7";
        ctx.lineWidth = 2;
        ctx.stroke();

        // Origin Marker (0,0,0)
        const pr0 = project({ x: 0, y: 0, z: 0 });
        ctx.fillStyle = "#F59E0B";
        ctx.beginPath();
        ctx.arc(pr0.x, pr0.y, 4 * pr0.scale, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#F8FAFC";
        ctx.font = "bold 9px sans-serif";
        ctx.fillText("O(0,0,0)", pr0.x + 8, pr0.y + 4);
      } else {
        // Newton 2nd Law (Incline Plane, Block, Vectors)
        const rad = (25 * Math.PI) / 180;
        const rampLen = 130;
        const rH = rampLen * Math.sin(rad);
        const rB = rampLen * Math.cos(rad);

        // Ground grid
        for (let gx = -80; gx <= 80; gx += 40) {
          const pt1 = project({ x: gx, y: -35, z: -60 });
          const pt2 = project({ x: gx, y: -35, z: 60 });
          ctx.strokeStyle = "#1E293B";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(pt1.x, pt1.y);
          ctx.lineTo(pt2.x, pt2.y);
          ctx.stroke();
        }

        // Ramp surface
        const p1 = project({ x: -rB / 2, y: -35, z: -35 });
        const p2 = project({ x: rB / 2, y: -35 + rH, z: -35 });
        const p3 = project({ x: rB / 2, y: -35 + rH, z: 35 });
        const p4 = project({ x: -rB / 2, y: -35, z: 35 });

        ctx.fillStyle = "rgba(56, 189, 248, 0.22)";
        ctx.beginPath();
        ctx.moveTo(p1.x, p1.y);
        ctx.lineTo(p2.x, p2.y);
        ctx.lineTo(p3.x, p3.y);
        ctx.lineTo(p4.x, p4.y);
        ctx.closePath();
        ctx.fill();

        // Cart
        const cartPt = project({ x: 0, y: -35 + rH / 2 + 10, z: 0 });
        const bSize = 22 * cartPt.scale;
        ctx.fillStyle = "#2563EB";
        ctx.strokeStyle = "#60A5FA";
        ctx.lineWidth = 2;
        ctx.fillRect(cartPt.x - bSize / 2, cartPt.y - bSize / 2, bSize, bSize);
        ctx.strokeRect(cartPt.x - bSize / 2, cartPt.y - bSize / 2, bSize, bSize);

        // Applied Force Arrow (Amber)
        const fEnd = project({ x: 45 * Math.cos(rad), y: -35 + rH / 2 + 10 + 45 * Math.sin(rad), z: 0 });
        ctx.strokeStyle = "#F59E0B";
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.moveTo(cartPt.x, cartPt.y);
        ctx.lineTo(fEnd.x, fEnd.y);
        ctx.stroke();
      }

      animId = requestAnimationFrame(render);
    };

    render();
    return () => cancelAnimationFrame(animId);
  }, [topic]);

  const handleMouseDown = (e: React.MouseEvent) => {
    isDraggingRef.current = true;
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDraggingRef.current) return;
    const dx = e.clientX - lastMouseRef.current.x;
    const dy = e.clientY - lastMouseRef.current.y;
    lastMouseRef.current = { x: e.clientX, y: e.clientY };
    rotRef.current.y += dx * 0.012;
    rotRef.current.x = Math.max(-1.3, Math.min(1.3, rotRef.current.x + dy * 0.012));
  };

  const handleMouseUp = () => {
    isDraggingRef.current = false;
  };

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-900 p-2.5 rounded-xl border border-slate-800 text-xs">
        <div className="flex items-center space-x-2">
          <span className="font-bold text-sky-400">🌐 3D Spatial Interactive Explorer</span>
          <span className="text-[10px] bg-slate-800 text-emerald-400 px-2 py-0.5 rounded-full font-mono border border-emerald-800/50">
            Client WebGL 3D
          </span>
        </div>
        <div className="flex items-center space-x-1.5">
          <button
            onClick={() => setIsSpinning(!isSpinning)}
            className="px-2.5 py-1 bg-indigo-600 hover:bg-indigo-700 text-white rounded-lg font-bold text-[11px] transition shadow"
          >
            {isSpinning ? "⏸ Pause Spin" : "▶ Auto-Spin"}
          </button>
          <button
            onClick={() => setZoom((z) => Math.min(2.0, z * 1.15))}
            className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-bold text-[11px] border border-slate-700"
          >
            🔍 +
          </button>
          <button
            onClick={() => setZoom((z) => Math.max(0.5, z * 0.85))}
            className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-bold text-[11px] border border-slate-700"
          >
            🔍 -
          </button>
          <button
            onClick={() => {
              rotRef.current = { x: 0.35, y: -0.55 };
              setZoom(1.0);
            }}
            className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg font-bold text-[11px] border border-slate-700"
          >
            ↺ Reset
          </button>
        </div>
      </div>

      <div
        className="relative h-60 bg-gradient-to-b from-slate-900 to-slate-950 rounded-xl border border-slate-800 overflow-hidden cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
      >
        <canvas ref={canvasRef} width={580} height={240} className="w-full h-full block" />
        <div className="absolute bottom-2 left-3 text-[10px] text-slate-500 pointer-events-none">
          🖱️ Click & drag anywhere to rotate 3D view • Scroll to zoom
        </div>
      </div>

      <div className="flex justify-between items-center text-[11px] text-slate-400 px-1">
        <span>🌐 <strong>3D Spatial Visualizer</strong> • Client-side 3D model engine</span>
        <a
          href="https://www.geogebra.org/3d"
          target="_blank"
          rel="noreferrer"
          className="text-sky-400 hover:text-sky-300 flex items-center space-x-1 font-semibold"
        >
          <span>Open External GeoGebra / MolView in New Tab</span>
          <ExternalLink className="w-3 h-3" />
        </a>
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
  const [selectedVisualMode, setSelectedVisualMode] = useState<"canvas_sim" | "workflow" | "phet" | "explorer3d" | "diagram">("canvas_sim");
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
                    onClick={() => setSelectedVisualMode("explorer3d")}
                    className={`py-2 px-2 rounded-xl text-[11px] font-bold transition flex items-center justify-center space-x-1 ${
                      selectedVisualMode === "explorer3d"
                        ? "bg-sky-600 text-white shadow"
                        : "text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    <span>🌐 4. 3D Model</span>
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

                  {selectedVisualMode === "explorer3d" && (
                    <Interactive3DViewer topic={activeConceptToDisplay.name} />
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
