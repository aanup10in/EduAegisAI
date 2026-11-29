"""
EduAegis Interactive Visual, Diagram & 3D Simulation Engine
Provides 5 multi-modal interactive learning modes/sources for curriculum concepts:
1. 🎮 Hands-On Interactive HTML5 Canvas Simulation Lab with real-time sliders and dynamic physics/chemistry calculations
2. 📊 Visual Step-by-Step Concept Workflow & Mechanism Map (Mermaid / Flow Architecture)
3. 🔬 PhET Interactive Virtual Lab Embed (University of Colorado Boulder)
4. 🌐 3D Interactive Virtual Science & Math Explorer (Client-Side WebGL/Canvas 3D Engine with Drag Rotation & Zoom)
5. 🖼️ High-Resolution Labeled Board Exam Diagram & Technical Anatomy Guide (Pure Vector SVG HTML)
"""

import textwrap
from typing import Dict, Any, List

def wrap_svg_diagram(svg_code: str, title: str = "Board Exam Standard Labeled Diagram") -> str:
    """
    Wraps an SVG diagram inside a self-contained HTML card for components.html rendering.
    Completely eliminates Markdown indentation parsing bugs and prevents raw code leakage.
    """
    clean_svg = textwrap.dedent(svg_code).strip()
    return f"""<!DOCTYPE html>
<html>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<style>
  * {{ box-sizing: border-box; margin: 0; padding: 0; }}
  body {{
    background: #F8FAFC;
    font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
    display: flex;
    justify-content: center;
    align-items: center;
    padding: 4px;
    margin: 0;
    overflow: hidden;
  }}
  .card {{
    width: 100%;
    max-width: 580px;
    background: #FFFFFF;
    border: 1.5px solid #CBD5E1;
    border-radius: 12px;
    box-shadow: 0 2px 6px rgba(0,0,0,0.04);
    padding: 8px 12px 10px 12px;
  }}
  .card-header {{
    display: flex;
    justify-content: space-between;
    align-items: center;
    border-bottom: 1px solid #E2E8F0;
    padding-bottom: 6px;
    margin-bottom: 6px;
  }}
  .card-title {{
    font-size: 11.5px;
    font-weight: 800;
    color: #1E3A8A;
  }}
  .card-badge {{
    background: #EFF6FF;
    color: #2563EB;
    border: 1px solid #BFDBFE;
    padding: 1px 7px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 700;
  }}
  .svg-wrap {{
    width: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
  }}
  svg {{
    width: 100%;
    height: auto;
    max-height: 200px;
    display: block;
  }}
</style>
</head>
<body>
  <div class="card">
    <div class="card-header">
      <span class="card-title">🖼️ {title}</span>
      <span class="card-badge">Examiner Marking Guide</span>
    </div>
    <div class="svg-wrap">
      {clean_svg}
    </div>
  </div>
</body>
</html>"""


def get_interactive_visual_bundle(active_topic: str, subject: str = "Physics", class_num: int = 9) -> Dict[str, Any]:
    """
    Returns an enriched interactive visual bundle tailored to the active topic.
    Includes:
    - simulation_html: Hands-on interactive 2D simulation lab
    - workflow_mermaid: Step-by-step mechanism workflow diagram
    - phet_url: Verified PhET Nobel simulation URL
    - explorer_3d_url: External full-screen 3D resource URL (GeoGebra / MolView)
    - model_3d_html: Standalone client-side 3D interactive model with drag-to-rotate & zoom
    - diagram_svg: Raw vector SVG string
    - diagram_svg_html: Clean HTML-wrapped vector diagram for components.html (zero code leak)
    - learning_sources: List of 5 multi-modal learning modalities
    """
    top_clean = (active_topic or "").strip().lower()
    subj_clean = (subject or "").strip().lower()

    # Domain Flags based on Subject Filter or Topic Keywords
    is_chem = ("chem" in subj_clean) or any(k in top_clean for k in [
        "evaporat", "latent heat", "cooling", "states of matter", "state of matter", "phase transition", 
        "matter in our surroundings", "atom", "molecule", "chemical formula", 
        "structure of the atom", "bohr", "rutherford", "electron", "proton", "neutron", "reaction", "acid", "base", "salt"
    ])

    is_math = ("math" in subj_clean) or any(k in top_clean for k in [
        "rational", "irrational", "linear equation", "two variables", "exponent", 
        "polynomial", "factorization", "coordinate", "graph", "real number", "number system", "algebra", "geometry"
    ])

    is_phys = ("phys" in subj_clean) or any(k in top_clean for k in [
        "newton", "momentum", "f = ma", "f=ma", "inertia", "first law", "second law", "third law",
        "gravitation", "floatation", "work", "energy", "power", "sound", "wave", "force", "motion", "velocity", "acceleration"
    ])

    is_bio = ("bio" in subj_clean) or any(k in top_clean for k in [
        "cell", "tissue", "photosynthesis", "respiration", "dna", "heredity", "nephron", 
        "circulation", "microorganism", "crop", "living organism", "life process", "mitochondria", 
        "chloroplast", "xylem", "phloem", "mendel", "chromosome", "osmosis", "turgor"
    ])

    # 1. NEWTON'S LAWS & FORCES (PHYSICS)
    if (is_phys and not ("chem" in subj_clean or "math" in subj_clean)) or any(k in top_clean for k in ["newton", "momentum", "f = ma", "f=ma", "inertia", "gravitation", "floatation", "work", "energy", "power", "sound", "force", "motion"]):
        simulation_html = """
        <div style="background: #0F172A; border-radius: 14px; padding: 16px; color: #F8FAFC; font-family: system-ui, sans-serif;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #334155; padding-bottom: 8px; margin-bottom: 12px;">
                <span style="font-weight: 800; font-size: 13.5px; color: #38BDF8;">🎮 Interactive Lab: Newton's 2nd Law (F = ma) Simulator</span>
                <span style="background: #1E293B; border: 1px solid #475569; padding: 2px 8px; border-radius: 999px; font-size: 11px; color: #A7F3D0;">Live Real-Time Physics</span>
            </div>
            <div style="display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 12px;">
                <div style="flex: 1; min-width: 150px;">
                    <label style="font-size: 11.5px; color: #94A3B8; font-weight: 700;">Applied Force (F): <span id="val-force" style="color: #F59E0B; font-weight: 800;">40 N</span></label>
                    <input type="range" id="slider-force" min="0" max="100" value="40" oninput="updatePhysics()" style="width: 100%; accent-color: #F59E0B;">
                </div>
                <div style="flex: 1; min-width: 150px;">
                    <label style="font-size: 11.5px; color: #94A3B8; font-weight: 700;">Object Mass (m): <span id="val-mass" style="color: #60A5FA; font-weight: 800;">5 kg</span></label>
                    <input type="range" id="slider-mass" min="1" max="25" value="5" oninput="updatePhysics()" style="width: 100%; accent-color: #60A5FA;">
                </div>
                <div style="flex: 1; min-width: 150px;">
                    <label style="font-size: 11.5px; color: #94A3B8; font-weight: 700;">Impact Time (Δt): <span id="val-time" style="color: #34D399; font-weight: 800;">0.5 s</span></label>
                    <input type="range" id="slider-time" min="0.1" max="2.0" step="0.1" value="0.5" oninput="updatePhysics()" style="width: 100%; accent-color: #34D399;">
                </div>
            </div>
            
            <!-- Live Canvas -->
            <canvas id="simCanvas" width="580" height="150" style="background: #1E293B; border-radius: 10px; border: 1px solid #334155; width: 100%; display: block;"></canvas>
            
            <!-- Live Calculated Readouts -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-top: 12px;">
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #38BDF8;">
                    <div style="font-size: 10px; color: #94A3B8;">ACCELERATION (a = F/m)</div>
                    <div id="disp-accel" style="font-size: 14px; font-weight: 800; color: #38BDF8;">8.00 m/s²</div>
                </div>
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #F59E0B;">
                    <div style="font-size: 10px; color: #94A3B8;">VELOCITY (v = a·t)</div>
                    <div id="disp-vel" style="font-size: 14px; font-weight: 800; color: #F59E0B;">4.00 m/s</div>
                </div>
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #A855F7;">
                    <div style="font-size: 10px; color: #94A3B8;">MOMENTUM (p = m·v)</div>
                    <div id="disp-mom" style="font-size: 14px; font-weight: 800; color: #C084FC;">20.00 kg·m/s</div>
                </div>
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #34D399;">
                    <div style="font-size: 10px; color: #94A3B8;">PEAK IMPACT FORCE</div>
                    <div id="disp-impact" style="font-size: 14px; font-weight: 800; color: #34D399;">40.0 N (Cushioned)</div>
                </div>
            </div>
            
            <div style="display: flex; gap: 8px; margin-top: 10px;">
                <button onclick="togglePlay()" id="btn-play" style="background: #2563EB; color: white; border: none; padding: 6px 14px; border-radius: 6px; font-weight: 700; font-size: 12px; cursor: pointer;">▶ Start Animation</button>
                <button onclick="resetSim()" style="background: #475569; color: white; border: none; padding: 6px 14px; border-radius: 6px; font-weight: 700; font-size: 12px; cursor: pointer;">↺ Reset</button>
            </div>
        </div>

        <script>
            var canvas = document.getElementById('simCanvas');
            var ctx = canvas.getContext('2d');
            var posX = 40;
            var velX = 0;
            var isRunning = false;
            var animId = null;

            function updatePhysics() {
                var F = parseFloat(document.getElementById('slider-force').value);
                var m = parseFloat(document.getElementById('slider-mass').value);
                var dt = parseFloat(document.getElementById('slider-time').value);

                document.getElementById('val-force').innerText = F + ' N';
                document.getElementById('val-mass').innerText = m + ' kg';
                document.getElementById('val-time').innerText = dt.toFixed(1) + ' s';

                var a = F / m;
                var v = a * dt;
                var p = m * v;
                var impactForce = dt > 0 ? (p / dt) : F;

                document.getElementById('disp-accel').innerText = a.toFixed(2) + ' m/s²';
                document.getElementById('disp-vel').innerText = v.toFixed(2) + ' m/s';
                document.getElementById('disp-mom').innerText = p.toFixed(2) + ' kg·m/s';
                document.getElementById('disp-impact').innerText = impactForce.toFixed(1) + ' N ' + (dt >= 0.8 ? '(Cushioned ✨)' : '(Sharp ⚠️)');

                drawScene(a, F, m);
            }

            function drawScene(a, F, m) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // Track
                ctx.strokeStyle = '#475569';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(10, 115);
                ctx.lineTo(canvas.width - 10, 115);
                ctx.stroke();

                // Hash marks on track
                for (var x = 20; x < canvas.width; x += 40) {
                    ctx.beginPath();
                    ctx.moveTo(x, 115);
                    ctx.lineTo(x, 125);
                    ctx.strokeStyle = '#334155';
                    ctx.stroke();
                }

                // Cart
                var cartW = 60 + (m * 2);
                var cartH = 34;
                var cartY = 115 - cartH - 10;

                ctx.fillStyle = '#3B82F6';
                ctx.beginPath();
                ctx.roundRect(posX, cartY, cartW, cartH, 6);
                ctx.fill();
                ctx.strokeStyle = '#60A5FA';
                ctx.lineWidth = 2;
                ctx.stroke();

                // Wheels
                ctx.fillStyle = '#0F172A';
                ctx.beginPath();
                ctx.arc(posX + 15, 110, 8, 0, Math.PI * 2);
                ctx.arc(posX + cartW - 15, 110, 8, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = '#94A3B8';
                ctx.stroke();

                // Mass label on cart
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 11px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(m + ' kg', posX + (cartW / 2), cartY + 20);

                // Force Vector Arrow (Orange)
                if (F > 0) {
                    var arrowLen = Math.min(F * 1.5, 90);
                    var arrowStartX = posX + cartW;
                    var arrowY = cartY + 16;
                    
                    ctx.strokeStyle = '#F59E0B';
                    ctx.fillStyle = '#F59E0B';
                    ctx.lineWidth = 3;
                    ctx.beginPath();
                    ctx.moveTo(arrowStartX, arrowY);
                    ctx.lineTo(arrowStartX + arrowLen, arrowY);
                    ctx.stroke();

                    // Arrowhead
                    ctx.beginPath();
                    ctx.moveTo(arrowStartX + arrowLen, arrowY - 5);
                    ctx.lineTo(arrowStartX + arrowLen + 8, arrowY);
                    ctx.lineTo(arrowStartX + arrowLen, arrowY + 5);
                    ctx.fill();

                    ctx.font = 'bold 10px sans-serif';
                    ctx.fillText('F = ' + F + ' N', arrowStartX + (arrowLen / 2), arrowY - 8);
                }

                // Acceleration Indicator (Cyan)
                if (a > 0) {
                    ctx.fillStyle = '#38BDF8';
                    ctx.font = '10px sans-serif';
                    ctx.fillText('Acceleration ➔ ' + a.toFixed(1) + ' m/s²', posX + (cartW / 2), cartY - 10);
                }
            }

            function animate() {
                var F = parseFloat(document.getElementById('slider-force').value);
                var m = parseFloat(document.getElementById('slider-mass').value);
                var a = F / m;

                velX += a * 0.04;
                posX += velX;

                if (posX > canvas.width - 100) {
                    posX = 30;
                    velX = 0;
                }

                drawScene(a, F, m);
                if (isRunning) {
                    animId = requestAnimationFrame(animate);
                }
            }

            function togglePlay() {
                isRunning = !isRunning;
                var btn = document.getElementById('btn-play');
                if (isRunning) {
                    btn.innerText = '⏸ Pause Animation';
                    btn.style.background = '#EF4444';
                    animate();
                } else {
                    btn.innerText = '▶ Start Animation';
                    btn.style.background = '#2563EB';
                    if (animId) cancelAnimationFrame(animId);
                }
            }

            function resetSim() {
                isRunning = false;
                if (animId) cancelAnimationFrame(animId);
                document.getElementById('btn-play').innerText = '▶ Start Animation';
                document.getElementById('btn-play').style.background = '#2563EB';
                posX = 40;
                velX = 0;
                updatePhysics();
            }

            updatePhysics();
        </script>
        """

        workflow_mermaid = """
        flowchart TD
            A["🎯 Applied Unbalanced Force (F)"] --> B["⚖️ Overcomes Inertia (m)"]
            B --> C["📈 Produces Rate of Change in Momentum: Δp / Δt"]
            C --> D["📐 Governed by F = m · a (Newtons)"]
            D --> E1["⚡ Short Contact Time (Δt ⬇️) ⟹ Destructive Impact Force (F ⬆️)"]
            D --> E2["🛡️ Prolonged Contact Time (Δt ⬆️) ⟹ Cushioned Impact Force (F ⬇️)"]
            E2 --> F["🏏 Cricket Catch: Fielder pulls hands backward"]
            E2 --> G["🚗 Car Airbags & Crumple Zones save lives"]
        """

        phet_url = "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html"
        explorer_3d_url = "https://www.geogebra.org/3d"

        # Interactive Concept Game: Newton's Force & Acceleration Docking Challenge (F = ma)
        concept_game_html = """
        <div style="background: #0B1120; border-radius: 14px; padding: 14px; color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; user-select: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1E293B; padding-bottom: 8px; margin-bottom: 10px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-weight: 900; font-size: 13.5px; color: #38BDF8;">🕹️ Newton's Force Docking Challenge: F = m · a</span>
                    <span style="background: #1E293B; border: 1px solid #334155; color: #FCD34D; font-size: 10px; padding: 2px 8px; border-radius: 999px; font-weight: 700;">Physics Mini-Game</span>
                </div>
                <div style="display: flex; gap: 10px; align-items: center;">
                    <span style="font-size: 11px; color: #94A3B8;">SCORE: <strong id="ng-score" style="color: #34D399; font-size: 13px;">0</strong></span>
                    <span style="font-size: 11px; color: #94A3B8;">STREAK: <strong id="ng-streak" style="color: #F59E0B; font-size: 13px;">0x</strong></span>
                </div>
            </div>

            <!-- Game Goal Ribbon -->
            <div style="background: #131E32; border: 1px solid #1E293B; border-radius: 8px; padding: 6px 12px; margin-bottom: 8px; font-size: 11.5px; color: #CBD5E1; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;">
                <div>
                    🎯 <strong>Mission:</strong> Apply Net Force <strong>F</strong> on mass <strong>m</strong> to dock safely in the Green Velocity Zone (25 – 50 m/s) at 320m!
                </div>
                <div id="ng-status" style="font-weight: 800; color: #38BDF8;">Ready to Launch</div>
            </div>

            <!-- Game Canvas -->
            <div style="position: relative; width: 100%; height: 185px; background: radial-gradient(circle at center, #1E293B 0%, #0F172A 100%); border-radius: 10px; border: 1.5px solid #334155; overflow: hidden;" id="ng-canvas-box">
                <canvas id="ng-canvas" width="560" height="185" style="display: block; width: 100%; height: 100%;"></canvas>
            </div>

            <!-- Interactive Game Controls -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-top: 10px; background: #131E32; padding: 10px 14px; border-radius: 10px; border: 1px solid #1E293B; align-items: center;">
                <div>
                    <label style="font-size: 10.5px; color: #94A3B8; font-weight: 700; display: block;">1. Rover Mass (m):</label>
                    <select id="ng-mass" onchange="updateNgCalc()" style="background: #1E293B; color: #38BDF8; border: 1px solid #334155; padding: 4px 6px; border-radius: 6px; font-size: 11px; font-weight: 700; width: 100%; outline: none;">
                        <option value="5">5 kg (Light Rover)</option>
                        <option value="10" selected>10 kg (Standard Pod)</option>
                        <option value="20">20 kg (Heavy Freighter)</option>
                    </select>
                </div>

                <div>
                    <div style="display: flex; justify-content: space-between;">
                        <label style="font-size: 10.5px; color: #94A3B8; font-weight: 700;">2. Thrust Force (F):</label>
                        <span id="ng-lbl-force" style="font-size: 11px; color: #F59E0B; font-weight: 800;">40 N</span>
                    </div>
                    <input type="range" id="ng-force" min="10" max="120" value="40" step="5" oninput="updateNgCalc()" style="width: 100%; accent-color: #F59E0B;">
                </div>

                <div>
                    <div style="display: flex; justify-content: space-between;">
                        <label style="font-size: 10.5px; color: #94A3B8; font-weight: 700;">3. Burn Time (t):</label>
                        <span id="ng-lbl-time" style="font-size: 11px; color: #34D399; font-weight: 800;">1.8 s</span>
                    </div>
                    <input type="range" id="ng-time" min="0.5" max="3.5" value="1.8" step="0.1" oninput="updateNgCalc()" style="width: 100%; accent-color: #34D399;">
                </div>

                <div style="display: flex; gap: 6px;">
                    <button onclick="launchNgRover()" id="btn-ng-launch" style="flex: 2; background: linear-gradient(135deg, #2563EB 0%, #1D4ED8 100%); color: white; border: none; padding: 8px 10px; border-radius: 8px; font-weight: 800; font-size: 12px; cursor: pointer; box-shadow: 0 2px 6px rgba(37,99,235,0.4);">
                        🚀 LAUNCH
                    </button>
                    <button onclick="resetNgGame()" style="flex: 1; background: #334155; color: white; border: none; padding: 8px 8px; border-radius: 8px; font-weight: 700; font-size: 11px; cursor: pointer;">
                        ↺ Reset
                    </button>
                </div>
            </div>

            <!-- Real-time Live Physics Telemetry -->
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 8px; font-size: 10px;">
                <div style="background: #131E32; padding: 4px 8px; border-radius: 6px; border-left: 2px solid #38BDF8;">
                    <div style="color: #94A3B8;">ACCEL: a = F/m</div>
                    <div id="ng-tele-a" style="font-size: 11.5px; font-weight: 800; color: #38BDF8;">4.0 m/s²</div>
                </div>
                <div style="background: #131E32; padding: 4px 8px; border-radius: 6px; border-left: 2px solid #F59E0B;">
                    <div style="color: #94A3B8;">FINAL VEL: v = a·t</div>
                    <div id="ng-tele-v" style="font-size: 11.5px; font-weight: 800; color: #F59E0B;">7.2 m/s</div>
                </div>
                <div style="background: #131E32; padding: 4px 8px; border-radius: 6px; border-left: 2px solid #34D399;">
                    <div style="color: #94A3B8;">DISTANCE: s</div>
                    <div id="ng-tele-s" style="font-size: 11.5px; font-weight: 800; color: #34D399;">6.5 m</div>
                </div>
                <div style="background: #131E32; padding: 4px 8px; border-radius: 6px; border-left: 2px solid #C084FC;">
                    <div style="color: #94A3B8;">SAFE DOCK ZONE</div>
                    <div style="font-size: 11.5px; font-weight: 800; color: #C084FC;">25 – 50 m/s</div>
                </div>
            </div>
        </div>

        <script>
        (function() {
            var canvas = document.getElementById('ng-canvas');
            var ctx = canvas.getContext('2d');
            var score = 0, streak = 0;
            var isRunning = false;
            var rover = { x: 30, v: 0, a: 0, m: 10, F: 40, burnTime: 1.8, elapsed: 0 };
            var particles = [];

            function playTone(freq, duration) {
                try {
                    var audioCtx = new (window.AudioContext || window.webkitAudioContext)();
                    var osc = audioCtx.createOscillator();
                    var gain = audioCtx.createGain();
                    osc.connect(gain);
                    gain.connect(audioCtx.destination);
                    osc.frequency.value = freq;
                    gain.gain.value = 0.1;
                    osc.start();
                    setTimeout(function() { osc.stop(); }, duration);
                } catch(e) {}
            }

            window.updateNgCalc = function() {
                var m = parseFloat(document.getElementById('ng-mass').value);
                var F = parseFloat(document.getElementById('ng-force').value);
                var t = parseFloat(document.getElementById('ng-time').value);
                document.getElementById('ng-lbl-force').innerText = F + ' N';
                document.getElementById('ng-lbl-time').innerText = t.toFixed(1) + ' s';

                var a = F / m;
                var v = a * t;
                var s = 0.5 * a * t * t;
                document.getElementById('ng-tele-a').innerText = a.toFixed(1) + ' m/s²';
                document.getElementById('ng-tele-v').innerText = v.toFixed(1) + ' m/s';
                document.getElementById('ng-tele-s').innerText = s.toFixed(1) + ' m';
            };

            window.launchNgRover = function() {
                if (isRunning) return;
                var m = parseFloat(document.getElementById('ng-mass').value);
                var F = parseFloat(document.getElementById('ng-force').value);
                var t = parseFloat(document.getElementById('ng-time').value);
                rover.m = m; rover.F = F; rover.burnTime = t;
                rover.a = F / m;
                rover.x = 30; rover.v = 0; rover.elapsed = 0;
                isRunning = true;
                document.getElementById('ng-status').innerText = 'Thruster Firing...';
                document.getElementById('ng-status').style.color = '#F59E0B';
                playTone(280, 200);
            };

            window.resetNgGame = function() {
                isRunning = false;
                rover.x = 30; rover.v = 0; rover.a = 0; rover.elapsed = 0;
                particles = [];
                document.getElementById('ng-status').innerText = 'Ready to Launch';
                document.getElementById('ng-status').style.color = '#38BDF8';
            };

            function draw() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                // Stars background
                ctx.fillStyle = '#64748B';
                for (var st = 0; st < 30; st++) {
                    var sx = (st * 137) % canvas.width;
                    var sy = (st * 89) % canvas.height;
                    ctx.fillRect(sx, sy, 1.2, 1.2);
                }

                // Track rail
                var trackY = 125;
                ctx.strokeStyle = '#334155';
                ctx.lineWidth = 4;
                ctx.beginPath();
                ctx.moveTo(10, trackY);
                ctx.lineTo(canvas.width - 10, trackY);
                ctx.stroke();

                // Safe Dock Zone (x: 440 to 520)
                var dockX = 440;
                ctx.fillStyle = 'rgba(16, 185, 129, 0.2)';
                ctx.strokeStyle = '#10B981';
                ctx.lineWidth = 2;
                ctx.fillRect(dockX, trackY - 50, 80, 50);
                ctx.strokeRect(dockX, trackY - 50, 80, 50);
                ctx.fillStyle = '#34D399';
                ctx.font = 'bold 10px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('SAFE DOCK', dockX + 40, trackY - 32);
                ctx.font = '9px sans-serif';
                ctx.fillText('25-50 m/s', dockX + 40, trackY - 18);

                // Start Marker (x: 30)
                ctx.fillStyle = '#94A3B8';
                ctx.fillText('START (0m)', 35, trackY + 16);

                // Particles
                for (var p = particles.length - 1; p >= 0; p--) {
                    var pt = particles[p];
                    pt.x += pt.vx; pt.y += pt.vy; pt.life -= 0.05;
                    if (pt.life <= 0) particles.splice(p, 1);
                    else {
                        ctx.fillStyle = 'rgba(245, 158, 11, ' + pt.life + ')';
                        ctx.beginPath();
                        ctx.arc(pt.x, pt.y, pt.size, 0, Math.PI * 2);
                        ctx.fill();
                    }
                }

                // Physics motion update
                if (isRunning) {
                    rover.elapsed += 0.025;
                    if (rover.elapsed <= rover.burnTime) {
                        rover.v += rover.a * 0.025;
                        for (var f = 0; f < 3; f++) {
                            particles.push({
                                x: rover.x - 8,
                                y: trackY - 14 + (Math.random() - 0.5) * 8,
                                vx: -(2 + Math.random() * 4),
                                vy: (Math.random() - 0.5) * 2,
                                size: 2 + Math.random() * 3,
                                life: 1.0
                            });
                        }
                    }
                    rover.x += rover.v * 0.75;

                    if (rover.x >= dockX) {
                        isRunning = false;
                        var finalV = rover.v;
                        if (finalV >= 25 && finalV <= 50) {
                            score += 100;
                            streak += 1;
                            document.getElementById('ng-score').innerText = score;
                            document.getElementById('ng-streak').innerText = streak + 'x';
                            document.getElementById('ng-status').innerText = '🎉 DOCKED SAFELY! (+100 PTS)';
                            document.getElementById('ng-status').style.color = '#34D399';
                            playTone(587, 250);
                        } else if (finalV < 25) {
                            streak = 0;
                            document.getElementById('ng-streak').innerText = '0x';
                            document.getElementById('ng-status').innerText = '⚠️ UNDER-SPEED! Lost momentum (' + finalV.toFixed(1) + ' m/s). Increase F!';
                            document.getElementById('ng-status').style.color = '#F59E0B';
                            playTone(180, 300);
                        } else {
                            streak = 0;
                            document.getElementById('ng-streak').innerText = '0x';
                            document.getElementById('ng-status').innerText = '💥 CRASH! Velocity too high (' + finalV.toFixed(1) + ' m/s). Excessive F!';
                            document.getElementById('ng-status').style.color = '#EF4444';
                            playTone(120, 400);
                        }
                    } else if (rover.x > canvas.width) {
                        isRunning = false;
                        document.getElementById('ng-status').innerText = 'Overshot track!';
                        document.getElementById('ng-status').style.color = '#EF4444';
                    }
                }

                // Draw Rover Pod
                var rx = rover.x;
                var ry = trackY - 26;
                ctx.fillStyle = '#2563EB';
                ctx.strokeStyle = '#60A5FA';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(rx - 15, ry, 30, 22, 6);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#1E293B';
                ctx.beginPath();
                ctx.arc(rx - 8, trackY - 3, 5, 0, Math.PI * 2);
                ctx.arc(rx + 8, trackY - 3, 5, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 9px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(rover.m + 'kg', rx, ry + 12);
                ctx.fillText('v: ' + rover.v.toFixed(1) + ' m/s', rx, ry - 6);

                requestAnimationFrame(draw);
            }

            updateNgCalc();
            draw();
        })();
        </script>
        """
        model_3d_html = concept_game_html

        diagram_svg = """
        <svg viewBox="0 0 540 220" xmlns="http://www.w3.org/2000/svg" style="width: 100%; border-radius: 12px; background: #F8FAFC; border: 1.5px solid #CBD5E1;">
            <!-- Free Body Diagram Base -->
            <rect x="180" y="70" width="160" height="70" rx="8" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/>
            <text x="260" y="105" font-size="14" font-weight="bold" fill="#1E3A8A" text-anchor="middle">Mass (m = constant)</text>
            <text x="260" y="125" font-size="11" fill="#3B82F6" text-anchor="middle">Linear Momentum: p = mv</text>

            <!-- Ground Line -->
            <line x1="40" y1="165" x2="500" y2="165" stroke="#64748B" stroke-width="3"/>
            <line x1="80" y1="165" x2="70" y2="180" stroke="#94A3B8" stroke-width="1.5"/>
            <line x1="180" y1="165" x2="170" y2="180" stroke="#94A3B8" stroke-width="1.5"/>
            <line x1="280" y1="165" x2="270" y2="180" stroke="#94A3B8" stroke-width="1.5"/>
            <line x1="380" y1="165" x2="370" y2="180" stroke="#94A3B8" stroke-width="1.5"/>
            <line x1="480" y1="165" x2="470" y2="180" stroke="#94A3B8" stroke-width="1.5"/>

            <!-- Applied Force Arrow (Right) -->
            <line x1="340" y1="105" x2="470" y2="105" stroke="#EA580C" stroke-width="4"/>
            <path d="M 470 98 L 485 105 L 470 112 Z" fill="#EA580C"/>
            <text x="410" y="95" font-size="12" font-weight="bold" fill="#C2410C">F_net = m * a</text>

            <!-- Acceleration Vector Arrow -->
            <line x1="260" y1="45" x2="360" y2="45" stroke="#0284C7" stroke-width="3" stroke-dasharray="4,3"/>
            <path d="M 360 40 L 372 45 L 360 50 Z" fill="#0284C7"/>
            <text x="310" y="38" font-size="11" font-weight="bold" fill="#0369A1">Acceleration (a proportional to F)</text>

            <!-- Normal Force (Upward) -->
            <line x1="260" y1="70" x2="260" y2="15" stroke="#16A34A" stroke-width="2.5"/>
            <path d="M 255 15 L 260 3 L 265 15 Z" fill="#16A34A"/>
            <text x="272" y="22" font-size="11" font-weight="bold" fill="#15803D">Normal Force (N)</text>

            <!-- Gravity Force (Downward) -->
            <line x1="260" y1="140" x2="260" y2="195" stroke="#DC2626" stroke-width="2.5"/>
            <path d="M 255 195 L 260 207 L 265 195 Z" fill="#DC2626"/>
            <text x="272" y="200" font-size="11" font-weight="bold" fill="#B91C1C">Weight (W = m * g)</text>

            <!-- Board Examiner Tips Annotation -->
            <rect x="20" y="15" width="140" height="42" rx="6" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/>
            <text x="26" y="30" font-size="9.5" font-weight="bold" fill="#92400E">Board Exam Standard:</text>
            <text x="26" y="46" font-size="9" fill="#78350F">Always draw F_net and W = mg</text>
        </svg>
        """
        diagram_svg_html = wrap_svg_diagram(diagram_svg, "Newton's 2nd Law Free-Body Diagram (FBD)")

    # 2. CHEMISTRY: EVAPORATION, STATES OF MATTER & MOLECULES
    elif is_chem and not any(k in top_clean for k in ["structure of the atom", "bohr", "rutherford", "electron", "proton", "neutron"]):
        simulation_html = """
        <div style="background: #0F172A; border-radius: 14px; padding: 16px; color: #F8FAFC; font-family: system-ui, sans-serif;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #334155; padding-bottom: 8px; margin-bottom: 12px;">
                <span style="font-weight: 800; font-size: 13.5px; color: #38BDF8;">🎮 Interactive Lab: Molecular Evaporation & Cooling Chamber</span>
                <span style="background: #1E293B; border: 1px solid #475569; padding: 2px 8px; border-radius: 999px; font-size: 11px; color: #67E8F9;">Kinetic Heat Transfer</span>
            </div>
            <div style="display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 12px;">
                <div style="flex: 1; min-width: 140px;">
                    <label style="font-size: 11.5px; color: #94A3B8; font-weight: 700;">Liquid Temperature: <span id="val-temp" style="color: #F87171; font-weight: 800;">45 °C</span></label>
                    <input type="range" id="slider-temp" min="15" max="85" value="45" oninput="updateEvap()" style="width: 100%; accent-color: #F87171;">
                </div>
                <div style="flex: 1; min-width: 140px;">
                    <label style="font-size: 11.5px; color: #94A3B8; font-weight: 700;">Surface Area: <span id="val-area" style="color: #38BDF8; font-weight: 800;">Wide (Matka)</span></label>
                    <input type="range" id="slider-area" min="1" max="3" value="2" oninput="updateEvap()" style="width: 100%; accent-color: #38BDF8;">
                </div>
                <div style="flex: 1; min-width: 140px;">
                    <label style="font-size: 11.5px; color: #94A3B8; font-weight: 700;">Ambient Humidity: <span id="val-hum" style="color: #FCD34D; font-weight: 800;">35% (Dry Air)</span></label>
                    <input type="range" id="slider-hum" min="10" max="95" value="35" oninput="updateEvap()" style="width: 100%; accent-color: #FCD34D;">
                </div>
            </div>
            
            <canvas id="evapCanvas" width="580" height="150" style="background: #1E293B; border-radius: 10px; border: 1px solid #334155; width: 100%; display: block;"></canvas>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-top: 12px;">
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #38BDF8;">
                    <div style="font-size: 10px; color: #94A3B8;">EVAPORATION RATE</div>
                    <div id="disp-rate" style="font-size: 14px; font-weight: 800; color: #38BDF8;">High (8.4 g/min)</div>
                </div>
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #34D399;">
                    <div style="font-size: 10px; color: #94A3B8;">COOLING DROP (ΔT)</div>
                    <div id="disp-cooling" style="font-size: 14px; font-weight: 800; color: #34D399;">-7.2 °C (Chilled)</div>
                </div>
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #F59E0B;">
                    <div style="font-size: 10px; color: #94A3B8;">LATENT HEAT DRAWN</div>
                    <div id="disp-latent" style="font-size: 14px; font-weight: 800; color: #F59E0B;">2,260 J/g (Absorbed)</div>
                </div>
            </div>
        </div>

        <script>
            var eCanvas = document.getElementById('evapCanvas');
            var eCtx = eCanvas.getContext('2d');
            var particles = [];

            for (var i = 0; i < 45; i++) {
                particles.push({
                    x: 50 + Math.random() * (eCanvas.width - 100),
                    y: 75 + Math.random() * 65,
                    vx: (Math.random() - 0.5) * 1.5,
                    vy: (Math.random() - 0.5) * 1.5,
                    escaped: false
                });
            }

            function updateEvap() {
                var T = parseFloat(document.getElementById('slider-temp').value);
                var A = parseFloat(document.getElementById('slider-area').value);
                var H = parseFloat(document.getElementById('slider-hum').value);

                document.getElementById('val-temp').innerText = T + ' °C';
                var areaLabels = ['Narrow (Test Tube)', 'Moderate (Beaker)', 'Wide (Matka / Cloth)'];
                document.getElementById('val-area').innerText = areaLabels[A - 1];
                document.getElementById('val-hum').innerText = H + '% ' + (H < 40 ? '(Dry Air)' : H > 70 ? '(Humid Saturated)' : '(Normal)');

                var rate = (T / 10) * A * (100 - H) / 100;
                var cooling = rate * 0.85;

                document.getElementById('disp-rate').innerText = rate.toFixed(1) + ' g/min';
                document.getElementById('disp-cooling').innerText = '-' + cooling.toFixed(1) + ' °C (' + (cooling > 5 ? 'Strong Cooling ✨' : 'Mild Cooling') + ')';
            }

            function drawEvap() {
                eCtx.clearRect(0, 0, eCanvas.width, eCanvas.height);
                var A = parseFloat(document.getElementById('slider-area').value);
                var T = parseFloat(document.getElementById('slider-temp').value);

                var liquidLeft = A === 1 ? 160 : A === 2 ? 100 : 40;
                var liquidRight = eCanvas.width - liquidLeft;
                var surfaceY = 70;

                // Liquid Body (Blue)
                eCtx.fillStyle = 'rgba(59, 130, 246, 0.35)';
                eCtx.fillRect(liquidLeft, surfaceY, liquidRight - liquidLeft, eCanvas.height - surfaceY - 10);
                eCtx.strokeStyle = '#60A5FA';
                eCtx.lineWidth = 2;
                eCtx.strokeRect(liquidLeft, surfaceY, liquidRight - liquidLeft, eCanvas.height - surfaceY - 10);

                // Surface Line
                eCtx.strokeStyle = '#38BDF8';
                eCtx.lineWidth = 3;
                eCtx.beginPath();
                eCtx.moveTo(liquidLeft, surfaceY);
                eCtx.lineTo(liquidRight, surfaceY);
                eCtx.stroke();

                // Air Region Label
                eCtx.fillStyle = '#94A3B8';
                eCtx.font = '10px sans-serif';
                eCtx.fillText('Vapor Region (Air Atmosphere)', 50, 25);
                eCtx.fillText('Liquid Reservoir (High KE Particles Escape ⬆️)', liquidLeft + 10, surfaceY + 60);

                // Particles
                for (var p = 0; p < particles.length; p++) {
                    var pt = particles[p];
                    var speedMult = T / 35;
                    pt.x += pt.vx * speedMult;
                    pt.y += pt.vy * speedMult;

                    if (pt.y < surfaceY && !pt.escaped) {
                        if (Math.random() < (T / 120)) {
                            pt.escaped = true; // Escapes into vapor
                        } else {
                            pt.vy = Math.abs(pt.vy); // Bounces back
                        }
                    }

                    if (pt.escaped) {
                        pt.y -= 1.2;
                        if (pt.y < 10) {
                            pt.y = surfaceY + Math.random() * 50;
                            pt.x = liquidLeft + Math.random() * (liquidRight - liquidLeft);
                            pt.escaped = false;
                        }
                    } else {
                        if (pt.x < liquidLeft + 8 || pt.x > liquidRight - 8) pt.vx *= -1;
                        if (pt.y > eCanvas.height - 18) pt.vy *= -1;
                    }

                    eCtx.fillStyle = pt.escaped ? '#FCD34D' : '#60A5FA';
                    eCtx.beginPath();
                    eCtx.arc(pt.x, pt.y, pt.escaped ? 3.5 : 4.5, 0, Math.PI * 2);
                    eCtx.fill();
                }

                requestAnimationFrame(drawEvap);
            }

            updateEvap();
            drawEvap();
        </script>
        """

        workflow_mermaid = """
        flowchart TD
            A["🌡️ Heat Energy in Liquid"] --> B["⚡ High-Kinetic Molecules accumulate at exposed surface"]
            B --> C["💨 Particles overcome Intermolecular Attraction and Escape into Vapor"]
            C --> D["📉 Average Kinetic Energy of Remaining Liquid Drops"]
            D --> E["❄️ Temperature = Average Kinetic Energy (Temperature Decreases)"]
            E --> F["🏺 Liquid absorbs Latent Heat from container/skin (Matka / Sweat)"]
            F --> G["🧊 Observable Cooling Sensation in Surroundings"]
        """

        phet_url = "https://phet.colorado.edu/sims/html/states-of-matter-basics/latest/states-of-matter-basics_all.html"
        explorer_3d_url = "https://molview.org/?cid=962"  # Water 3D molecule H2O

        # Interactive Concept Game: Molecular Latent Heat Escape Arcade
        concept_game_html = """
        <div style="background: #0B1120; border-radius: 14px; padding: 14px; color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; user-select: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1E293B; padding-bottom: 8px; margin-bottom: 10px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-weight: 900; font-size: 13.5px; color: #38BDF8;">🕹️ Latent Heat Escape Arcade: Molecular Evaporation</span>
                    <span style="background: #1E293B; border: 1px solid #334155; color: #67E8F9; font-size: 10px; padding: 2px 8px; border-radius: 999px; font-weight: 700;">Chemistry Mini-Game</span>
                </div>
                <div style="display: flex; gap: 10px; align-items: center;">
                    <span style="font-size: 11px; color: #94A3B8;">SCORE: <strong id="eg-score" style="color: #34D399; font-size: 13px;">0</strong></span>
                    <span style="font-size: 11px; color: #94A3B8;">TIME: <strong id="eg-timer" style="color: #F59E0B; font-size: 13px;">30s</strong></span>
                </div>
            </div>

            <!-- Game Goal Ribbon -->
            <div style="background: #131E32; border: 1px solid #1E293B; border-radius: 8px; padding: 6px 12px; margin-bottom: 8px; font-size: 11.5px; color: #CBD5E1; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;">
                <div>
                    🎯 <strong>Mission:</strong> Click/Evaporate high-kinetic molecules (Gold dots) to draw Latent Heat (Q = m·Lv) and cool water below 30°C!
                </div>
                <div id="eg-status" style="font-weight: 800; color: #38BDF8;">Click gold molecules or increase Heat/Wind!</div>
            </div>

            <!-- Game Canvas -->
            <div style="position: relative; width: 100%; height: 185px; background: radial-gradient(circle at center, #1E293B 0%, #0F172A 100%); border-radius: 10px; border: 1.5px solid #334155; overflow: hidden; cursor: crosshair;" id="eg-canvas-box">
                <canvas id="eg-canvas" width="560" height="185" style="display: block; width: 100%; height: 100%;"></canvas>
            </div>

            <!-- Interactive Game Controls -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-top: 10px; background: #131E32; padding: 10px 14px; border-radius: 10px; border: 1px solid #1E293B; align-items: center;">
                <div>
                    <label style="font-size: 10.5px; color: #94A3B8; font-weight: 700;">1. Thermal Energy (Heat):</label>
                    <input type="range" id="eg-heat" min="20" max="60" value="37" oninput="updateEgParams()" style="width: 100%; accent-color: #EF4444;">
                    <div style="font-size: 10px; color: #F87171;" id="eg-lbl-heat">Thermal KE: 37°C</div>
                </div>

                <div>
                    <label style="font-size: 10.5px; color: #94A3B8; font-weight: 700;">2. Surface Wind Velocity:</label>
                    <input type="range" id="eg-wind" min="1" max="5" value="2" oninput="updateEgParams()" style="width: 100%; accent-color: #38BDF8;">
                    <div style="font-size: 10px; color: #38BDF8;" id="eg-lbl-wind">Vapor Clearing: Moderate</div>
                </div>

                <div style="display: flex; gap: 6px;">
                    <button onclick="burstEvapMolecules()" style="flex: 1; background: #059669; color: white; border: none; padding: 8px; border-radius: 8px; font-weight: 700; font-size: 11px; cursor: pointer;">
                        💨 Sweep Vapor
                    </button>
                    <button onclick="resetEgGame()" style="flex: 1; background: #334155; color: white; border: none; padding: 8px; border-radius: 8px; font-weight: 700; font-size: 11px; cursor: pointer;">
                        ↺ Reset
                    </button>
                </div>
            </div>

            <!-- Live Telemetry -->
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 8px; font-size: 10px;">
                <div style="background: #131E32; padding: 4px 8px; border-radius: 6px; border-left: 2px solid #EF4444;">
                    <div style="color: #94A3B8;">CONTAINER TEMP</div>
                    <div id="eg-tele-temp" style="font-size: 12px; font-weight: 800; color: #EF4444;">37.0 °C</div>
                </div>
                <div style="background: #131E32; padding: 4px 8px; border-radius: 6px; border-left: 2px solid #38BDF8;">
                    <div style="color: #94A3B8;">LATENT HEAT DRAWN</div>
                    <div id="eg-tele-heat" style="font-size: 12px; font-weight: 800; color: #38BDF8;">0.0 kJ</div>
                </div>
                <div style="background: #131E32; padding: 4px 8px; border-radius: 6px; border-left: 2px solid #34D399;">
                    <div style="color: #94A3B8;">ESCAPED MOLECULES</div>
                    <div id="eg-tele-esc" style="font-size: 12px; font-weight: 800; color: #34D399;">0 / 15 Target</div>
                </div>
                <div style="background: #131E32; padding: 4px 8px; border-radius: 6px; border-left: 2px solid #C084FC;">
                    <div style="color: #94A3B8;">COOLING TARGET</div>
                    <div style="font-size: 12px; font-weight: 800; color: #C084FC;">Below 30.0 °C</div>
                </div>
            </div>
        </div>

        <script>
        (function() {
            var canvas = document.getElementById('eg-canvas');
            var ctx = canvas.getContext('2d');
            var score = 0, timeLeft = 30;
            var currentTemp = 37.0;
            var heatDrawn = 0.0;
            var escapedCount = 0;
            var gameActive = true;
            var molecules = [];
            var surfaceY = 65;

            for (var i = 0; i < 28; i++) {
                molecules.push({
                    x: 60 + Math.random() * (canvas.width - 120),
                    y: surfaceY + 15 + Math.random() * (canvas.height - surfaceY - 30),
                    vx: (Math.random() - 0.5) * 3,
                    vy: (Math.random() - 0.5) * 3,
                    isHighKE: Math.random() < 0.35,
                    escaped: false
                });
            }

            canvas.addEventListener('click', function(e) {
                if (!gameActive) return;
                var rect = canvas.getBoundingClientRect();
                var clickX = (e.clientX - rect.left) * (canvas.width / rect.width);
                var clickY = (e.clientY - rect.top) * (canvas.height / rect.height);

                for (var i = 0; i < molecules.length; i++) {
                    var m = molecules[i];
                    if (!m.escaped && m.isHighKE) {
                        var dist = Math.hypot(m.x - clickX, m.y - clickY);
                        if (dist < 18) {
                            evaporateMolecule(m);
                            break;
                        }
                    }
                }
            });

            function evaporateMolecule(m) {
                m.escaped = true;
                escapedCount++;
                heatDrawn += 2.26;
                currentTemp = Math.max(24.0, currentTemp - 0.45);
                score += 20;

                document.getElementById('eg-score').innerText = score;
                document.getElementById('eg-tele-temp').innerText = currentTemp.toFixed(1) + ' °C';
                document.getElementById('eg-tele-heat').innerText = heatDrawn.toFixed(1) + ' kJ';
                document.getElementById('eg-tele-esc').innerText = escapedCount + ' / 15 Target';

                if (currentTemp <= 30.0 && gameActive) {
                    gameActive = false;
                    document.getElementById('eg-status').innerText = '🎉 VICTORY! Latent Heat cooling achieved (' + currentTemp.toFixed(1) + '°C)!';
                    document.getElementById('eg-status').style.color = '#34D399';
                }
            }

            window.burstEvapMolecules = function() {
                if (!gameActive) return;
                var count = 0;
                for (var i = 0; i < molecules.length; i++) {
                    var m = molecules[i];
                    if (!m.escaped && m.isHighKE && m.y < surfaceY + 40) {
                        evaporateMolecule(m);
                        count++;
                        if (count >= 2) break;
                    }
                }
            };

            window.resetEgGame = function() {
                score = 0; timeLeft = 30; currentTemp = 37.0; heatDrawn = 0.0; escapedCount = 0;
                gameActive = true;
                document.getElementById('eg-score').innerText = '0';
                document.getElementById('eg-timer').innerText = '30s';
                document.getElementById('eg-tele-temp').innerText = '37.0 °C';
                document.getElementById('eg-tele-heat').innerText = '0.0 kJ';
                document.getElementById('eg-tele-esc').innerText = '0 / 15 Target';
                document.getElementById('eg-status').innerText = 'Click gold molecules or increase Heat/Wind!';
                document.getElementById('eg-status').style.color = '#38BDF8';
                for (var i = 0; i < molecules.length; i++) {
                    molecules[i].escaped = false;
                    molecules[i].y = surfaceY + 15 + Math.random() * (canvas.height - surfaceY - 30);
                }
            };

            window.updateEgParams = function() {
                var heat = parseFloat(document.getElementById('eg-heat').value);
                var wind = parseFloat(document.getElementById('eg-wind').value);
                document.getElementById('eg-lbl-heat').innerText = 'Thermal KE: ' + heat + '°C';
                document.getElementById('eg-lbl-wind').innerText = 'Vapor Clearing: ' + (wind >= 4 ? 'High' : wind >= 2 ? 'Moderate' : 'Low');

                for (var i = 0; i < molecules.length; i++) {
                    if (Math.random() < (heat / 90)) molecules[i].isHighKE = true;
                }
            };

            var timerInterval = setInterval(function() {
                if (!gameActive) return;
                timeLeft--;
                document.getElementById('eg-timer').innerText = timeLeft + 's';
                if (timeLeft <= 0) {
                    gameActive = false;
                    if (currentTemp <= 30.0) {
                        document.getElementById('eg-status').innerText = '🎉 VICTORY! Latent Heat cooling achieved!';
                        document.getElementById('eg-status').style.color = '#34D399';
                    } else {
                        document.getElementById('eg-status').innerText = '⏱️ TIME UP! Target not met (' + currentTemp.toFixed(1) + '°C). Try again!';
                        document.getElementById('eg-status').style.color = '#EF4444';
                    }
                }
            }, 1000);

            function draw() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                ctx.fillStyle = '#64748B';
                ctx.font = '10px sans-serif';
                ctx.fillText('Vapor Region (Atmosphere)', 20, 25);

                var bLeft = 40, bRight = canvas.width - 40;
                ctx.fillStyle = 'rgba(59, 130, 246, 0.25)';
                ctx.fillRect(bLeft, surfaceY, bRight - bLeft, canvas.height - surfaceY - 8);
                ctx.strokeStyle = '#60A5FA';
                ctx.lineWidth = 2.5;
                ctx.strokeRect(bLeft, surfaceY, bRight - bLeft, canvas.height - surfaceY - 8);

                ctx.strokeStyle = '#38BDF8';
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(bLeft, surfaceY);
                ctx.lineTo(bRight, surfaceY);
                ctx.stroke();

                for (var i = 0; i < molecules.length; i++) {
                    var m = molecules[i];
                    if (m.escaped) {
                        m.y -= 1.6;
                        ctx.fillStyle = 'rgba(252, 211, 77, 0.7)';
                        ctx.beginPath();
                        ctx.arc(m.x, m.y, 3, 0, Math.PI * 2);
                        ctx.fill();
                    } else {
                        m.x += m.vx; m.y += m.vy;
                        if (m.x < bLeft + 10 || m.x > bRight - 10) m.vx *= -1;
                        if (m.y > canvas.height - 15) m.vy *= -1;
                        if (m.y < surfaceY + 4) {
                            if (m.isHighKE && Math.random() < 0.08) {
                                evaporateMolecule(m);
                            } else {
                                m.vy = Math.abs(m.vy);
                            }
                        }

                        ctx.fillStyle = m.isHighKE ? '#F59E0B' : '#60A5FA';
                        ctx.beginPath();
                        ctx.arc(m.x, m.y, m.isHighKE ? 5 : 4, 0, Math.PI * 2);
                        ctx.fill();

                        if (m.isHighKE) {
                            ctx.strokeStyle = '#FCD34D';
                            ctx.lineWidth = 1.5;
                            ctx.stroke();
                        }
                    }
                }

                requestAnimationFrame(draw);
            }

            draw();
        })();
        </script>
        """
        model_3d_html = concept_game_html

        diagram_svg = """
        <svg viewBox="0 0 540 220" xmlns="http://www.w3.org/2000/svg" style="width: 100%; border-radius: 12px; background: #F8FAFC; border: 1.5px solid #CBD5E1;">
            <!-- Earthen Pot (Matka) Cross Section -->
            <path d="M 120 70 Q 70 120 120 190 L 220 190 Q 270 120 220 70 Z" fill="#FDBA74" stroke="#C2410C" stroke-width="3"/>
            <ellipse cx="170" cy="70" rx="50" ry="14" fill="#FED7AA" stroke="#C2410C" stroke-width="2"/>
            
            <!-- Water Inside -->
            <path d="M 124 100 Q 86 135 125 186 L 215 186 Q 254 135 216 100 Z" fill="#93C5FD" opacity="0.8"/>
            <text x="170" y="145" font-size="12" font-weight="bold" fill="#1E40AF" text-anchor="middle">Water (Cooler)</text>

            <!-- Pores and Escaping Vapor Arrow Left -->
            <line x1="82" y1="130" x2="42" y2="120" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="3,3"/>
            <path d="M 42 116 L 30 120 L 42 124 Z" fill="#0284C7"/>
            <text x="35" y="105" font-size="10" font-weight="bold" fill="#0369A1">Vapor Escaping</text>
            <text x="35" y="140" font-size="9" fill="#0284C7">via Microscopic Pores</text>

            <!-- Latent Heat Drawn Arrow Right -->
            <line x1="258" y1="130" x2="298" y2="120" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="3,3"/>
            <path d="M 298 116 L 310 120 L 298 124 Z" fill="#0284C7"/>
            <text x="312" y="115" font-size="10" font-weight="bold" fill="#0369A1">Latent Heat Drawn</text>
            <text x="312" y="132" font-size="9" fill="#0284C7">from Pot &amp; Water</text>

            <!-- 4 Factor Comparison Card -->
            <rect x="330" y="20" width="195" height="180" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
            <text x="340" y="42" font-size="12" font-weight="bold" fill="#1E40AF">4 Determinant Factors:</text>
            <text x="340" y="70" font-size="10.5" fill="#1E293B">1. Surface Area: High -&gt; Rate High</text>
            <text x="340" y="95" font-size="10.5" fill="#1E293B">2. Temperature: High -&gt; Rate High</text>
            <text x="340" y="120" font-size="10.5" fill="#1E293B">3. Wind Speed: High -&gt; Rate High</text>
            <text x="340" y="145" font-size="10.5" fill="#DC2626" font-weight="bold">4. Humidity: High -&gt; Rate Low</text>
            <text x="340" y="178" font-size="9.5" fill="#059669" font-weight="bold">Latent Heat: Q = m * L_v</text>
        </svg>
        """
        diagram_svg_html = wrap_svg_diagram(diagram_svg, "Evaporation & Latent Heat Cooling Anatomy")

    # 3. STRUCTURE OF THE ATOM
    elif any(k in top_clean for k in ["structure of the atom", "rutherford", "bohr", "electron", "proton", "neutron"]):
        simulation_html = """
        <div style="background: #0F172A; border-radius: 14px; padding: 16px; color: #F8FAFC; font-family: system-ui, sans-serif;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #334155; padding-bottom: 8px; margin-bottom: 12px;">
                <span style="font-weight: 800; font-size: 13.5px; color: #38BDF8;">🎮 Interactive Lab: Bohr-Rutherford Quantized Atomic Model</span>
                <span style="background: #1E293B; border: 1px solid #475569; padding: 2px 8px; border-radius: 999px; font-size: 11px; color: #F472B6;">2n² Shell Capacity</span>
            </div>
            <div style="display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 12px;">
                <div style="flex: 1; min-width: 180px;">
                    <label style="font-size: 11.5px; color: #94A3B8; font-weight: 700;">Element (Atomic Number Z): <span id="val-elem" style="color: #38BDF8; font-weight: 800;">Sodium (Z=11)</span></label>
                    <input type="range" id="slider-elem" min="1" max="18" value="11" oninput="updateAtom()" style="width: 100%; accent-color: #38BDF8;">
                </div>
            </div>
            
            <canvas id="atomCanvas" width="580" height="160" style="background: #1E293B; border-radius: 10px; border: 1px solid #334155; width: 100%; display: block;"></canvas>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-top: 12px;">
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #38BDF8;">
                    <div style="font-size: 10px; color: #94A3B8;">CONFIGURATION (K, L, M)</div>
                    <div id="disp-config" style="font-size: 14px; font-weight: 800; color: #38BDF8;">2, 8, 1</div>
                </div>
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #A855F7;">
                    <div style="font-size: 10px; color: #94A3B8;">VALENCE ELECTRONS</div>
                    <div id="disp-valelec" style="font-size: 14px; font-weight: 800; color: #C084FC;">1 (Valency: +1)</div>
                </div>
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #34D399;">
                    <div style="font-size: 10px; color: #94A3B8;">NUCLEUS PARTICLES</div>
                    <div id="disp-nucleus" style="font-size: 14px; font-weight: 800; color: #34D399;">11 Protons + 12 Neutrons</div>
                </div>
            </div>
        </div>

        <script>
            var aCanvas = document.getElementById('atomCanvas');
            var aCtx = aCanvas.getContext('2d');
            var elemNames = [
                'Hydrogen (H, Z=1)', 'Helium (He, Z=2)', 'Lithium (Li, Z=3)', 'Beryllium (Be, Z=4)',
                'Boron (B, Z=5)', 'Carbon (C, Z=6)', 'Nitrogen (N, Z=7)', 'Oxygen (O, Z=8)',
                'Fluorine (F, Z=9)', 'Neon (Ne, Z=10)', 'Sodium (Na, Z=11)', 'Magnesium (Mg, Z=12)',
                'Aluminium (Al, Z=13)', 'Silicon (Si, Z=14)', 'Phosphorus (P, Z=15)', 'Sulphur (S, Z=16)',
                'Chlorine (Cl, Z=17)', 'Argon (Ar, Z=18)'
            ];

            var angleOrbit = 0;

            function updateAtom() {
                var Z = parseInt(document.getElementById('slider-elem').value);
                document.getElementById('val-elem').innerText = elemNames[Z - 1];

                // Compute K, L, M shells
                var K = Math.min(Z, 2);
                var rem1 = Z - K;
                var L = Math.min(rem1, 8);
                var rem2 = rem1 - L;
                var M = Math.min(rem2, 8);

                var configStr = K + (L > 0 ? ', ' + L : '') + (M > 0 ? ', ' + M : '');
                document.getElementById('disp-config').innerText = configStr;

                var valence = M > 0 ? M : (L > 0 ? L : K);
                var valency = valence <= 4 ? '+' + valence : (valence === 8 ? '0 (Inert)' : '-' + (8 - valence));
                document.getElementById('disp-valelec').innerText = valence + ' (Valency: ' + valency + ')';
                document.getElementById('disp-nucleus').innerText = Z + ' Protons + ' + (Math.round(Z * 1.1)) + ' Neutrons';
            }

            function drawAtom() {
                aCtx.clearRect(0, 0, aCanvas.width, aCanvas.height);
                var Z = parseInt(document.getElementById('slider-elem').value);

                var centerX = aCanvas.width / 2;
                var centerY = aCanvas.height / 2;

                var K = Math.min(Z, 2);
                var rem1 = Z - K;
                var L = Math.min(rem1, 8);
                var rem2 = rem1 - L;
                var M = Math.min(rem2, 8);

                // Shell orbits
                var radii = [32, 54, 74];
                var shells = [K, L, M];

                for (var s = 0; s < 3; s++) {
                    if (s === 0 || (s === 1 && L > 0) || (s === 2 && M > 0)) {
                        aCtx.strokeStyle = 'rgba(148, 163, 184, 0.35)';
                        aCtx.lineWidth = 1.5;
                        aCtx.setLineDash([4, 3]);
                        aCtx.beginPath();
                        aCtx.arc(centerX, centerY, radii[s], 0, Math.PI * 2);
                        aCtx.stroke();
                        aCtx.setLineDash([]);

                        // Draw electrons on this shell
                        var count = shells[s];
                        for (var e = 0; e < count; e++) {
                            var theta = angleOrbit * (s === 0 ? 1.5 : s === 1 ? 1.0 : 0.7) + (e * (Math.PI * 2 / count));
                            var ex = centerX + Math.cos(theta) * radii[s];
                            var ey = centerY + Math.sin(theta) * radii[s];

                            aCtx.fillStyle = '#38BDF8';
                            aCtx.beginPath();
                            aCtx.arc(ex, ey, 4, 0, Math.PI * 2);
                            aCtx.fill();
                            aCtx.strokeStyle = '#FFFFFF';
                            aCtx.lineWidth = 1;
                            aCtx.stroke();
                        }
                    }
                }

                // Central Nucleus
                aCtx.fillStyle = '#EF4444';
                aCtx.beginPath();
                aCtx.arc(centerX, centerY, 15, 0, Math.PI * 2);
                aCtx.fill();
                aCtx.fillStyle = '#FFFFFF';
                aCtx.font = 'bold 9.5px sans-serif';
                aCtx.textAlign = 'center';
                aCtx.fillText(Z + 'p', centerX, centerY + 3);

                angleOrbit += 0.02;
                requestAnimationFrame(drawAtom);
            }

            updateAtom();
            drawAtom();
        </script>
        """

        workflow_mermaid = """
        flowchart TD
            A["🎯 Thomson Plum Pudding Model (1904)"] --> B["💥 Rutherford Gold Foil α-Scattering (1911)"]
            B --> C["🔬 Observation: 99.99% α-particles pass straight; 1 in 12,000 rebounds"]
            C --> D["🏛️ Deduction: Nucleus is ultra-dense, positively charged at center"]
            D --> E["🪐 Neils Bohr Quantized Shells (1913): K, L, M, N (2n² Capacity)"]
            E --> F["⚡ Stationary Orbits: Electrons do NOT radiate energy while in orbit"]
            F --> G["📋 Modern Electronic Configuration & Octet Valency"]
        """

        phet_url = "https://phet.colorado.edu/sims/html/build-an-atom/latest/build-an-atom_all.html"
        explorer_3d_url = "https://molview.org/?cid=280"

        # Interactive Concept Game: Bohr Quantized Shell Builder Challenge (2n² Rule)
        concept_game_html = """
        <div style="background: #0B1120; border-radius: 14px; padding: 14px; color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; user-select: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1E293B; padding-bottom: 8px; margin-bottom: 10px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-weight: 900; font-size: 13.5px; color: #38BDF8;">🕹️ Bohr Atomic Shell Builder: 2n² Quantized Capacity</span>
                    <span style="background: #1E293B; border: 1px solid #334155; color: #F472B6; font-size: 10px; padding: 2px 8px; border-radius: 999px; font-weight: 700;">Atomic Physics Game</span>
                </div>
                <div style="display: flex; gap: 10px; align-items: center;">
                    <span style="font-size: 11px; color: #94A3B8;">SCORE: <strong id="bg-score" style="color: #34D399; font-size: 13px;">0</strong></span>
                    <span style="font-size: 11px; color: #94A3B8;">ELEMENT: <strong id="bg-elem-name" style="color: #38BDF8; font-size: 13px;">Sodium (Na, Z=11)</strong></span>
                </div>
            </div>

            <!-- Goal Ribbon -->
            <div style="background: #131E32; border: 1px solid #1E293B; border-radius: 8px; padding: 6px 12px; margin-bottom: 8px; font-size: 11.5px; color: #CBD5E1; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;">
                <div>
                    🎯 <strong>Target:</strong> Fill K (max 2), L (max 8), M (max 18) shells to match Atomic Number <strong>Z = 11</strong>!
                </div>
                <div id="bg-status" style="font-weight: 800; color: #38BDF8;">Add electrons to K, L, M shells</div>
            </div>

            <!-- Canvas -->
            <div style="position: relative; width: 100%; height: 185px; background: radial-gradient(circle at center, #1E293B 0%, #0F172A 100%); border-radius: 10px; border: 1.5px solid #334155; overflow: hidden;" id="bg-canvas-box">
                <canvas id="bg-canvas" width="560" height="185" style="display: block; width: 100%; height: 100%;"></canvas>
            </div>

            <!-- Controls -->
            <div style="display: flex; gap: 8px; margin-top: 10px; background: #131E32; padding: 10px 14px; border-radius: 10px; border: 1px solid #1E293B; align-items: center; flex-wrap: wrap;">
                <button onclick="addElectron('K')" style="background: #2563EB; color: white; border: none; padding: 7px 12px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">
                    + K Shell (Max 2)
                </button>
                <button onclick="addElectron('L')" style="background: #7C3AED; color: white; border: none; padding: 7px 12px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">
                    + L Shell (Max 8)
                </button>
                <button onclick="addElectron('M')" style="background: #059669; color: white; border: none; padding: 7px 12px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer;">
                    + M Shell (Max 18)
                </button>
                <button onclick="resetAtomGame()" style="background: #334155; color: white; border: none; padding: 7px 10px; border-radius: 8px; font-size: 11px; font-weight: 700; cursor: pointer; margin-left: auto;">
                    ↺ Clear
                </button>
                <button onclick="nextElementChallenge()" style="background: #D97706; color: white; border: none; padding: 7px 12px; border-radius: 8px; font-size: 11px; font-weight: 800; cursor: pointer;">
                    Next Element ➔
                </button>
            </div>

            <!-- Live Status -->
            <div style="display: grid; grid-template-columns: repeat(4, 1fr); gap: 6px; margin-top: 8px; font-size: 10px;">
                <div style="background: #131E32; padding: 4px 8px; border-radius: 6px; border-left: 2px solid #38BDF8;">
                    <div style="color: #94A3B8;">K SHELL (n=1)</div>
                    <div id="bg-tele-k" style="font-size: 12px; font-weight: 800; color: #38BDF8;">0 / 2</div>
                </div>
                <div style="background: #131E32; padding: 4px 8px; border-radius: 6px; border-left: 2px solid #C084FC;">
                    <div style="color: #94A3B8;">L SHELL (n=2)</div>
                    <div id="bg-tele-l" style="font-size: 12px; font-weight: 800; color: #C084FC;">0 / 8</div>
                </div>
                <div style="background: #131E32; padding: 4px 8px; border-radius: 6px; border-left: 2px solid #34D399;">
                    <div style="color: #94A3B8;">M SHELL (n=3)</div>
                    <div id="bg-tele-m" style="font-size: 12px; font-weight: 800; color: #34D399;">0 / 18</div>
                </div>
                <div style="background: #131E32; padding: 4px 8px; border-radius: 6px; border-left: 2px solid #F59E0B;">
                    <div style="color: #94A3B8;">TOTAL ELECTRONS</div>
                    <div id="bg-tele-tot" style="font-size: 12px; font-weight: 800; color: #F59E0B;">0 / 11</div>
                </div>
            </div>
        </div>

        <script>
        (function() {
            var canvas = document.getElementById('bg-canvas');
            var ctx = canvas.getContext('2d');
            var score = 0;
            var elements = [
                { name: 'Sodium', symbol: 'Na', Z: 11, config: [2, 8, 1] },
                { name: 'Carbon', symbol: 'C', Z: 6, config: [2, 4, 0] },
                { name: 'Oxygen', symbol: 'O', Z: 8, config: [2, 6, 0] },
                { name: 'Magnesium', symbol: 'Mg', Z: 12, config: [2, 8, 2] },
                { name: 'Argon', symbol: 'Ar', Z: 18, config: [2, 8, 8] }
            ];
            var currentIdx = 0;
            var shells = { K: 0, L: 0, M: 0 };
            var tick = 0;

            function currentElem() { return elements[currentIdx]; }

            window.addElectron = function(shell) {
                var maxCap = shell === 'K' ? 2 : shell === 'L' ? 8 : 18;
                if (shells[shell] >= maxCap) {
                    document.getElementById('bg-status').innerText = '⚠️ ' + shell + ' Shell Capacity Full! (Max ' + maxCap + ')';
                    document.getElementById('bg-status').style.color = '#EF4444';
                    return;
                }
                shells[shell]++;
                updateTele();
                checkCompletion();
            };

            function updateTele() {
                var e = currentElem();
                var tot = shells.K + shells.L + shells.M;
                document.getElementById('bg-tele-k').innerText = shells.K + ' / 2';
                document.getElementById('bg-tele-l').innerText = shells.L + ' / 8';
                document.getElementById('bg-tele-m').innerText = shells.M + ' / 18';
                document.getElementById('bg-tele-tot').innerText = tot + ' / ' + e.Z;
            }

            function checkCompletion() {
                var e = currentElem();
                if (shells.K === e.config[0] && shells.L === e.config[1] && shells.M === e.config[2]) {
                    score += 100;
                    document.getElementById('bg-score').innerText = score;
                    document.getElementById('bg-status').innerText = '🎉 PERFECT! ' + e.name + ' (' + e.config.filter(function(x){return x>0;}).join(',') + ') Stable Atom Synthesized!';
                    document.getElementById('bg-status').style.color = '#34D399';
                }
            }

            window.resetAtomGame = function() {
                shells = { K: 0, L: 0, M: 0 };
                updateTele();
                document.getElementById('bg-status').innerText = 'Add electrons to K, L, M shells';
                document.getElementById('bg-status').style.color = '#38BDF8';
            };

            window.nextElementChallenge = function() {
                currentIdx = (currentIdx + 1) % elements.length;
                var e = currentElem();
                document.getElementById('bg-elem-name').innerText = e.name + ' (' + e.symbol + ', Z=' + e.Z + ')';
                resetAtomGame();
            };

            function draw() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                tick += 0.02;

                var cx = canvas.width / 2;
                var cy = canvas.height / 2;
                var e = currentElem();

                // Nucleus
                ctx.fillStyle = '#EF4444';
                ctx.beginPath();
                ctx.arc(cx, cy, 18, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 11px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(e.symbol, cx, cy + 4);

                // Shell rings: K=40, L=65, M=85
                var radii = { K: 38, L: 62, M: 82 };
                var colors = { K: '#38BDF8', L: '#C084FC', M: '#34D399' };

                ['K', 'L', 'M'].forEach(function(sh, idx) {
                    var r = radii[sh];
                    ctx.strokeStyle = colors[sh];
                    ctx.lineWidth = 1.2;
                    ctx.setLineDash([4, 4]);
                    ctx.beginPath();
                    ctx.arc(cx, cy, r, 0, Math.PI * 2);
                    ctx.stroke();
                    ctx.setLineDash([]);

                    // Draw electrons in orbit
                    var count = shells[sh];
                    for (var i = 0; i < count; i++) {
                        var angle = (i / count) * Math.PI * 2 + tick * (idx === 1 ? -1 : 1);
                        var ex = cx + r * Math.cos(angle);
                        var ey = cy + r * Math.sin(angle);

                        ctx.fillStyle = colors[sh];
                        ctx.beginPath();
                        ctx.arc(ex, ey, 4.5, 0, Math.PI * 2);
                        ctx.fill();
                        ctx.strokeStyle = '#FFFFFF';
                        ctx.lineWidth = 1;
                        ctx.stroke();
                    }
                });

                requestAnimationFrame(draw);
            }

            updateTele();
            draw();
        })();
        </script>
        """
        model_3d_html = concept_game_html

        diagram_svg = """
        <svg viewBox="0 0 540 220" xmlns="http://www.w3.org/2000/svg" style="width: 100%; border-radius: 12px; background: #F8FAFC; border: 1.5px solid #CBD5E1;">
            <!-- Rutherford Scattering Layout -->
            <rect x="240" y="25" width="8" height="170" fill="#F59E0B" stroke="#B45309" stroke-width="1.5"/>
            <text x="244" y="208" font-size="10" font-weight="bold" fill="#B45309" text-anchor="middle">Gold Foil (1000 atoms thick)</text>

            <!-- Alpha Particle Source -->
            <rect x="25" y="85" width="55" height="50" rx="6" fill="#1E293B"/>
            <text x="52" y="115" font-size="11" font-weight="bold" fill="#F8FAFC" text-anchor="middle">α-Ray</text>
            <text x="52" y="128" font-size="8" fill="#94A3B8" text-anchor="middle">Source (He²⁺)</text>

            <!-- Most passed straight -->
            <line x1="80" y1="95" x2="480" y2="95" stroke="#16A34A" stroke-width="2.5"/>
            <path d="M 480 90 L 492 95 L 480 100 Z" fill="#16A34A"/>
            <text x="350" y="88" font-size="10" font-weight="bold" fill="#15803D">99.9% Pass Undeflected (Empty Space)</text>

            <line x1="80" y1="125" x2="480" y2="125" stroke="#16A34A" stroke-width="2.5"/>
            <path d="M 480 120 L 492 125 L 480 130 Z" fill="#16A34A"/>

            <!-- Deflected by small angle -->
            <path d="M 80 110 L 244 110 Q 255 108 380 60" fill="none" stroke="#2563EB" stroke-width="2.5"/>
            <path d="M 380 55 L 392 56 L 385 67 Z" fill="#2563EB"/>
            <text x="320" y="48" font-size="10" font-weight="bold" fill="#1D4ED8">Deflected (Near Positive Nucleus)</text>

            <!-- Rebounded 180 deg -->
            <path d="M 80 102 L 244 102 L 110 148" fill="none" stroke="#DC2626" stroke-width="2.5"/>
            <path d="M 110 140 L 100 152 L 115 152 Z" fill="#DC2626"/>
            <text x="120" y="172" font-size="10" font-weight="bold" fill="#B91C1C">1 in 12,000 Rebounds (Direct Hit on Nucleus)</text>
        </svg>
        """
        diagram_svg_html = wrap_svg_diagram(diagram_svg, "Rutherford Alpha Scattering Experiment Setup")

    # 4. MATHEMATICS: LINEAR EQUATIONS / COORDINATES / REAL NUMBERS
    elif is_math or any(k in top_clean for k in ["linear equation", "two variables", "rational", "exponent", "coordinate", "graph", "polynomial", "factorization", "number"]):
        simulation_html = """
        <div style="background: #0F172A; border-radius: 14px; padding: 16px; color: #F8FAFC; font-family: system-ui, sans-serif;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #334155; padding-bottom: 8px; margin-bottom: 12px;">
                <span style="font-weight: 800; font-size: 13.5px; color: #38BDF8;">🎮 Interactive Lab: Cartesian Linear Equation Grapher (y = mx + c)</span>
                <span style="background: #1E293B; border: 1px solid #475569; padding: 2px 8px; border-radius: 999px; font-size: 11px; color: #FBBF24;">Coordinate Geometry</span>
            </div>
            <div style="display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 12px;">
                <div style="flex: 1; min-width: 150px;">
                    <label style="font-size: 11.5px; color: #94A3B8; font-weight: 700;">Slope (m): <span id="val-slope" style="color: #38BDF8; font-weight: 800;">1.5</span></label>
                    <input type="range" id="slider-slope" min="-4" max="4" step="0.5" value="1.5" oninput="updateGraph()" style="width: 100%; accent-color: #38BDF8;">
                </div>
                <div style="flex: 1; min-width: 150px;">
                    <label style="font-size: 11.5px; color: #94A3B8; font-weight: 700;">Y-Intercept (c): <span id="val-int" style="color: #F59E0B; font-weight: 800;">2</span></label>
                    <input type="range" id="slider-int" min="-5" max="5" step="1" value="2" oninput="updateGraph()" style="width: 100%; accent-color: #F59E0B;">
                </div>
            </div>
            
            <canvas id="mathCanvas" width="580" height="150" style="background: #1E293B; border-radius: 10px; border: 1px solid #334155; width: 100%; display: block;"></canvas>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-top: 12px;">
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #38BDF8;">
                    <div style="font-size: 10px; color: #94A3B8;">ACTIVE EQUATION</div>
                    <div id="disp-eqn" style="font-size: 14px; font-weight: 800; color: #38BDF8;">y = 1.5x + 2</div>
                </div>
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #F59E0B;">
                    <div style="font-size: 10px; color: #94A3B8;">Y-INTERCEPT (0, c)</div>
                    <div id="disp-yint" style="font-size: 14px; font-weight: 800; color: #F59E0B;">(0, 2)</div>
                </div>
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #34D399;">
                    <div style="font-size: 10px; color: #94A3B8;">X-INTERCEPT (-c/m, 0)</div>
                    <div id="disp-xint" style="font-size: 14px; font-weight: 800; color: #34D399;">(-1.33, 0)</div>
                </div>
            </div>
        </div>

        <script>
            var mCanvas = document.getElementById('mathCanvas');
            var mCtx = mCanvas.getContext('2d');

            function updateGraph() {
                var m = parseFloat(document.getElementById('slider-slope').value);
                var c = parseFloat(document.getElementById('slider-int').value);

                document.getElementById('val-slope').innerText = m;
                document.getElementById('val-int').innerText = c;

                var sign = c >= 0 ? '+ ' + c : '- ' + Math.abs(c);
                document.getElementById('disp-eqn').innerText = 'y = ' + m + 'x ' + sign;
                document.getElementById('disp-yint').innerText = '(0, ' + c + ')';
                var xInt = m !== 0 ? (-c / m).toFixed(2) : 'None (Horizontal)';
                document.getElementById('disp-xint').innerText = m !== 0 ? '(' + xInt + ', 0)' : 'Parallel to X-axis';

                drawMathGraph(m, c);
            }

            function drawMathGraph(m, c) {
                mCtx.clearRect(0, 0, mCanvas.width, mCanvas.height);
                var origX = mCanvas.width / 2;
                var origY = mCanvas.height / 2;
                var scale = 14;

                // Axes
                mCtx.strokeStyle = '#475569';
                mCtx.lineWidth = 1.5;
                mCtx.beginPath();
                mCtx.moveTo(20, origY);
                mCtx.lineTo(mCanvas.width - 20, origY);
                mCtx.moveTo(origX, 10);
                mCtx.lineTo(origX, mCanvas.height - 10);
                mCtx.stroke();

                // Origin Label
                mCtx.fillStyle = '#94A3B8';
                mCtx.font = '10px sans-serif';
                mCtx.fillText('(0,0)', origX + 4, origY + 12);
                mCtx.fillText('X', mCanvas.width - 15, origY - 4);
                mCtx.fillText('Y', origX + 4, 15);

                // Draw line: y = m*x + c
                mCtx.strokeStyle = '#38BDF8';
                mCtx.lineWidth = 3;
                mCtx.beginPath();

                for (var px = -15; px <= 15; px += 0.5) {
                    var py = (m * px) + c;
                    var cx = origX + (px * scale);
                    var cy = origY - (py * scale);
                    if (px === -15) mCtx.moveTo(cx, cy);
                    else mCtx.lineTo(cx, cy);
                }
                mCtx.stroke();

                // Intercept points
                var yintCY = origY - (c * scale);
                mCtx.fillStyle = '#F59E0B';
                mCtx.beginPath();
                mCtx.arc(origX, yintCY, 5, 0, Math.PI * 2);
                mCtx.fill();

                if (m !== 0) {
                    var xVal = -c / m;
                    var xintCX = origX + (xVal * scale);
                    mCtx.fillStyle = '#34D399';
                    mCtx.beginPath();
                    mCtx.arc(xintCX, origY, 5, 0, Math.PI * 2);
                    mCtx.fill();
                }
            }

            updateGraph();
        </script>
        """

        workflow_mermaid = """
        flowchart TD
            A["🎯 Real Numbers Set ℝ"] --> B["🟢 Rational Numbers ℚ (p/q, q ≠ 0)"]
            A --> C["🟠 Irrational Numbers ℚ' (Non-terminating & Non-recurring)"]
            B --> D1["Terminating Decimals: q = 2ᵐ · 5ⁿ (e.g. 3/8 = 0.375)"]
            B --> D2["Non-terminating Repeating: 1/3 = 0.333..."]
            C --> E["Surds & Transcendental: √2, √3, √5, π"]
            E --> F["Rationalizing Denominator: 1/(a + √b) × (a - √b)/(a - √b)"]
            F --> G["Clean Integer Denominator: (a² - b)"]
        """

        phet_url = "https://phet.colorado.edu/sims/html/graphing-lines/latest/graphing-lines_all.html"
        explorer_3d_url = "https://www.geogebra.org/3d"

        # Interactive Concept Game: Rational vs Irrational Speed Sort Challenge
        concept_game_html = """
        <div style="background: #0B1120; border-radius: 14px; padding: 14px; color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; user-select: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1E293B; padding-bottom: 8px; margin-bottom: 10px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-weight: 900; font-size: 13.5px; color: #38BDF8;">🕹️ Rational vs Irrational Speed Sort Arcade</span>
                    <span style="background: #1E293B; border: 1px solid #334155; color: #FBBF24; font-size: 10px; padding: 2px 8px; border-radius: 999px; font-weight: 700;">Math Mini-Game</span>
                </div>
                <div style="display: flex; gap: 10px; align-items: center;">
                    <span style="font-size: 11px; color: #94A3B8;">SCORE: <strong id="mg-score" style="color: #34D399; font-size: 13px;">0</strong></span>
                    <span style="font-size: 11px; color: #94A3B8;">STREAK: <strong id="mg-streak" style="color: #F59E0B; font-size: 13px;">0x</strong></span>
                </div>
            </div>

            <!-- Goal Ribbon -->
            <div style="background: #131E32; border: 1px solid #1E293B; border-radius: 8px; padding: 6px 12px; margin-bottom: 8px; font-size: 11.5px; color: #CBD5E1; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 6px;">
                <div>
                    🎯 <strong>Mission:</strong> Sort the falling number into <strong>Rational Q (p/q)</strong> or <strong>Irrational Q' (non-terminating & non-recurring)</strong>!
                </div>
                <div id="mg-status" style="font-weight: 800; color: #38BDF8;">Sort before timer runs out!</div>
            </div>

            <!-- Canvas -->
            <div style="position: relative; width: 100%; height: 185px; background: radial-gradient(circle at center, #1E293B 0%, #0F172A 100%); border-radius: 10px; border: 1.5px solid #334155; overflow: hidden;" id="mg-canvas-box">
                <canvas id="mg-canvas" width="560" height="185" style="display: block; width: 100%; height: 100%;"></canvas>
            </div>

            <!-- Big Sorting Buttons -->
            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 12px; margin-top: 10px;">
                <button onclick="sortNumber('rational')" style="background: linear-gradient(135deg, #1D4ED8 0%, #2563EB 100%); color: white; border: none; padding: 12px; border-radius: 10px; font-weight: 900; font-size: 14px; cursor: pointer; box-shadow: 0 4px 10px rgba(37,99,235,0.35);">
                    🔵 SORT AS RATIONAL (Q: p/q)
                </button>
                <button onclick="sortNumber('irrational')" style="background: linear-gradient(135deg, #B45309 0%, #D97706 100%); color: white; border: none; padding: 12px; border-radius: 10px; font-weight: 900; font-size: 14px; cursor: pointer; box-shadow: 0 4px 10px rgba(217,119,6,0.35);">
                    🟡 SORT AS IRRATIONAL (Q': Surds/π)
                </button>
            </div>

            <!-- Explanation Callout -->
            <div id="mg-expl" style="margin-top: 8px; background: #131E32; padding: 6px 12px; border-radius: 8px; border-left: 3px solid #38BDF8; font-size: 11px; color: #94A3B8;">
                Pedagogical Rule: Rational numbers terminate or repeat in decimal form. Irrational numbers are non-terminating & non-recurring.
            </div>
        </div>

        <script>
        (function() {
            var canvas = document.getElementById('mg-canvas');
            var ctx = canvas.getContext('2d');
            var score = 0, streak = 0;
            var numbers = [
                { val: '3/8', type: 'rational', expl: '3/8 = 0.375 (Terminating decimal = p/q form)' },
                { val: '√2', type: 'irrational', expl: '√2 = 1.41421... (Non-terminating & non-recurring surd)' },
                { val: '0.333...', type: 'rational', expl: '0.333... = 1/3 (Non-terminating repeating decimal)' },
                { val: 'π', type: 'irrational', expl: 'π = 3.14159... (Transcendental non-recurring constant)' },
                { val: '√25', type: 'rational', expl: '√25 = 5 = 5/1 (Square root of perfect square is an integer)' },
                { val: '√7', type: 'irrational', expl: '√7 is not a perfect square, hence irrational' },
                { val: '22/7', type: 'rational', expl: '22/7 is explicitly written in p/q form (q != 0)' },
                { val: '-4/5', type: 'rational', expl: '-4/5 = -0.8 (Negative terminating fraction)' },
                { val: '0.1010010001...', type: 'irrational', expl: 'Non-repeating pattern of zeroes makes it irrational' },
                { val: '√81', type: 'rational', expl: '√81 = 9 = 9/1 (Perfect square root = Rational)' }
            ];
            var currentIdx = 0;
            var numY = 25;

            function currentNum() { return numbers[currentIdx]; }

            window.sortNumber = function(chosenType) {
                var n = currentNum();
                if (chosenType === n.type) {
                    streak++;
                    score += 50 * streak;
                    document.getElementById('mg-score').innerText = score;
                    document.getElementById('mg-streak').innerText = streak + 'x';
                    document.getElementById('mg-status').innerText = '🎉 CORRECT! (+ ' + (50 * streak) + ' PTS)';
                    document.getElementById('mg-status').style.color = '#34D399';
                } else {
                    streak = 0;
                    document.getElementById('mg-streak').innerText = '0x';
                    document.getElementById('mg-status').innerText = '❌ INCORRECT! ' + n.val + ' is ' + n.type.toUpperCase();
                    document.getElementById('mg-status').style.color = '#EF4444';
                }
                document.getElementById('mg-expl').innerText = '💡 Why: ' + n.expl;
                currentIdx = (currentIdx + 1) % numbers.length;
                numY = 25;
            };

            function draw() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                var n = currentNum();

                // Collectors
                // Left Rational
                ctx.fillStyle = 'rgba(37, 99, 235, 0.2)';
                ctx.strokeStyle = '#2563EB';
                ctx.lineWidth = 2;
                ctx.roundRect(20, 110, 160, 65, 10);
                ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#60A5FA';
                ctx.font = 'bold 12px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('Rational Zone (Q)', 100, 138);
                ctx.font = '9.5px sans-serif';
                ctx.fillText('p/q, terminating, repeating', 100, 155);

                // Right Irrational
                ctx.fillStyle = 'rgba(217, 119, 6, 0.2)';
                ctx.strokeStyle = '#D97706';
                ctx.lineWidth = 2;
                ctx.roundRect(canvas.width - 180, 110, 160, 65, 10);
                ctx.fill(); ctx.stroke();
                ctx.fillStyle = '#FBBF24';
                ctx.font = 'bold 12px sans-serif';
                ctx.fillText('Irrational Zone (Q')', canvas.width - 100, 138);
                ctx.font = '9.5px sans-serif';
                ctx.fillText('Non-terminating & non-recurring', canvas.width - 100, 155);

                // Falling Number Orb
                numY += 0.4;
                if (numY > 95) numY = 25;

                ctx.fillStyle = '#38BDF8';
                ctx.beginPath();
                ctx.arc(canvas.width / 2, numY, 26, 0, Math.PI * 2);
                ctx.fill();
                ctx.strokeStyle = '#FFFFFF';
                ctx.lineWidth = 2;
                ctx.stroke();

                ctx.fillStyle = '#0F172A';
                ctx.font = 'bold 15px sans-serif';
                ctx.fillText(n.val, canvas.width / 2, numY + 5);

                requestAnimationFrame(draw);
            }

            draw();
        })();
        </script>
        """
        model_3d_html = concept_game_html

        diagram_svg = """
        <svg viewBox="0 0 540 220" xmlns="http://www.w3.org/2000/svg" style="width: 100%; border-radius: 12px; background: #F8FAFC; border: 1.5px solid #CBD5E1;">
            <!-- Real Number Venn Diagram -->
            <rect x="20" y="20" width="500" height="180" rx="14" fill="#F1F5F9" stroke="#64748B" stroke-width="2"/>
            <text x="40" y="42" font-size="13" font-weight="bold" fill="#334155">Real Numbers Set (R)</text>

            <!-- Rational Numbers Oval -->
            <ellipse cx="180" cy="115" rx="140" ry="65" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/>
            <text x="180" y="80" font-size="13" font-weight="bold" fill="#1E40AF" text-anchor="middle">Rational Numbers Q (p/q, q != 0)</text>
            <text x="180" y="105" font-size="11" fill="#1D4ED8" text-anchor="middle">Integers Z (...-2, -1, 0, 1, 2...)</text>
            <text x="180" y="125" font-size="11" fill="#1D4ED8" text-anchor="middle">Fractions: 1/2, 3/8, -4/5</text>
            <text x="180" y="145" font-size="10.5" fill="#1E3A8A" text-anchor="middle">Repeating Decimals: 0.333... = 1/3</text>

            <!-- Irrational Numbers Oval -->
            <ellipse cx="400" cy="115" rx="95" ry="65" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
            <text x="400" y="80" font-size="12.5" font-weight="bold" fill="#92400E" text-anchor="middle">Irrational Q-prime</text>
            <text x="400" y="105" font-size="11" fill="#78350F" text-anchor="middle">Non-Terminating &amp;</text>
            <text x="400" y="125" font-size="11" fill="#78350F" text-anchor="middle">Non-Recurring</text>
            <text x="400" y="150" font-size="12" font-weight="bold" fill="#B45309" text-anchor="middle">sqrt(2), sqrt(3), pi</text>
        </svg>
        """
        diagram_svg_html = wrap_svg_diagram(diagram_svg, "Real Number System & Decimal Expansions")


    # 5. BIOLOGY: CELL BIOLOGY, LIFE PROCESSES, OSMOSIS & GENETICS
    elif is_bio:
        simulation_html = """
        <div style="background: #064E3B; border-radius: 14px; padding: 16px; color: #F8FAFC; font-family: system-ui, sans-serif;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #047857; padding-bottom: 8px; margin-bottom: 12px;">
                <span style="font-weight: 800; font-size: 13.5px; color: #6EE7B7;">🔬 Interactive Lab: Cell Osmosis & Turgor Pressure Simulator</span>
                <span style="background: #022C22; border: 1px solid #059669; padding: 2px 8px; border-radius: 999px; font-size: 11px; color: #A7F3D0;">Cellular Biophysics</span>
            </div>
            
            <div style="display: flex; gap: 16px; flex-wrap: wrap; margin-bottom: 12px;">
                <div style="flex: 1; min-width: 150px;">
                    <label style="font-size: 11.5px; color: #D1FAE5; font-weight: 700;">External Solution Tonicity: <span id="val-tonicity" style="color: #FBBF24; font-weight: 800;">Hypotonic (Pure Water)</span></label>
                    <input type="range" id="slider-tonicity" min="0" max="100" value="15" oninput="updateOsmosis()" style="width: 100%; accent-color: #10B981;">
                </div>
                <div style="flex: 1; min-width: 150px;">
                    <label style="font-size: 11.5px; color: #D1FAE5; font-weight: 700;">Cell Model Type:</label>
                    <select id="select-celltype" onchange="updateOsmosis()" style="width: 100%; background: #022C22; color: #6EE7B7; border: 1px solid #059669; border-radius: 6px; padding: 4px 8px; font-weight: 700; font-size: 11.5px;">
                        <option value="plant">Plant Cell (Rigid Cellulose Wall)</option>
                        <option value="animal">Animal Red Blood Cell (Flexible Plasma Membrane)</option>
                    </select>
                </div>
            </div>

            <!-- Canvas Viewport -->
            <canvas id="osmosisCanvas" width="580" height="170" style="background: #022C22; border-radius: 10px; border: 1px solid #047857; width: 100%; display: block;"></canvas>

            <!-- Live Calculated Readouts -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px; margin-top: 12px;">
                <div style="background: #022C22; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #34D399;">
                    <div style="font-size: 10px; color: #9AE6B4;">NET WATER FLUX (ΔΨ)</div>
                    <div id="disp-flux" style="font-size: 13.5px; font-weight: 800; color: #6EE7B7;">Endosmosis (Inward)</div>
                </div>
                <div style="background: #022C22; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #38BDF8;">
                    <div style="font-size: 10px; color: #9AE6B4;">TURGOR PRESSURE / VOLUME</div>
                    <div id="disp-turgor" style="font-size: 13.5px; font-weight: 800; color: #38BDF8;">+320 kPa (Turgid)</div>
                </div>
                <div style="background: #022C22; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #FBBF24;">
                    <div style="font-size: 10px; color: #9AE6B4;">CELL PHYSIOLOGICAL STATE</div>
                    <div id="disp-state" style="font-size: 13.5px; font-weight: 800; color: #FBBF24;">Fully Turgid (Plant)</div>
                </div>
                <div style="background: #022C22; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #F472B6;">
                    <div style="font-size: 10px; color: #9AE6B4;">WATER POTENTIAL (Ψw)</div>
                    <div id="disp-pot" style="font-size: 13.5px; font-weight: 800; color: #F472B6;">-150 kPa</div>
                </div>
            </div>

            <div style="display: flex; gap: 8px; margin-top: 10px; flex-wrap: wrap;">
                <button onclick="setTonicityPreset(5)" style="background: #047857; color: white; border: none; padding: 5px 12px; border-radius: 6px; font-weight: 700; font-size: 11px; cursor: pointer;">💧 Pure Distilled Water (Hypotonic)</button>
                <button onclick="setTonicityPreset(50)" style="background: #0D9488; color: white; border: none; padding: 5px 12px; border-radius: 6px; font-weight: 700; font-size: 11px; cursor: pointer;">⚖️ 0.9% Isotonic Saline</button>
                <button onclick="setTonicityPreset(90)" style="background: #B45309; color: white; border: none; padding: 5px 12px; border-radius: 6px; font-weight: 700; font-size: 11px; cursor: pointer;">🧂 10% Hypertonic Salt Solution</button>
            </div>
        </div>

        <script>
        (function() {
            var canvas = document.getElementById('osmosisCanvas');
            if (!canvas) return;
            var ctx = canvas.getContext('2d');
            var particles = [];
            for (var i = 0; i < 40; i++) {
                particles.push({
                    x: Math.random() * canvas.width,
                    y: Math.random() * canvas.height,
                    vx: (Math.random() - 0.5) * 1.5,
                    vy: (Math.random() - 0.5) * 1.5
                });
            }

            window.setTonicityPreset = function(val) {
                var slider = document.getElementById('slider-tonicity');
                if (slider) {
                    slider.value = val;
                    updateOsmosis();
                }
            };

            window.updateOsmosis = function() {
                var tonicity = parseInt(document.getElementById('slider-tonicity').value);
                var cellType = document.getElementById('select-celltype').value;

                var tonLabel = "Isotonic Solution (Equilibrium)";
                var fluxLabel = "No Net Flux (Dynamic Eq.)";
                var turgorLabel = "0 kPa (Flaccid)";
                var stateLabel = "Normal Unstressed";
                var potLabel = "-400 kPa";

                if (tonicity < 40) {
                    tonLabel = "Hypotonic (Dilute Exterior, High Water Pot.)";
                    fluxLabel = "Endosmosis (Water Inward ➔)";
                    if (cellType === "plant") {
                        turgorLabel = "+380 kPa (High Turgor)";
                        stateLabel = "Turgid (Rigid Wall Holds) ✨";
                    } else {
                        turgorLabel = "+450 kPa (Osmotic Lysis)";
                        stateLabel = "Hemolysis / Bursts 💥";
                    }
                    potLabel = "-100 kPa";
                } else if (tonicity > 60) {
                    tonLabel = "Hypertonic (Concentrated Solute Exterior)";
                    fluxLabel = "Exosmosis (Water Outward ⬅)";
                    if (cellType === "plant") {
                        turgorLabel = "-250 kPa (Negative)";
                        stateLabel = "Plasmolysis (Membrane Detached) 🥀";
                    } else {
                        turgorLabel = "-300 kPa (Crenated)";
                        stateLabel = "Crenation (Shriveled RBC) ⚠️";
                    }
                    potLabel = "-950 kPa";
                }

                document.getElementById('val-tonicity').innerText = tonLabel;
                document.getElementById('disp-flux').innerText = fluxLabel;
                document.getElementById('disp-turgor').innerText = turgorLabel;
                document.getElementById('disp-state').innerText = stateLabel;
                document.getElementById('disp-pot').innerText = potLabel;

                drawOsmosis(tonicity, cellType);
            };

            function drawOsmosis(tonicity, cellType) {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                var cx = canvas.width / 2;
                var cy = canvas.height / 2;

                // Outer solution background hue
                var bgAlpha = tonicity / 150;
                ctx.fillStyle = 'rgba(217, 119, 6, ' + bgAlpha + ')';
                ctx.fillRect(0, 0, canvas.width, canvas.height);

                // Water molecules in background
                ctx.fillStyle = '#6EE7B7';
                particles.forEach(function(p) {
                    p.x += p.vx;
                    p.y += p.vy;
                    if (p.x < 0) p.x = canvas.width;
                    if (p.x > canvas.width) p.x = 0;
                    if (p.y < 0) p.y = canvas.height;
                    if (p.y > canvas.height) p.y = 0;
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 2, 0, Math.PI * 2);
                    ctx.fill();
                });

                if (cellType === "plant") {
                    // Cellulose Cell Wall (Fixed Rect)
                    ctx.strokeStyle = '#10B981';
                    ctx.lineWidth = 5;
                    ctx.strokeRect(cx - 110, cy - 65, 220, 130);

                    // Cell Wall Label
                    ctx.fillStyle = '#A7F3D0';
                    ctx.font = 'bold 10px sans-serif';
                    ctx.fillText('Rigid Cellulose Cell Wall (Protects against Lysis)', cx - 105, cy - 72);

                    // Plasma membrane size changes based on tonicity
                    var shrink = (tonicity > 60) ? (tonicity - 60) * 0.7 : 0;
                    var memW = 210 - shrink * 2;
                    var memH = 120 - shrink * 1.5;

                    ctx.fillStyle = '#065F46';
                    ctx.fillRect(cx - memW / 2, cy - memH / 2, memW, memH);
                    ctx.strokeStyle = '#34D399';
                    ctx.lineWidth = 2;
                    ctx.strokeRect(cx - memW / 2, cy - memH / 2, memW, memH);

                    // Central Vacuole
                    var vacW = memW * 0.55;
                    var vacH = memH * 0.55;
                    ctx.fillStyle = '#0284C7';
                    ctx.beginPath();
                    ctx.ellipse(cx, cy, vacW / 2, vacH / 2, 0, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.fillStyle = '#BAE6FD';
                    ctx.font = 'bold 9.5px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText('Central Vacuole (Cell Sap)', cx, cy + 3);

                    // Nucleus
                    ctx.fillStyle = '#7C3AED';
                    ctx.beginPath();
                    ctx.arc(cx - memW / 3, cy - memH / 4, 12, 0, Math.PI * 2);
                    ctx.fill();

                    // Chloroplast dots
                    ctx.fillStyle = '#22C55E';
                    [-40, 45, 60, -60].forEach(function(dx, idx) {
                        ctx.beginPath();
                        ctx.arc(cx + dx, cy + ((idx % 2 === 0) ? 35 : -35), 7, 0, Math.PI * 2);
                        ctx.fill();
                    });
                } else {
                    // Animal RBC (No cell wall)
                    var radius = 55;
                    if (tonicity < 40) {
                        radius = 75; // swollen or lysed
                    } else if (tonicity > 60) {
                        radius = 40; // crenated
                    }

                    ctx.fillStyle = '#DC2626';
                    ctx.beginPath();
                    ctx.arc(cx, cy, radius, 0, Math.PI * 2);
                    ctx.fill();
                    ctx.strokeStyle = '#FCA5A5';
                    ctx.lineWidth = 3;
                    ctx.stroke();

                    // Inner biconcave impression
                    ctx.fillStyle = '#991B1B';
                    ctx.beginPath();
                    ctx.arc(cx, cy, radius * 0.45, 0, Math.PI * 2);
                    ctx.fill();

                    ctx.fillStyle = '#FFFFFF';
                    ctx.font = 'bold 11px sans-serif';
                    ctx.textAlign = 'center';
                    if (tonicity < 40) {
                        ctx.fillText('💥 Swollen / Osmotic Lysis', cx, cy - radius - 8);
                    } else if (tonicity > 60) {
                        ctx.fillText('⚠️ Shriveled / Crenated RBC', cx, cy - radius - 8);
                    } else {
                        ctx.fillText('✨ Biconcave RBC Disc', cx, cy - radius - 8);
                    }
                }
            }

            setInterval(function() {
                var ton = parseInt(document.getElementById('slider-tonicity').value);
                var ctype = document.getElementById('select-celltype').value;
                drawOsmosis(ton, ctype);
            }, 100);

            updateOsmosis();
        })();
        </script>
        """

        workflow_mermaid = """flowchart TD
    subgraph Circ["Human Double Circulation (William Harvey Pathway)"]
        Deox["Systemic Tissues: Deoxygenated Blood"] -->|Superior & Inferior Vena Cava| RA["Right Atrium"]
        RA -->|Tricuspid Valve| RV["Right Ventricle"]
        RV -->|Pulmonary Artery (Deox)| Lungs["Lungs Alveolar Capillaries: Gas Exchange (CO2 out, O2 in)"]
        Lungs -->|Pulmonary Veins (Oxygenated)| LA["Left Atrium"]
        LA -->|Bicuspid / Mitral Valve| LV["Left Ventricle (Thick Myocardium)"]
        LV -->|Systemic Aorta (High Hydrostatic Pressure)| Organs["Vital Organs & Tissues (Cellular Respiration: C6H12O6 + 6O2)"]
    end
    subgraph Excr["Nephron Renal Filtration (Kidney Unit)"]
        RenalArt["Renal Artery"] --> Glom["Glomerulus (Fenestrated Capillaries)"]
        Glom -->|High Pressure Ultrafiltration| Bow["Bowman's Capsule (Primary Filtrate: Glucose, Amino Acids, Urea)"]
        Bow --> PCT["PCT: 100% Selective Reabsorption of Glucose & 70% Electrolytes"]
        PCT --> Loop["Loop of Henle: Countercurrent Mechanism & Water Reabsorption"]
        Loop --> DCT["DCT: Hormonal Tubular Secretion & Water Conservation (ADH)"]
        DCT --> Urine["Collecting Duct ➔ Ureter ➔ Urinary Bladder (Urea Excretion)"]
    end
    Circ -.->|Nutrient & Waste Exchange| Excr
    style LA fill:#EFF6FF,stroke:#2563EB,stroke-width:2px;
    style LV fill:#EFF6FF,stroke:#2563EB,stroke-width:2px;
    style RV fill:#FEF2F2,stroke:#DC2626,stroke-width:2px;
    style RA fill:#FEF2F2,stroke:#DC2626,stroke-width:2px;
    style Bow fill:#ECFDF5,stroke:#059669,stroke-width:2px;
    style PCT fill:#ECFDF5,stroke:#059669,stroke-width:2px;
        """

        phet_url = "https://phet.colorado.edu/sims/html/membrane-transport/latest/membrane-transport_en.html"
        explorer_3d_url = "https://www.geogebra.org/m/k8c9p8vz"

        concept_game_html = """
        <div style="background: #022C22; border-radius: 14px; padding: 14px; color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; user-select: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #065F46; padding-bottom: 8px; margin-bottom: 10px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-weight: 900; font-size: 13.5px; color: #6EE7B7;">🧬 Cell Defender: Organelle Function & Osmosis Mastery Arcade</span>
                    <span style="background: #064E3B; border: 1px solid #059669; color: #A7F3D0; font-size: 10px; padding: 2px 8px; border-radius: 999px; font-weight: 700;">Biology Mini-Game</span>
                </div>
                <div style="display: flex; gap: 12px; align-items: center;">
                    <span style="font-size: 11px; color: #9AE6B4;">SCORE: <strong id="bio-score" style="color: #FCD34D; font-size: 14px;">0</strong></span>
                    <span style="font-size: 11px; color: #9AE6B4;">STREAK: <strong id="bio-streak" style="color: #6EE7B7; font-size: 14px;">0🔥</strong></span>
                </div>
            </div>

            <!-- Question Card -->
            <div style="background: #064E3B; border: 1px solid #059669; border-radius: 10px; padding: 12px 14px; margin-bottom: 12px;">
                <div style="font-size: 11px; color: #6EE7B7; text-transform: uppercase; font-weight: 800; letter-spacing: 0.5px; margin-bottom: 4px;" id="bio-cat">ORGANELLE IDENTIFICATION</div>
                <div style="font-size: 13.5px; font-weight: 700; color: #F8FAFC; line-height: 1.4;" id="bio-prompt">Loading question...</div>
            </div>

            <!-- 4 Options Grid -->
            <div style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 8px; margin-bottom: 10px;" id="bio-options"></div>

            <!-- Feedback Bar -->
            <div id="bio-feedback" style="min-height: 28px; font-size: 11.5px; font-weight: 700; border-radius: 6px; padding: 4px 10px; display: flex; align-items: center; justify-content: space-between; background: #065F46; color: #D1FAE5;">
                <span>Select the scientifically accurate organelle or physiological response to score!</span>
                <button onclick="nextBioQuestion()" style="background: #059669; color: white; border: none; padding: 3px 8px; border-radius: 4px; font-size: 10.5px; cursor: pointer; font-weight: 800;">Skip ⏩</button>
            </div>
        </div>

        <script>
        (function() {
            var questions = [
                {
                    cat: "CELL ORGANELLES & BIO-ENERGETICS",
                    prompt: "Which organelle is universally known as the 'Powerhouse of the Cell' because it synthesizes ATP through cellular respiration?",
                    opts: ["Mitochondria", "Ribosome", "Endoplasmic Reticulum", "Lysosome"],
                    ans: 0,
                    fact: "Mitochondria possess their own circular DNA and 70S ribosomes (Endosymbiotic origin)!"
                },
                {
                    cat: "OSMOTIC TONICITY",
                    prompt: "When a plant cell is immersed in a concentrated salt (hypertonic) solution, water flows out via exosmosis causing the cytoplasm to shrink away from the cell wall. This phenomenon is called:",
                    opts: ["Plasmolysis", "Hemolysis", "Depolarization", "Endocytosis"],
                    ans: 0,
                    fact: "Plasmolysis is reversible: placing the plasmolyzed cell back into hypotonic pure water causes deplasmolysis!"
                },
                {
                    cat: "HUMAN CIRCULATORY SYSTEM",
                    prompt: "Which blood vessel carries fully oxygenated blood from the lungs directly into the Left Atrium of the heart?",
                    opts: ["Pulmonary Veins", "Pulmonary Artery", "Aorta", "Superior Vena Cava"],
                    ans: 0,
                    fact: "Pulmonary veins are the only veins in human circulation that carry oxygen-rich blood!"
                },
                {
                    cat: "RENAL EXCRETION (NEPHRON)",
                    prompt: "In the functional unit of the kidney (Nephron), where does 100% of selective reabsorption of glucose and amino acids occur?",
                    opts: ["Proximal Convoluted Tubule (PCT)", "Bowman's Capsule", "Glomerulus", "Collecting Duct"],
                    ans: 0,
                    fact: "PCT has dense microvilli brush-borders providing massive surface area for active transport of vital nutrients!"
                },
                {
                    cat: "CELL DIVISION & DIGESTION",
                    prompt: "Which organelle is termed the 'Suicide Bag' because its hydrolytic enzymes digest cellular debris during apoptosis or damage?",
                    opts: ["Lysosome", "Centrosome", "Peroxisome", "Golgi Apparatus"],
                    ans: 0,
                    fact: "Lysosomal enzymes (acid hydrolases) function optimally at acidic pH ~ 4.5 maintained by proton pumps!"
                },
                {
                    cat: "MENDELIAN GENETICS",
                    prompt: "In a monohybrid cross between heterozygous tall pea plants (Tt x Tt), what is the phenotypic ratio of Tall to Dwarf offspring in the F2 generation?",
                    opts: ["3 : 1", "1 : 2 : 1", "9 : 3 : 3 : 1", "1 : 1"],
                    ans: 0,
                    fact: "The phenotypic ratio is 3 Tall : 1 Dwarf; while the genotypic ratio is 1 TT : 2 Tt : 1 tt!"
                }
            ];

            var score = 0;
            var streak = 0;
            var currentIdx = 0;

            function shuffle(arr) {
                var c = arr.slice();
                for (var i = c.length - 1; i > 0; i--) {
                    var j = Math.floor(Math.random() * (i + 1));
                    var t = c[i]; c[i] = c[j]; c[j] = t;
                }
                return c;
            }

            window.renderBioQ = function() {
                var q = questions[currentIdx];
                document.getElementById('bio-cat').innerText = q.cat;
                document.getElementById('bio-prompt').innerText = q.prompt;

                var container = document.getElementById('bio-options');
                container.innerHTML = '';

                // Create array of objects to track original answer index after shuffle
                var indexedOpts = q.opts.map(function(opt, idx) {
                    return { text: opt, isCorrect: (idx === q.ans) };
                });
                var shuffled = shuffle(indexedOpts);

                shuffled.forEach(function(item) {
                    var btn = document.createElement('button');
                    btn.innerText = item.text;
                    btn.style.background = '#047857';
                    btn.style.color = '#F8FAFC';
                    btn.style.border = '1px solid #10B981';
                    btn.style.borderRadius = '8px';
                    btn.style.padding = '8px 10px';
                    btn.style.fontWeight = '700';
                    btn.style.fontSize = '12px';
                    btn.style.cursor = 'pointer';
                    btn.style.textAlign = 'left';
                    btn.style.transition = 'all 0.15s ease';

                    btn.onmouseover = function() { btn.style.background = '#059669'; };
                    btn.onmouseout = function() { btn.style.background = '#047857'; };

                    btn.onclick = function() {
                        var fb = document.getElementById('bio-feedback');
                        if (item.isCorrect) {
                            score += 100 + (streak * 20);
                            streak += 1;
                            fb.style.background = '#065F46';
                            fb.style.color = '#A7F3D0';
                            fb.innerHTML = '<span>✅ <strong>Correct!</strong> ' + q.fact + '</span>';
                        } else {
                            streak = 0;
                            fb.style.background = '#7F1D1D';
                            fb.style.color = '#FECACA';
                            fb.innerHTML = '<span>❌ <strong>Incorrect.</strong> ' + q.fact + '</span>';
                        }
                        document.getElementById('bio-score').innerText = score;
                        document.getElementById('bio-streak').innerText = streak + '🔥';

                        setTimeout(function() {
                            window.nextBioQuestion();
                        }, 1300);
                    };

                    container.appendChild(btn);
                });
            };

            window.nextBioQuestion = function() {
                currentIdx = (currentIdx + 1) % questions.length;
                window.renderBioQ();
            };

            window.renderBioQ();
        })();
        </script>
        """

        model_3d_html = """
        <div style="background: #022C22; border-radius: 14px; padding: 14px; color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; text-align: center;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #065F46; padding-bottom: 6px; margin-bottom: 10px;">
                <span style="font-weight: 800; font-size: 13px; color: #6EE7B7;">🧬 3D Interactive Double Helix & Organelle Model</span>
                <span style="background: #064E3B; border: 1px solid #059669; padding: 2px 8px; border-radius: 999px; font-size: 10px; color: #A7F3D0;">Drag to Rotate 360°</span>
            </div>
            <canvas id="bio3dCanvas" width="480" height="240" style="background: #011C15; border-radius: 10px; border: 1px solid #065F46; width: 100%; display: block; cursor: grab;"></canvas>
            <div style="font-size: 10.5px; color: #9AE6B4; margin-top: 6px;">💡 Double-strand B-DNA antiparallel helix with major & minor grooves (Watson & Crick Architecture).</div>
        </div>
        <script>
        (function() {
            var canvas = document.getElementById('bio3dCanvas');
            if (!canvas) return;
            var ctx = canvas.getContext('2d');
            var angle = 0;
            var isDragging = false, lastX = 0;

            canvas.addEventListener('mousedown', function(e) { isDragging = true; lastX = e.clientX; });
            window.addEventListener('mouseup', function() { isDragging = false; });
            window.addEventListener('mousemove', function(e) {
                if (!isDragging) return;
                var dx = e.clientX - lastX;
                angle += dx * 0.02;
                lastX = e.clientX;
            });

            function render() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                if (!isDragging) angle += 0.02;

                var cx = canvas.width / 2;
                var cy = canvas.height / 2;
                var numBases = 28;

                for (var i = 0; i < numBases; i++) {
                    var y = (i - numBases / 2) * 8 + cy;
                    var theta = angle + (i * 0.45);
                    var x1 = cx + Math.sin(theta) * 55;
                    var z1 = Math.cos(theta);
                    var x2 = cx - Math.sin(theta) * 55;

                    // Base pair rungs
                    ctx.strokeStyle = (i % 2 === 0) ? 'rgba(56, 189, 248, 0.7)' : 'rgba(251, 191, 36, 0.7)';
                    ctx.lineWidth = 2.5;
                    ctx.beginPath();
                    ctx.moveTo(x1, y);
                    ctx.lineTo(x2, y);
                    ctx.stroke();

                    // Strand 1 phosphate-sugar ball
                    var r1 = 4.5 + z1 * 1.5;
                    ctx.fillStyle = '#10B981';
                    ctx.beginPath();
                    ctx.arc(x1, y, Math.max(2, r1), 0, Math.PI * 2);
                    ctx.fill();

                    // Strand 2 phosphate-sugar ball
                    var r2 = 4.5 - z1 * 1.5;
                    ctx.fillStyle = '#6EE7B7';
                    ctx.beginPath();
                    ctx.arc(x2, y, Math.max(2, r2), 0, Math.PI * 2);
                    ctx.fill();
                }

                requestAnimationFrame(render);
            }
            render();
        })();
        </script>
        """

        diagram_svg = f"""
        <svg viewBox="0 0 540 220" xmlns="http://www.w3.org/2000/svg" style="width: 100%; border-radius: 12px; background: #F0FDF4; border: 1.5px solid #86EFAC;">
            <!-- Outer Title Banner -->
            <rect x="15" y="10" width="510" height="26" rx="6" fill="#DCFCE7" stroke="#16A34A" stroke-width="1.2"/>
            <text x="270" y="27" font-size="11.5" font-weight="bold" fill="#14532D" text-anchor="middle">Standard Board Exam Diagram: Generalized Plant Cell &amp; Osmotic Organelles</text>
            
            <!-- Plant Cell Wall (Hexagonal / Polygon outline) -->
            <polygon points="60,45 280,45 310,130 280,205 60,205 30,130" fill="#BBF7D0" stroke="#15803D" stroke-width="4.5"/>
            <polygon points="63,48 277,48 306,130 277,202 63,202 34,130" fill="#DCFCE7" stroke="#22C55E" stroke-width="2"/>
            
            <!-- Large Central Vacuole -->
            <ellipse cx="160" cy="125" rx="75" ry="48" fill="#E0F2FE" stroke="#0284C7" stroke-width="2.5"/>
            <text x="160" y="122" font-size="11" font-weight="bold" fill="#0369A1" text-anchor="middle">Central Vacuole</text>
            <text x="160" y="137" font-size="9" fill="#0284C7" text-anchor="middle">(Cell Sap &amp; Turgor)</text>
            
            <!-- Nucleus with Double Membrane & Nucleolus -->
            <circle cx="85" cy="85" r="22" fill="#EDE9FE" stroke="#7C3AED" stroke-width="2"/>
            <circle cx="85" cy="85" r="8" fill="#6D28D9"/>
            <text x="85" y="117" font-size="9.5" font-weight="bold" fill="#5B21B6" text-anchor="middle">Nucleus &amp; DNA</text>
            
            <!-- Chloroplasts with Grana Stacks -->
            <ellipse cx="245" cy="75" rx="18" ry="12" fill="#15803D" stroke="#166534" stroke-width="1.5"/>
            <line x1="233" y1="75" x2="257" y2="75" stroke="#86EFAC" stroke-width="2"/>
            <line x1="236" y1="72" x2="254" y2="72" stroke="#86EFAC" stroke-width="1.5"/>
            <text x="245" y="96" font-size="8.5" font-weight="bold" fill="#166534" text-anchor="middle">Chloroplast</text>
            
            <!-- Mitochondria with Cristae Foldings -->
            <ellipse cx="240" cy="170" rx="20" ry="11" fill="#FEF3C7" stroke="#D97706" stroke-width="1.5"/>
            <path d="M 226 170 Q 233 164 240 170 T 254 170" stroke="#B45309" stroke-width="1.5" fill="none"/>
            <text x="240" y="190" font-size="8.5" font-weight="bold" fill="#92400E" text-anchor="middle">Mitochondria (ATP)</text>

            <!-- Labeled Legend Card on Right Side -->
            <rect x="335" y="45" width="190" height="160" rx="8" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="1.5"/>
            <text x="345" y="65" font-size="11" font-weight="bold" fill="#0F172A">Mandatory Exam Labels:</text>
            <text x="345" y="87" font-size="9.5" fill="#15803D">1. Cell Wall (Cellulose Rigidity)</text>
            <text x="345" y="107" font-size="9.5" fill="#0369A1">2. Tonoplast (Vacuolar Membrane)</text>
            <text x="345" y="127" font-size="9.5" fill="#166534">3. Chloroplast (Site of Calvin Cycle)</text>
            <text x="345" y="147" font-size="9.5" fill="#B45309">4. Mitochondria (Cellular Respiration)</text>
            <text x="345" y="167" font-size="9.5" fill="#5B21B6">5. Nucleus (Genetic Control Unit)</text>
            <text x="345" y="190" font-size="9" font-weight="bold" fill="#059669">✓ Class {class_num}th {subject} Standard</text>
        </svg>
        """
        diagram_svg_html = wrap_svg_diagram(diagram_svg, f"Technical Board Exam Diagram: {active_topic[:35]}")

    # 5. DYNAMIC / UNIVERSAL FALLBACK FOR OTHER TOPICS OR INGESTED MATERIAL
    else:
        simulation_html = f"""
        <div style="background: #0F172A; border-radius: 14px; padding: 16px; color: #F8FAFC; font-family: system-ui, sans-serif;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #334155; padding-bottom: 8px; margin-bottom: 12px;">
                <span style="font-weight: 800; font-size: 13.5px; color: #38BDF8;">🎮 Interactive Concept Visualizer: {active_topic}</span>
                <span style="background: #1E293B; border: 1px solid #475569; padding: 2px 8px; border-radius: 999px; font-size: 11px; color: #34D399;">Multi-Modal Science</span>
            </div>
            <div style="background: #1E293B; padding: 14px; border-radius: 10px; border: 1px solid #334155; margin-bottom: 12px;">
                <div style="font-size: 12.5px; font-weight: 700; color: #F8FAFC; margin-bottom: 6px;">📐 Interactive Parameter Modulation:</div>
                <div style="display: flex; gap: 12px; flex-wrap: wrap;">
                    <div style="flex: 1; min-width: 140px;">
                        <label style="font-size: 11px; color: #94A3B8;">Input Magnitude: <span id="dyn-val" style="color: #38BDF8; font-weight: bold;">75%</span></label>
                        <input type="range" id="dyn-slider" min="10" max="100" value="75" oninput="document.getElementById('dyn-val').innerText = this.value + '%'" style="width: 100%; accent-color: #38BDF8;">
                    </div>
                </div>
            </div>
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(130px, 1fr)); gap: 8px;">
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #38BDF8;">
                    <div style="font-size: 10px; color: #94A3B8;">CORE MECHANISM</div>
                    <div style="font-size: 13px; font-weight: 700; color: #38BDF8;">Direct Empirical Law</div>
                </div>
                <div style="background: #1E293B; padding: 8px 10px; border-radius: 8px; border-left: 3px solid #34D399;">
                    <div style="font-size: 10px; color: #94A3B8;">METRIC CONSISTENCY</div>
                    <div style="font-size: 13px; font-weight: 700; color: #34D399;">SI Dimensional Check ✓</div>
                </div>
            </div>
        </div>
        """

        workflow_mermaid = f"""
        flowchart TD
            A["🎯 Fundamental Concept: {active_topic}"] --> B["🔬 Observation & Empirical Hypothesis"]
            B --> C["📐 Governing Equation & Quantitative Laws"]
            C --> D["⚡ Experimental Verification & Boundary Conditions"]
            D --> E["🌟 Practical Real-World Applications & Board Exam Output"]
        """

        phet_url = "https://phet.colorado.edu/sims/html/forces-and-motion-basics/latest/forces-and-motion-basics_all.html"
        explorer_3d_url = "https://www.geogebra.org/3d"

        # Universal 3D Geodesic Spatial Explorer
        model_3d_html = """
        <div style="background: #0B1120; border-radius: 14px; padding: 12px; color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; user-select: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1E293B; padding-bottom: 8px; margin-bottom: 10px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-weight: 800; font-size: 13px; color: #38BDF8;">🌐 3D Spatial Concept Node Explorer: __TOPIC__</span>
                    <span style="background: #1E293B; border: 1px solid #334155; color: #34D399; font-size: 10px; padding: 1px 7px; border-radius: 999px; font-weight: 700;">Spatial Model 3D</span>
                </div>
                <div style="font-size: 10.5px; color: #94A3B8;">
                    🖱️ Click & drag to rotate in 3D • Scroll to zoom
                </div>
            </div>

            <div style="position: relative; width: 100%; height: 215px; background: radial-gradient(circle at center, #1E293B 0%, #0F172A 100%); border-radius: 10px; border: 1px solid #1E293B; overflow: hidden; cursor: grab;" id="univ-container">
                <canvas id="c3d-univ" width="580" height="215" style="display: block; width: 100%; height: 100%;"></canvas>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; margin-top: 8px;">
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #38BDF8;">
                    <div style="font-size: 9.5px; color: #94A3B8;">CONCEPT TOPIC</div>
                    <div style="font-size: 12px; font-weight: 800; color: #38BDF8;">__TOPIC__</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #34D399;">
                    <div style="font-size: 9.5px; color: #94A3B8;">SPATIAL VISUALIZER</div>
                    <div style="font-size: 12px; font-weight: 800; color: #34D399;">3D Interactive Core ✓</div>
                </div>
            </div>
        </div>

        <script>
        (function() {
            var canvas = document.getElementById('c3d-univ');
            var ctx = canvas.getContext('2d');
            var rotX = 0.3, rotY = -0.5;
            var isDragging = false;
            var lastMouseX = 0, lastMouseY = 0;
            var container = document.getElementById('univ-container');

            container.addEventListener('mousedown', function(e) {
                isDragging = true;
                lastMouseX = e.clientX;
                lastMouseY = e.clientY;
            });
            window.addEventListener('mouseup', function() { isDragging = false; });
            window.addEventListener('mousemove', function(e) {
                if (!isDragging) return;
                var dx = e.clientX - lastMouseX;
                var dy = e.clientY - lastMouseY;
                lastMouseX = e.clientX;
                lastMouseY = e.clientY;
                rotY += dx * 0.012;
                rotX += dy * 0.012;
            });

            function project(p) {
                var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
                var x1 = p.x * cosY + p.z * sinY;
                var z1 = -p.x * sinY + p.z * cosY;

                var cosX = Math.cos(rotX), sinX = Math.sin(rotX);
                var y2 = p.y * cosX - z1 * sinX;
                var z2 = p.y * sinX + z1 * cosX;

                var d = 380;
                var scale = d / (d + z2);
                return {
                    x: canvas.width / 2 + x1 * scale,
                    y: canvas.height / 2 - y2 * scale,
                    z: z2,
                    scale: scale
                };
            }

            var nodes = [];
            for (var i = 0; i < 12; i++) {
                var phi = Math.acos(-1 + (2 * i) / 12);
                var theta = Math.sqrt(12 * Math.PI) * phi;
                nodes.push({
                    x: 65 * Math.cos(theta) * Math.sin(phi),
                    y: 65 * Math.sin(theta) * Math.sin(phi),
                    z: 65 * Math.cos(phi)
                });
            }

            function render() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);
                if (!isDragging) rotY += 0.008;

                // Edges
                ctx.strokeStyle = 'rgba(56, 189, 248, 0.35)';
                ctx.lineWidth = 1.5;
                for (var i = 0; i < nodes.length; i++) {
                    for (var j = i + 1; j < nodes.length; j++) {
                        var dx = nodes[i].x - nodes[j].x;
                        var dy = nodes[i].y - nodes[j].y;
                        var dz = nodes[i].z - nodes[j].z;
                        var dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
                        if (dist < 75) {
                            var p1 = project(nodes[i]);
                            var p2 = project(nodes[j]);
                            ctx.beginPath();
                            ctx.moveTo(p1.x, p1.y);
                            ctx.lineTo(p2.x, p2.y);
                            ctx.stroke();
                        }
                    }
                }

                // Nodes
                nodes.forEach(function(n) {
                    var p = project(n);
                    ctx.fillStyle = '#38BDF8';
                    ctx.beginPath();
                    ctx.arc(p.x, p.y, 5 * p.scale, 0, Math.PI * 2);
                    ctx.fill();
                });

                requestAnimationFrame(render);
            }
            render();
        })();
        </script>
        """.replace("__TOPIC__", (active_topic or "")[:25])

        diagram_svg = f"""
        <svg viewBox="0 0 540 200" xmlns="http://www.w3.org/2000/svg" style="width: 100%; border-radius: 12px; background: #F8FAFC; border: 1.5px solid #CBD5E1;">
            <rect x="30" y="30" width="480" height="140" rx="12" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
            <text x="270" y="70" font-size="16" font-weight="bold" fill="#1E40AF" text-anchor="middle">Conceptual Architecture: {active_topic[:35]}</text>
            <text x="270" y="100" font-size="12" fill="#2563EB" text-anchor="middle">Input Phenomenon ➔ Governing Laws & SI Units ➔ Empirical Evidence</text>
            <text x="270" y="130" font-size="11" font-weight="bold" fill="#059669" text-anchor="middle">✓ Aligned with Class {class_num}th {subject} Standards</text>
        </svg>
        """
        diagram_svg_html = wrap_svg_diagram(diagram_svg, f"Technical Concept Diagram: {active_topic[:35]}")

    # Verified Interactive Learning Sources (5 Selectable Sources)
    learning_sources = [
        {
            "id": "canvas_sim",
            "title": "🎮 Interactive Animated Simulation Lab",
            "tag": "Hands-On HTML5 Canvas",
            "description": "Manipulate parameters (mass, force, time, temperature, slopes) with real-time dynamic calculations and vector animations."
        },
        {
            "id": "workflow_map",
            "title": "📊 Visual Step-by-Step Mechanism & Workflow",
            "tag": "Architecture Flowchart",
            "description": "Multi-stage visual mechanism diagram mapping cause, physical response, equations, and real-world exam outputs."
        },
        {
            "id": "phet_sim",
            "title": "🔬 PhET Interactive Simulation Virtual Lab",
            "tag": "Univ of Colorado Nobel Lab",
            "description": "Full interactive virtual laboratory embed used worldwide by CBSE, ICSE, and international educational boards."
        },
        {
            "id": "concept_game",
            "title": "🕹️ Interactive Concept Game",
            "tag": "Gamified Concept Mastery Arcade",
            "description": "Engaging interactive challenge to master curriculum principles through playable physics and chemistry game mechanics."
        },
        {
            "id": "exam_diagram",
            "title": "🖼️ Labeled Board Exam Technical Diagram",
            "tag": "Examiner Marking Scheme",
            "description": "High-contrast technical diagram highlighting all labeled parts, vector directions, and mandatory examiner keywords."
        }
    ]

    return {
        "topic": active_topic,
        "subject": subject,
        "class_num": class_num,
        "simulation_html": simulation_html,
        "workflow_mermaid": workflow_mermaid,
        "phet_url": phet_url,
        "explorer_3d_url": explorer_3d_url,
        "concept_game_html": concept_game_html,
        "model_3d_html": model_3d_html,
        "diagram_svg": diagram_svg,
        "diagram_svg_html": diagram_svg_html,
        "learning_sources": learning_sources
    }
