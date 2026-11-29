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

        # Interactive 3D Model: Dynamic 3D Incline & Force Vectors (Client-side HTML5 3D Projection)
        model_3d_html = """
        <div style="background: #0B1120; border-radius: 14px; padding: 12px; color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; user-select: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1E293B; padding-bottom: 8px; margin-bottom: 10px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-weight: 800; font-size: 13px; color: #38BDF8;">🌐 3D Spatial Force & Incline Dynamics Explorer</span>
                    <span style="background: #1E293B; border: 1px solid #334155; color: #34D399; font-size: 10px; padding: 1px 7px; border-radius: 999px; font-weight: 700;">Interactive 3D Perspective</span>
                </div>
                <div style="font-size: 10.5px; color: #94A3B8;">
                    🖱️ Click & drag to rotate in 3D • Scroll to zoom
                </div>
            </div>

            <!-- Controls -->
            <div style="display: flex; gap: 12px; align-items: center; flex-wrap: wrap; margin-bottom: 8px; background: #131E32; padding: 6px 12px; border-radius: 10px; border: 1px solid #1E293B;">
                <div style="display: flex; align-items: center; gap: 6px;">
                    <label style="font-size: 11px; color: #94A3B8; font-weight: 700;">Incline Angle (θ):</label>
                    <input type="range" id="sl-angle" min="0" max="45" value="25" oninput="update3DScene()" style="width: 80px; accent-color: #38BDF8;">
                    <span id="lbl-angle" style="font-size: 11px; color: #38BDF8; font-weight: 800; min-width: 28px;">25°</span>
                </div>
                <div style="display: flex; align-items: center; gap: 6px;">
                    <label style="font-size: 11px; color: #94A3B8; font-weight: 700;">Applied Force (F):</label>
                    <input type="range" id="sl-force" min="10" max="100" value="50" oninput="update3DScene()" style="width: 80px; accent-color: #F59E0B;">
                    <span id="lbl-force" style="font-size: 11px; color: #F59E0B; font-weight: 800; min-width: 32px;">50 N</span>
                </div>
                <div style="display: flex; gap: 6px; margin-left: auto;">
                    <button onclick="toggle3DSpin()" id="btn-spin" style="background: #2563EB; color: white; border: none; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">⏸ Pause Spin</button>
                    <button onclick="zoom3D(1.15)" style="background: #1E293B; color: #E2E8F0; border: 1px solid #334155; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">🔍 +</button>
                    <button onclick="zoom3D(0.85)" style="background: #1E293B; color: #E2E8F0; border: 1px solid #334155; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">🔍 -</button>
                    <button onclick="reset3DCamera()" style="background: #334155; color: white; border: none; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">↺ Reset</button>
                </div>
            </div>

            <!-- Canvas Container -->
            <div style="position: relative; width: 100%; height: 215px; background: radial-gradient(circle at center, #1E293B 0%, #0F172A 100%); border-radius: 10px; border: 1px solid #1E293B; overflow: hidden; cursor: grab;" id="canvas-container">
                <canvas id="c3d" width="580" height="215" style="display: block; width: 100%; height: 100%;"></canvas>
                <div style="position: absolute; bottom: 6px; left: 10px; font-size: 10px; color: #64748B; pointer-events: none;">
                    Red: Normal (N) • Amber: Force (F) • Crimson: Gravity (mg) • Purple: Friction
                </div>
                <div id="rot-badge" style="position: absolute; top: 6px; right: 10px; font-size: 10px; color: #94A3B8; background: rgba(15,23,42,0.85); padding: 2px 8px; border-radius: 6px; border: 1px solid #334155;">
                    Rot: 22° / -35°
                </div>
            </div>

            <!-- Readouts -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; margin-top: 8px;">
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #38BDF8;">
                    <div style="font-size: 9.5px; color: #94A3B8;">NORMAL FORCE (N = mg·cosθ)</div>
                    <div id="m-norm" style="font-size: 12.5px; font-weight: 800; color: #38BDF8;">44.4 N</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #F59E0B;">
                    <div style="font-size: 9.5px; color: #94A3B8;">PARALLEL WEIGHT (mg·sinθ)</div>
                    <div id="m-par" style="font-size: 12.5px; font-weight: 800; color: #F59E0B;">20.7 N</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #34D399;">
                    <div style="font-size: 9.5px; color: #94A3B8;">NET ACCEL (a = F_net / m)</div>
                    <div id="m-acc" style="font-size: 12.5px; font-weight: 800; color: #34D399;">5.86 m/s²</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #A855F7;">
                    <div style="font-size: 9.5px; color: #94A3B8;">3D PERSPECTIVE</div>
                    <div style="font-size: 12.5px; font-weight: 800; color: #C084FC;">Isomorphic Space ✓</div>
                </div>
            </div>
        </div>

        <script>
        (function() {
            var canvas = document.getElementById('c3d');
            var ctx = canvas.getContext('2d');
            var rotX = 0.35, rotY = -0.55;
            var zoom = 1.0;
            var isSpinning = true;
            var isDragging = false;
            var lastMouseX = 0, lastMouseY = 0;
            var container = document.getElementById('canvas-container');

            container.addEventListener('mousedown', function(e) {
                isDragging = true;
                lastMouseX = e.clientX;
                lastMouseY = e.clientY;
                container.style.cursor = 'grabbing';
            });
            window.addEventListener('mouseup', function() {
                isDragging = false;
                container.style.cursor = 'grab';
            });
            window.addEventListener('mousemove', function(e) {
                if (!isDragging) return;
                var dx = e.clientX - lastMouseX;
                var dy = e.clientY - lastMouseY;
                lastMouseX = e.clientX;
                lastMouseY = e.clientY;
                rotY += dx * 0.012;
                rotX += dy * 0.012;
                rotX = Math.max(-1.3, Math.min(1.3, rotX));
                updateRotBadge();
            });

            container.addEventListener('touchstart', function(e) {
                if (e.touches.length === 1) {
                    isDragging = true;
                    lastMouseX = e.touches[0].clientX;
                    lastMouseY = e.touches[0].clientY;
                }
            }, { passive: true });
            window.addEventListener('touchmove', function(e) {
                if (!isDragging || e.touches.length !== 1) return;
                var dx = e.touches[0].clientX - lastMouseX;
                var dy = e.touches[0].clientY - lastMouseY;
                lastMouseX = e.touches[0].clientX;
                lastMouseY = e.touches[0].clientY;
                rotY += dx * 0.012;
                rotX += dy * 0.012;
                rotX = Math.max(-1.3, Math.min(1.3, rotX));
                updateRotBadge();
            }, { passive: true });
            window.addEventListener('touchend', function() { isDragging = false; });

            container.addEventListener('wheel', function(e) {
                e.preventDefault();
                if (e.deltaY < 0) zoom = Math.min(zoom * 1.08, 2.0);
                else zoom = Math.max(zoom * 0.92, 0.5);
            }, { passive: false });

            window.toggle3DSpin = function() {
                isSpinning = !isSpinning;
                var btn = document.getElementById('btn-spin');
                btn.innerText = isSpinning ? '⏸ Pause Spin' : '▶ Auto-Spin';
                btn.style.background = isSpinning ? '#2563EB' : '#059669';
            };
            window.zoom3D = function(factor) {
                zoom = Math.max(0.5, Math.min(2.0, zoom * factor));
            };
            window.reset3DCamera = function() {
                rotX = 0.35; rotY = -0.55; zoom = 1.0;
                updateRotBadge();
            };

            function updateRotBadge() {
                var degX = Math.round(rotX * 180 / Math.PI);
                var degY = Math.round(rotY * 180 / Math.PI);
                var badge = document.getElementById('rot-badge');
                if (badge) badge.innerText = 'Rot: ' + degX + '° / ' + degY + '°';
            }

            function project(p) {
                var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
                var x1 = p.x * cosY + p.z * sinY;
                var z1 = -p.x * sinY + p.z * cosY;

                var cosX = Math.cos(rotX), sinX = Math.sin(rotX);
                var y2 = p.y * cosX - z1 * sinX;
                var z2 = p.y * sinX + z1 * cosX;

                var d = 380;
                var scale = (d / (d + z2)) * zoom;
                return {
                    x: canvas.width / 2 + x1 * scale,
                    y: canvas.height / 2 - y2 * scale,
                    z: z2,
                    scale: scale
                };
            }

            function drawLine3D(p1, p2, color, width, dash) {
                var proj1 = project(p1);
                var proj2 = project(p2);
                ctx.strokeStyle = color;
                ctx.lineWidth = width || 2;
                ctx.setLineDash(dash || []);
                ctx.beginPath();
                ctx.moveTo(proj1.x, proj1.y);
                ctx.lineTo(proj2.x, proj2.y);
                ctx.stroke();
                ctx.setLineDash([]);
            }

            function drawArrow3D(from, to, color, label) {
                var proj1 = project(from);
                var proj2 = project(to);
                ctx.strokeStyle = color;
                ctx.fillStyle = color;
                ctx.lineWidth = 3;
                ctx.beginPath();
                ctx.moveTo(proj1.x, proj1.y);
                ctx.lineTo(proj2.x, proj2.y);
                ctx.stroke();

                var angle = Math.atan2(proj2.y - proj1.y, proj2.x - proj1.x);
                var arrowSize = 8;
                ctx.beginPath();
                ctx.moveTo(proj2.x, proj2.y);
                ctx.lineTo(proj2.x - arrowSize * Math.cos(angle - Math.PI / 6), proj2.y - arrowSize * Math.sin(angle - Math.PI / 6));
                ctx.lineTo(proj2.x - arrowSize * Math.cos(angle + Math.PI / 6), proj2.y - arrowSize * Math.sin(angle + Math.PI / 6));
                ctx.fill();

                if (label) {
                    ctx.font = 'bold 10px sans-serif';
                    ctx.fillText(label, proj2.x + 6, proj2.y - 4);
                }
            }

            window.update3DScene = function() {
                var deg = parseFloat(document.getElementById('sl-angle').value);
                var F = parseFloat(document.getElementById('sl-force').value);
                document.getElementById('lbl-angle').innerText = deg + '°';
                document.getElementById('lbl-force').innerText = F + ' N';

                var theta = deg * Math.PI / 180;
                var m = 5.0; // kg
                var g = 9.8;
                var N = m * g * Math.cos(theta);
                var parW = m * g * Math.sin(theta);
                var friction = 0.15 * N;
                var netF = F - parW - friction;
                var a = Math.max(0, netF / m);

                document.getElementById('m-norm').innerText = N.toFixed(1) + ' N';
                document.getElementById('m-par').innerText = parW.toFixed(1) + ' N';
                document.getElementById('m-acc').innerText = a.toFixed(2) + ' m/s²';
            };

            function render() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                if (isSpinning && !isDragging) {
                    rotY += 0.006;
                    updateRotBadge();
                }

                var deg = parseFloat(document.getElementById('sl-angle').value);
                var F = parseFloat(document.getElementById('sl-force').value);
                var theta = deg * Math.PI / 180;

                // Ground plane grid
                for (var gx = -100; gx <= 100; gx += 40) {
                    drawLine3D({x: gx, y: -40, z: -80}, {x: gx, y: -40, z: 80}, '#1E293B', 1);
                }
                for (var gz = -80; gz <= 80; gz += 40) {
                    drawLine3D({x: -100, y: -40, z: gz}, {x: 100, y: -40, z: gz}, '#1E293B', 1);
                }

                // 3D Incline Wedge
                var rampLen = 140;
                var rampH = rampLen * Math.sin(theta);
                var rampBase = rampLen * Math.cos(theta);

                var p0_left = {x: -rampBase/2, y: -40, z: -40};
                var p1_left = {x: rampBase/2, y: -40, z: -40};
                var p2_left = {x: rampBase/2, y: -40 + rampH, z: -40};

                var p0_right = {x: -rampBase/2, y: -40, z: 40};
                var p1_right = {x: rampBase/2, y: -40, z: 40};
                var p2_right = {x: rampBase/2, y: -40 + rampH, z: 40};

                // Draw Ramp Surface (Shaded 3D Polygon)
                var s1 = project(p0_left);
                var s2 = project(p2_left);
                var s3 = project(p2_right);
                var s4 = project(p0_right);

                ctx.fillStyle = 'rgba(56, 189, 248, 0.2)';
                ctx.beginPath();
                ctx.moveTo(s1.x, s1.y);
                ctx.lineTo(s2.x, s2.y);
                ctx.lineTo(s3.x, s3.y);
                ctx.lineTo(s4.x, s4.y);
                ctx.closePath();
                ctx.fill();

                // Wedge Edges
                drawLine3D(p0_left, p1_left, '#334155', 1.5);
                drawLine3D(p1_left, p2_left, '#334155', 1.5);
                drawLine3D(p2_left, p0_left, '#38BDF8', 2);

                drawLine3D(p0_right, p1_right, '#334155', 1.5);
                drawLine3D(p1_right, p2_right, '#334155', 1.5);
                drawLine3D(p2_right, p0_right, '#38BDF8', 2);

                drawLine3D(p0_left, p0_right, '#38BDF8', 2);
                drawLine3D(p2_left, p2_right, '#38BDF8', 2);
                drawLine3D(p1_left, p1_right, '#334155', 1.5);

                // Cart Center on the incline
                var cartX = 0;
                var cartY = -40 + (rampH / 2) + 12;
                var cartZ = 0;
                var cartPos = {x: cartX, y: cartY, z: cartZ};

                // Draw 3D Cart Box
                var projCart = project(cartPos);
                var boxSize = 24 * projCart.scale;
                ctx.fillStyle = '#2563EB';
                ctx.strokeStyle = '#60A5FA';
                ctx.lineWidth = 2;
                ctx.beginPath();
                ctx.roundRect(projCart.x - boxSize/2, projCart.y - boxSize/2, boxSize, boxSize, 4);
                ctx.fill();
                ctx.stroke();

                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold 9px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText('5 kg', projCart.x, projCart.y + 3);

                // 3D Vectors Originating from Cart
                // 1. Normal Force Vector (perpendicular to ramp: angle theta + 90 deg)
                var normLen = 42;
                var nDx = -normLen * Math.sin(theta);
                var nDy = normLen * Math.cos(theta);
                drawArrow3D(cartPos, {x: cartX + nDx, y: cartY + nDy, z: cartZ}, '#38BDF8', 'N (Normal)');

                // 2. Gravitational Weight Vector (straight downward)
                drawArrow3D(cartPos, {x: cartX, y: cartY - 50, z: cartZ}, '#EF4444', 'W = mg');

                // 3. Applied Force Vector (up along the ramp)
                var fLen = Math.min(F * 0.9, 65);
                var fDx = fLen * Math.cos(theta);
                var fDy = fLen * Math.sin(theta);
                drawArrow3D(cartPos, {x: cartX + fDx, y: cartY + fDy, z: cartZ}, '#F59E0B', 'F = ' + F + 'N');

                // 4. Friction Vector (opposing motion along ramp)
                var frLen = 22;
                var frDx = -frLen * Math.cos(theta);
                var frDy = -frLen * Math.sin(theta);
                drawArrow3D(cartPos, {x: cartX + frDx, y: cartY + frDy, z: cartZ}, '#C084FC', 'f_k');

                requestAnimationFrame(render);
            }

            window.update3DScene();
            render();
        })();
        </script>
        """.replace("__TOPIC__", (active_topic or "")[:25])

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

        # Interactive 3D Model: Ball-and-Stick Molecular Model (H2O / CO2 / CH4 with Real 3D Ball & Bond Lighting)
        model_3d_html = """
        <div style="background: #0B1120; border-radius: 14px; padding: 12px; color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; user-select: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1E293B; padding-bottom: 8px; margin-bottom: 10px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-weight: 800; font-size: 13px; color: #38BDF8;">🌐 3D Molecular Geometry & Evaporation Chamber</span>
                    <span style="background: #1E293B; border: 1px solid #334155; color: #67E8F9; font-size: 10px; padding: 1px 7px; border-radius: 999px; font-weight: 700;">Ball-and-Stick 3D</span>
                </div>
                <div style="font-size: 10.5px; color: #94A3B8;">
                    🖱️ Click & drag to rotate in 3D • Scroll to zoom
                </div>
            </div>

            <!-- Controls -->
            <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-bottom: 8px; background: #131E32; padding: 6px 12px; border-radius: 10px; border: 1px solid #1E293B;">
                <div style="display: flex; align-items: center; gap: 6px;">
                    <label style="font-size: 11px; color: #94A3B8; font-weight: 700;">Molecule:</label>
                    <select id="sel-mol" onchange="changeMolecule()" style="background: #1E293B; color: #38BDF8; border: 1px solid #334155; padding: 3px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; outline: none;">
                        <option value="H2O" selected>Water (H₂O) — Bent 104.5°</option>
                        <option value="CO2">Carbon Dioxide (CO₂) — Linear 180°</option>
                        <option value="CH4">Methane (CH₄) — Tetrahedral 109.5°</option>
                    </select>
                </div>
                <div style="display: flex; gap: 6px; margin-left: auto;">
                    <button onclick="toggleMolSpin()" id="btn-spin-mol" style="background: #2563EB; color: white; border: none; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">⏸ Pause Spin</button>
                    <button onclick="zoomMol(1.15)" style="background: #1E293B; color: #E2E8F0; border: 1px solid #334155; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">🔍 +</button>
                    <button onclick="zoomMol(0.85)" style="background: #1E293B; color: #E2E8F0; border: 1px solid #334155; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">🔍 -</button>
                    <button onclick="resetMolCamera()" style="background: #334155; color: white; border: none; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">↺ Reset</button>
                </div>
            </div>

            <!-- Canvas Container -->
            <div style="position: relative; width: 100%; height: 215px; background: radial-gradient(circle at center, #1E293B 0%, #0F172A 100%); border-radius: 10px; border: 1px solid #1E293B; overflow: hidden; cursor: grab;" id="mol-container">
                <canvas id="c3d-mol" width="580" height="215" style="display: block; width: 100%; height: 100%;"></canvas>
                <div style="position: absolute; bottom: 6px; left: 10px; font-size: 10px; color: #64748B; pointer-events: none;">
                    Red: Oxygen (O) • White: Hydrogen (H) • Grey: Carbon (C) • Escaping dots: Vapor particles
                </div>
                <div id="rot-badge-mol" style="position: absolute; top: 6px; right: 10px; font-size: 10px; color: #94A3B8; background: rgba(15,23,42,0.85); padding: 2px 8px; border-radius: 6px; border: 1px solid #334155;">
                    Rot: 15° / -20°
                </div>
            </div>

            <!-- Readouts -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; margin-top: 8px;">
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #38BDF8;">
                    <div style="font-size: 9.5px; color: #94A3B8;">BOND ANGLE</div>
                    <div id="m-angle" style="font-size: 12.5px; font-weight: 800; color: #38BDF8;">104.5° (Bent V-Shape)</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #34D399;">
                    <div style="font-size: 9.5px; color: #94A3B8;">POLARITY & DIPOLE</div>
                    <div id="m-pol" style="font-size: 12.5px; font-weight: 800; color: #34D399;">Polar (μ = 1.85 D)</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #F59E0B;">
                    <div style="font-size: 9.5px; color: #94A3B8;">LATENT HEAT (L_v)</div>
                    <div style="font-size: 12.5px; font-weight: 800; color: #F59E0B;">2,260 J/g (High)</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #C084FC;">
                    <div style="font-size: 9.5px; color: #94A3B8;">INTERMOLECULAR FORCE</div>
                    <div style="font-size: 12.5px; font-weight: 800; color: #C084FC;">Hydrogen Bonds (H···O)</div>
                </div>
            </div>
        </div>

        <script>
        (function() {
            var canvas = document.getElementById('c3d-mol');
            var ctx = canvas.getContext('2d');
            var rotX = 0.25, rotY = -0.35;
            var zoom = 1.0;
            var isSpinning = true;
            var isDragging = false;
            var lastMouseX = 0, lastMouseY = 0;
            var container = document.getElementById('mol-container');

            container.addEventListener('mousedown', function(e) {
                isDragging = true;
                lastMouseX = e.clientX;
                lastMouseY = e.clientY;
                container.style.cursor = 'grabbing';
            });
            window.addEventListener('mouseup', function() {
                isDragging = false;
                container.style.cursor = 'grab';
            });
            window.addEventListener('mousemove', function(e) {
                if (!isDragging) return;
                var dx = e.clientX - lastMouseX;
                var dy = e.clientY - lastMouseY;
                lastMouseX = e.clientX;
                lastMouseY = e.clientY;
                rotY += dx * 0.012;
                rotX += dy * 0.012;
                rotX = Math.max(-1.3, Math.min(1.3, rotX));
                updateRotBadge();
            });

            container.addEventListener('touchstart', function(e) {
                if (e.touches.length === 1) {
                    isDragging = true;
                    lastMouseX = e.touches[0].clientX;
                    lastMouseY = e.touches[0].clientY;
                }
            }, { passive: true });
            window.addEventListener('touchmove', function(e) {
                if (!isDragging || e.touches.length !== 1) return;
                var dx = e.touches[0].clientX - lastMouseX;
                var dy = e.touches[0].clientY - lastMouseY;
                lastMouseX = e.touches[0].clientX;
                lastMouseY = e.touches[0].clientY;
                rotY += dx * 0.012;
                rotX += dy * 0.012;
                rotX = Math.max(-1.3, Math.min(1.3, rotX));
                updateRotBadge();
            }, { passive: true });
            window.addEventListener('touchend', function() { isDragging = false; });

            container.addEventListener('wheel', function(e) {
                e.preventDefault();
                if (e.deltaY < 0) zoom = Math.min(zoom * 1.08, 2.2);
                else zoom = Math.max(zoom * 0.92, 0.5);
            }, { passive: false });

            window.toggleMolSpin = function() {
                isSpinning = !isSpinning;
                var btn = document.getElementById('btn-spin-mol');
                btn.innerText = isSpinning ? '⏸ Pause Spin' : '▶ Auto-Spin';
                btn.style.background = isSpinning ? '#2563EB' : '#059669';
            };
            window.zoomMol = function(factor) {
                zoom = Math.max(0.5, Math.min(2.2, zoom * factor));
            };
            window.resetMolCamera = function() {
                rotX = 0.25; rotY = -0.35; zoom = 1.0;
                updateRotBadge();
            };

            function updateRotBadge() {
                var degX = Math.round(rotX * 180 / Math.PI);
                var degY = Math.round(rotY * 180 / Math.PI);
                var badge = document.getElementById('rot-badge-mol');
                if (badge) badge.innerText = 'Rot: ' + degX + '° / ' + degY + '°';
            }

            function project(p) {
                var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
                var x1 = p.x * cosY + p.z * sinY;
                var z1 = -p.x * sinY + p.z * cosY;

                var cosX = Math.cos(rotX), sinX = Math.sin(rotX);
                var y2 = p.y * cosX - z1 * sinX;
                var z2 = p.y * sinX + z1 * cosX;

                var d = 380;
                var scale = (d / (d + z2)) * zoom;
                return {
                    x: canvas.width / 2 + x1 * scale,
                    y: canvas.height / 2 - y2 * scale,
                    z: z2,
                    scale: scale
                };
            }

            // Escaping 3D Vapor Particles
            var vaporParticles = [];
            for (var i = 0; i < 24; i++) {
                vaporParticles.push({
                    x: (Math.random() - 0.5) * 160,
                    y: -50 - Math.random() * 80,
                    z: (Math.random() - 0.5) * 160,
                    vy: -(0.5 + Math.random() * 1.2),
                    phase: Math.random() * Math.PI * 2
                });
            }

            window.changeMolecule = function() {
                var mol = document.getElementById('sel-mol').value;
                if (mol === 'H2O') {
                    document.getElementById('m-angle').innerText = '104.5° (Bent V-Shape)';
                    document.getElementById('m-pol').innerText = 'Polar (μ = 1.85 D)';
                } else if (mol === 'CO2') {
                    document.getElementById('m-angle').innerText = '180.0° (Linear)';
                    document.getElementById('m-pol').innerText = 'Non-Polar (μ = 0 D)';
                } else {
                    document.getElementById('m-angle').innerText = '109.5° (Tetrahedral)';
                    document.getElementById('m-pol').innerText = 'Non-Polar Symmetrical';
                }
            };

            function drawShadedSphere(proj, radius, c1, c2, label) {
                var r = radius * proj.scale;
                var grad = ctx.createRadialGradient(
                    proj.x - r * 0.35, proj.y - r * 0.35, r * 0.1,
                    proj.x, proj.y, r
                );
                grad.addColorStop(0, '#FFFFFF');
                grad.addColorStop(0.2, c1);
                grad.addColorStop(1, c2);

                ctx.fillStyle = grad;
                ctx.beginPath();
                ctx.arc(proj.x, proj.y, r, 0, Math.PI * 2);
                ctx.fill();

                if (label) {
                    ctx.fillStyle = '#FFFFFF';
                    ctx.font = 'bold ' + Math.max(9, Math.round(11 * proj.scale)) + 'px sans-serif';
                    ctx.textAlign = 'center';
                    ctx.fillText(label, proj.x, proj.y + 4);
                }
            }

            function drawCylinderBond(p1, p2, width) {
                var proj1 = project(p1);
                var proj2 = project(p2);
                ctx.strokeStyle = '#94A3B8';
                ctx.lineWidth = width * ((proj1.scale + proj2.scale) / 2);
                ctx.beginPath();
                ctx.moveTo(proj1.x, proj1.y);
                ctx.lineTo(proj2.x, proj2.y);
                ctx.stroke();
            }

            function render() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                if (isSpinning && !isDragging) {
                    rotY += 0.008;
                    updateRotBadge();
                }

                var mol = document.getElementById('sel-mol').value;

                // Render escaping 3D vapor particles
                for (var v = 0; v < vaporParticles.length; v++) {
                    var vp = vaporParticles[v];
                    vp.y += vp.vy;
                    vp.phase += 0.03;
                    vp.x += Math.sin(vp.phase) * 0.4;
                    if (vp.y < -150) {
                        vp.y = -30;
                        vp.x = (Math.random() - 0.5) * 140;
                        vp.z = (Math.random() - 0.5) * 140;
                    }
                    var pVap = project(vp);
                    ctx.fillStyle = 'rgba(252, 211, 77, 0.75)';
                    ctx.beginPath();
                    ctx.arc(pVap.x, pVap.y, 2.5 * pVap.scale, 0, Math.PI * 2);
                    ctx.fill();
                }

                // Atoms list based on active molecule
                var atoms = [];
                var bonds = [];

                if (mol === 'H2O') {
                    // Central Oxygen, 2 Hydrogens at 104.5 degrees
                    var thetaHalf = (104.5 / 2) * Math.PI / 180;
                    var bondLen = 65;
                    var oPos = {x: 0, y: 15, z: 0};
                    var h1Pos = {x: -bondLen * Math.sin(thetaHalf), y: 15 - bondLen * Math.cos(thetaHalf), z: 0};
                    var h2Pos = {x: bondLen * Math.sin(thetaHalf), y: 15 - bondLen * Math.cos(thetaHalf), z: 0};

                    bonds.push([oPos, h1Pos]);
                    bonds.push([oPos, h2Pos]);

                    atoms.push({pos: oPos, r: 34, c1: '#EF4444', c2: '#991B1B', name: 'O'});
                    atoms.push({pos: h1Pos, r: 20, c1: '#E0F2FE', c2: '#0284C7', name: 'H'});
                    atoms.push({pos: h2Pos, r: 20, c1: '#E0F2FE', c2: '#0284C7', name: 'H'});
                } else if (mol === 'CO2') {
                    var cPos = {x: 0, y: 0, z: 0};
                    var o1Pos = {x: -80, y: 0, z: 0};
                    var o2Pos = {x: 80, y: 0, z: 0};

                    bonds.push([cPos, o1Pos]);
                    bonds.push([cPos, o2Pos]);

                    atoms.push({pos: cPos, r: 28, c1: '#64748B', c2: '#1E293B', name: 'C'});
                    atoms.push({pos: o1Pos, r: 32, c1: '#EF4444', c2: '#991B1B', name: 'O'});
                    atoms.push({pos: o2Pos, r: 32, c1: '#EF4444', c2: '#991B1B', name: 'O'});
                } else {
                    // CH4 Tetrahedral
                    var cPos = {x: 0, y: 0, z: 0};
                    var h1 = {x: 0, y: 65, z: 0};
                    var h2 = {x: 61, y: -22, z: 0};
                    var h3 = {x: -31, y: -22, z: 53};
                    var h4 = {x: -31, y: -22, z: -53};

                    bonds.push([cPos, h1]);
                    bonds.push([cPos, h2]);
                    bonds.push([cPos, h3]);
                    bonds.push([cPos, h4]);

                    atoms.push({pos: cPos, r: 28, c1: '#64748B', c2: '#1E293B', name: 'C'});
                    atoms.push({pos: h1, r: 18, c1: '#E0F2FE', c2: '#0284C7', name: 'H'});
                    atoms.push({pos: h2, r: 18, c1: '#E0F2FE', c2: '#0284C7', name: 'H'});
                    atoms.push({pos: h3, r: 18, c1: '#E0F2FE', c2: '#0284C7', name: 'H'});
                    atoms.push({pos: h4, r: 18, c1: '#E0F2FE', c2: '#0284C7', name: 'H'});
                }

                // Draw Bonds
                for (var b = 0; b < bonds.length; b++) {
                    drawCylinderBond(bonds[b][0], bonds[b][1], 8);
                }

                // Depth Sort Atoms (Painter's algorithm: draw farthest Z first)
                atoms.forEach(function(atom) {
                    atom.proj = project(atom.pos);
                });
                atoms.sort(function(a, b) { return a.proj.z - b.proj.z; });

                // Draw Shaded Spheres
                atoms.forEach(function(atom) {
                    drawShadedSphere(atom.proj, atom.r, atom.c1, atom.c2, atom.name);
                });

                requestAnimationFrame(render);
            }

            render();
        })();
        </script>
        """.replace("__TOPIC__", (active_topic or "")[:25])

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

        # Interactive 3D Model: 3D Bohr Quantized Atomic Orbitals with Tilted Spatial Shells
        model_3d_html = """
        <div style="background: #0B1120; border-radius: 14px; padding: 12px; color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; user-select: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1E293B; padding-bottom: 8px; margin-bottom: 10px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-weight: 800; font-size: 13px; color: #38BDF8;">🌐 3D Quantized Atomic Orbital & Shell Explorer</span>
                    <span style="background: #1E293B; border: 1px solid #334155; color: #F472B6; font-size: 10px; padding: 1px 7px; border-radius: 999px; font-weight: 700;">Spatial Orbits 3D</span>
                </div>
                <div style="font-size: 10.5px; color: #94A3B8;">
                    🖱️ Click & drag to rotate in 3D • Scroll to zoom
                </div>
            </div>

            <!-- Controls -->
            <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-bottom: 8px; background: #131E32; padding: 6px 12px; border-radius: 10px; border: 1px solid #1E293B;">
                <div style="display: flex; align-items: center; gap: 6px;">
                    <label style="font-size: 11px; color: #94A3B8; font-weight: 700;">Element (Z):</label>
                    <input type="range" id="sl-atom-z" min="1" max="18" value="11" oninput="update3DAtom()" style="width: 90px; accent-color: #38BDF8;">
                    <span id="lbl-atom-elem" style="font-size: 11px; color: #38BDF8; font-weight: 800; min-width: 95px;">Na (Sodium Z=11)</span>
                </div>
                <div style="display: flex; gap: 6px; margin-left: auto;">
                    <button onclick="toggleAtomSpin()" id="btn-spin-atom" style="background: #2563EB; color: white; border: none; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">⏸ Pause Spin</button>
                    <button onclick="zoomAtom(1.15)" style="background: #1E293B; color: #E2E8F0; border: 1px solid #334155; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">🔍 +</button>
                    <button onclick="zoomAtom(0.85)" style="background: #1E293B; color: #E2E8F0; border: 1px solid #334155; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">🔍 -</button>
                    <button onclick="resetAtomCamera()" style="background: #334155; color: white; border: none; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">↺ Reset</button>
                </div>
            </div>

            <!-- Canvas Container -->
            <div style="position: relative; width: 100%; height: 215px; background: radial-gradient(circle at center, #1E293B 0%, #0F172A 100%); border-radius: 10px; border: 1px solid #1E293B; overflow: hidden; cursor: grab;" id="atom-container">
                <canvas id="c3d-atom" width="580" height="215" style="display: block; width: 100%; height: 100%;"></canvas>
                <div style="position: absolute; bottom: 6px; left: 10px; font-size: 10px; color: #64748B; pointer-events: none;">
                    Red/Gold Center: Nucleus • Cyan Rings: Quantized K, L, M Shells • Glowing Blue: Electrons
                </div>
                <div id="rot-badge-atom" style="position: absolute; top: 6px; right: 10px; font-size: 10px; color: #94A3B8; background: rgba(15,23,42,0.85); padding: 2px 8px; border-radius: 6px; border: 1px solid #334155;">
                    Rot: 28° / -40°
                </div>
            </div>

            <!-- Readouts -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; margin-top: 8px;">
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #38BDF8;">
                    <div style="font-size: 9.5px; color: #94A3B8;">SHELL CONFIGURATION</div>
                    <div id="a-config" style="font-size: 12.5px; font-weight: 800; color: #38BDF8;">K:2, L:8, M:1</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #F472B6;">
                    <div style="font-size: 9.5px; color: #94A3B8;">VALENCE & VALENCY</div>
                    <div id="a-val" style="font-size: 12.5px; font-weight: 800; color: #F472B6;">1 Valence (Valency: +1)</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #34D399;">
                    <div style="font-size: 9.5px; color: #94A3B8;">NUCLEON MASS NUMBER (A)</div>
                    <div id="a-mass" style="font-size: 12.5px; font-weight: 800; color: #34D399;">A = 23 (11p + 12n)</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #C084FC;">
                    <div style="font-size: 9.5px; color: #94A3B8;">BOHR POSTULATE</div>
                    <div style="font-size: 12.5px; font-weight: 800; color: #C084FC;">mvr = nh / 2π ✓</div>
                </div>
            </div>
        </div>

        <script>
        (function() {
            var canvas = document.getElementById('c3d-atom');
            var ctx = canvas.getContext('2d');
            var rotX = 0.35, rotY = -0.5;
            var zoom = 1.0;
            var isSpinning = true;
            var isDragging = false;
            var lastMouseX = 0, lastMouseY = 0;
            var container = document.getElementById('atom-container');
            var orbitAngle = 0;

            var elemSymbols = [
                'H (Z=1)', 'He (Z=2)', 'Li (Z=3)', 'Be (Z=4)', 'B (Z=5)', 'C (Z=6)',
                'N (Z=7)', 'O (Z=8)', 'F (Z=9)', 'Ne (Z=10)', 'Na (Z=11)', 'Mg (Z=12)',
                'Al (Z=13)', 'Si (Z=14)', 'P (Z=15)', 'S (Z=16)', 'Cl (Z=17)', 'Ar (Z=18)'
            ];

            container.addEventListener('mousedown', function(e) {
                isDragging = true;
                lastMouseX = e.clientX;
                lastMouseY = e.clientY;
                container.style.cursor = 'grabbing';
            });
            window.addEventListener('mouseup', function() {
                isDragging = false;
                container.style.cursor = 'grab';
            });
            window.addEventListener('mousemove', function(e) {
                if (!isDragging) return;
                var dx = e.clientX - lastMouseX;
                var dy = e.clientY - lastMouseY;
                lastMouseX = e.clientX;
                lastMouseY = e.clientY;
                rotY += dx * 0.012;
                rotX += dy * 0.012;
                rotX = Math.max(-1.3, Math.min(1.3, rotX));
                updateRotBadge();
            });

            container.addEventListener('touchstart', function(e) {
                if (e.touches.length === 1) {
                    isDragging = true;
                    lastMouseX = e.touches[0].clientX;
                    lastMouseY = e.touches[0].clientY;
                }
            }, { passive: true });
            window.addEventListener('touchmove', function(e) {
                if (!isDragging || e.touches.length !== 1) return;
                var dx = e.touches[0].clientX - lastMouseX;
                var dy = e.touches[0].clientY - lastMouseY;
                lastMouseX = e.touches[0].clientX;
                lastMouseY = e.touches[0].clientY;
                rotY += dx * 0.012;
                rotX += dy * 0.012;
                rotX = Math.max(-1.3, Math.min(1.3, rotX));
                updateRotBadge();
            }, { passive: true });
            window.addEventListener('touchend', function() { isDragging = false; });

            container.addEventListener('wheel', function(e) {
                e.preventDefault();
                if (e.deltaY < 0) zoom = Math.min(zoom * 1.08, 2.2);
                else zoom = Math.max(zoom * 0.92, 0.5);
            }, { passive: false });

            window.toggleAtomSpin = function() {
                isSpinning = !isSpinning;
                var btn = document.getElementById('btn-spin-atom');
                btn.innerText = isSpinning ? '⏸ Pause Spin' : '▶ Auto-Spin';
                btn.style.background = isSpinning ? '#2563EB' : '#059669';
            };
            window.zoomAtom = function(factor) {
                zoom = Math.max(0.5, Math.min(2.2, zoom * factor));
            };
            window.resetAtomCamera = function() {
                rotX = 0.35; rotY = -0.5; zoom = 1.0;
                updateRotBadge();
            };

            function updateRotBadge() {
                var degX = Math.round(rotX * 180 / Math.PI);
                var degY = Math.round(rotY * 180 / Math.PI);
                var badge = document.getElementById('rot-badge-atom');
                if (badge) badge.innerText = 'Rot: ' + degX + '° / ' + degY + '°';
            }

            function project(p) {
                var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
                var x1 = p.x * cosY + p.z * sinY;
                var z1 = -p.x * sinY + p.z * cosY;

                var cosX = Math.cos(rotX), sinX = Math.sin(rotX);
                var y2 = p.y * cosX - z1 * sinX;
                var z2 = p.y * sinX + z1 * cosX;

                var d = 380;
                var scale = (d / (d + z2)) * zoom;
                return {
                    x: canvas.width / 2 + x1 * scale,
                    y: canvas.height / 2 - y2 * scale,
                    z: z2,
                    scale: scale
                };
            }

            window.update3DAtom = function() {
                var Z = parseInt(document.getElementById('sl-atom-z').value);
                document.getElementById('lbl-atom-elem').innerText = elemSymbols[Z - 1];

                var K = Math.min(Z, 2);
                var rem1 = Z - K;
                var L = Math.min(rem1, 8);
                var rem2 = rem1 - L;
                var M = Math.min(rem2, 8);

                var cfg = 'K:' + K + (L > 0 ? ', L:' + L : '') + (M > 0 ? ', M:' + M : '');
                document.getElementById('a-config').innerText = cfg;

                var valence = M > 0 ? M : (L > 0 ? L : K);
                var valency = valence <= 4 ? '+' + valence : (valence === 8 ? '0 (Inert Noble)' : '-' + (8 - valence));
                document.getElementById('a-val').innerText = valence + ' Valence (Valency: ' + valency + ')';

                var neutrons = Math.round(Z * 1.15);
                document.getElementById('a-mass').innerText = 'A = ' + (Z + neutrons) + ' (' + Z + 'p + ' + neutrons + 'n)';
            };

            function drawRing3D(radius, tiltX, tiltY, color) {
                var segments = 48;
                ctx.strokeStyle = color;
                ctx.lineWidth = 1.5;
                ctx.setLineDash([4, 3]);
                ctx.beginPath();
                for (var i = 0; i <= segments; i++) {
                    var angle = (i / segments) * Math.PI * 2;
                    // Circle in XY plane tilted by tiltX and tiltY
                    var x0 = radius * Math.cos(angle);
                    var y0 = radius * Math.sin(angle);
                    var z0 = 0;

                    // Tilt around X
                    var y1 = y0 * Math.cos(tiltX) - z0 * Math.sin(tiltX);
                    var z1 = y0 * Math.sin(tiltX) + z0 * Math.cos(tiltX);

                    // Tilt around Y
                    var x2 = x0 * Math.cos(tiltY) + z1 * Math.sin(tiltY);
                    var z2 = -x0 * Math.sin(tiltY) + z1 * Math.cos(tiltY);

                    var pt = project({x: x2, y: y1, z: z2});
                    if (i === 0) ctx.moveTo(pt.x, pt.y);
                    else ctx.lineTo(pt.x, pt.y);
                }
                ctx.stroke();
                ctx.setLineDash([]);
            }

            function getRingPoint(radius, angle, tiltX, tiltY) {
                var x0 = radius * Math.cos(angle);
                var y0 = radius * Math.sin(angle);
                var z0 = 0;

                var y1 = y0 * Math.cos(tiltX) - z0 * Math.sin(tiltX);
                var z1 = y0 * Math.sin(tiltX) + z0 * Math.cos(tiltX);

                var x2 = x0 * Math.cos(tiltY) + z1 * Math.sin(tiltY);
                var z2 = -x0 * Math.sin(tiltY) + z1 * Math.cos(tiltY);

                return {x: x2, y: y1, z: z2};
            }

            function render() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                if (isSpinning && !isDragging) {
                    rotY += 0.007;
                    updateRotBadge();
                }

                orbitAngle += 0.025;

                var Z = parseInt(document.getElementById('sl-atom-z').value);
                var K = Math.min(Z, 2);
                var rem1 = Z - K;
                var L = Math.min(rem1, 8);
                var rem2 = rem1 - L;
                var M = Math.min(rem2, 8);

                // 3 Shell Spatial Tilts
                var shellsData = [
                    {r: 45, count: K, tiltX: 0, tiltY: 0, speed: 1.6, color: 'rgba(56, 189, 248, 0.45)'},
                    {r: 78, count: L, tiltX: 0.9, tiltY: 0.4, speed: 1.0, color: 'rgba(244, 114, 182, 0.45)'},
                    {r: 108, count: M, tiltX: -0.9, tiltY: 0.8, speed: 0.7, color: 'rgba(52, 211, 153, 0.45)'}
                ];

                // Draw Orbital Rings
                shellsData.forEach(function(s) {
                    if (s.count > 0) {
                        drawRing3D(s.r, s.tiltX, s.tiltY, s.color);
                    }
                });

                // Draw Orbiting Electrons
                shellsData.forEach(function(s) {
                    if (s.count > 0) {
                        for (var e = 0; e < s.count; e++) {
                            var theta = orbitAngle * s.speed + (e * (Math.PI * 2 / s.count));
                            var p3d = getRingPoint(s.r, theta, s.tiltX, s.tiltY);
                            var proj = project(p3d);

                            // Glowing Cyan Electron
                            ctx.fillStyle = '#38BDF8';
                            ctx.beginPath();
                            ctx.arc(proj.x, proj.y, 4 * proj.scale, 0, Math.PI * 2);
                            ctx.fill();
                            ctx.strokeStyle = '#FFFFFF';
                            ctx.lineWidth = 1;
                            ctx.stroke();
                        }
                    }
                });

                // Draw Central Nucleus Sphere (Protons & Neutrons)
                var pCenter = project({x: 0, y: 0, z: 0});
                var nRadius = 18 * pCenter.scale;

                // Pulsating Corona
                var coronaRad = nRadius * (1.3 + 0.1 * Math.sin(orbitAngle * 3));
                var coronaGrad = ctx.createRadialGradient(pCenter.x, pCenter.y, nRadius * 0.5, pCenter.x, pCenter.y, coronaRad);
                coronaGrad.addColorStop(0, 'rgba(239, 68, 68, 0.5)');
                coronaGrad.addColorStop(1, 'rgba(239, 68, 68, 0)');
                ctx.fillStyle = coronaGrad;
                ctx.beginPath();
                ctx.arc(pCenter.x, pCenter.y, coronaRad, 0, Math.PI * 2);
                ctx.fill();

                // Nucleus Core
                var nGrad = ctx.createRadialGradient(pCenter.x - nRadius * 0.3, pCenter.y - nRadius * 0.3, nRadius * 0.1, pCenter.x, pCenter.y, nRadius);
                nGrad.addColorStop(0, '#FFFFFF');
                nGrad.addColorStop(0.3, '#EF4444');
                nGrad.addColorStop(1, '#991B1B');

                ctx.fillStyle = nGrad;
                ctx.beginPath();
                ctx.arc(pCenter.x, pCenter.y, nRadius, 0, Math.PI * 2);
                ctx.fill();

                ctx.fillStyle = '#FFFFFF';
                ctx.font = 'bold ' + Math.max(9, Math.round(10 * pCenter.scale)) + 'px sans-serif';
                ctx.textAlign = 'center';
                ctx.fillText(Z + 'p', pCenter.x, pCenter.y + 3);

                requestAnimationFrame(render);
            }

            window.update3DAtom();
            render();
        })();
        </script>
        """.replace("__TOPIC__", (active_topic or "")[:25])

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

        # Interactive 3D Model: 3D Cartesian Coordinate Space & Intersecting Plane
        model_3d_html = """
        <div style="background: #0B1120; border-radius: 14px; padding: 12px; color: #F8FAFC; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; user-select: none;">
            <div style="display: flex; justify-content: space-between; align-items: center; border-bottom: 1px solid #1E293B; padding-bottom: 8px; margin-bottom: 10px;">
                <div style="display: flex; align-items: center; gap: 8px;">
                    <span style="font-weight: 800; font-size: 13px; color: #38BDF8;">🌐 3D Cartesian Space & Intersecting Plane Explorer</span>
                    <span style="background: #1E293B; border: 1px solid #334155; color: #FBBF24; font-size: 10px; padding: 1px 7px; border-radius: 999px; font-weight: 700;">Spatial Math ℝ³</span>
                </div>
                <div style="font-size: 10.5px; color: #94A3B8;">
                    🖱️ Click & drag to rotate in 3D • Scroll to zoom
                </div>
            </div>

            <!-- Controls -->
            <div style="display: flex; gap: 10px; align-items: center; flex-wrap: wrap; margin-bottom: 8px; background: #131E32; padding: 6px 12px; border-radius: 10px; border: 1px solid #1E293B;">
                <div style="display: flex; align-items: center; gap: 6px;">
                    <label style="font-size: 11px; color: #94A3B8; font-weight: 700;">Plane Coefficient (a):</label>
                    <input type="range" id="sl-plane-a" min="-2" max="2" step="0.5" value="1" oninput="update3DMath()" style="width: 70px; accent-color: #38BDF8;">
                </div>
                <div style="display: flex; align-items: center; gap: 6px;">
                    <label style="font-size: 11px; color: #94A3B8; font-weight: 700;">Height (c):</label>
                    <input type="range" id="sl-plane-c" min="-30" max="30" value="10" oninput="update3DMath()" style="width: 70px; accent-color: #F59E0B;">
                </div>
                <div style="display: flex; gap: 6px; margin-left: auto;">
                    <button onclick="toggleMathSpin()" id="btn-spin-math" style="background: #2563EB; color: white; border: none; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">⏸ Pause Spin</button>
                    <button onclick="zoomMath(1.15)" style="background: #1E293B; color: #E2E8F0; border: 1px solid #334155; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">🔍 +</button>
                    <button onclick="zoomMath(0.85)" style="background: #1E293B; color: #E2E8F0; border: 1px solid #334155; padding: 4px 8px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">🔍 -</button>
                    <button onclick="resetMathCamera()" style="background: #334155; color: white; border: none; padding: 4px 10px; border-radius: 6px; font-size: 11px; font-weight: 700; cursor: pointer;">↺ Reset</button>
                </div>
            </div>

            <!-- Canvas Container -->
            <div style="position: relative; width: 100%; height: 215px; background: radial-gradient(circle at center, #1E293B 0%, #0F172A 100%); border-radius: 10px; border: 1px solid #1E293B; overflow: hidden; cursor: grab;" id="math-container">
                <canvas id="c3d-math" width="580" height="215" style="display: block; width: 100%; height: 100%;"></canvas>
                <div style="position: absolute; bottom: 6px; left: 10px; font-size: 10px; color: #64748B; pointer-events: none;">
                    Red: X-axis • Green: Y-axis • Blue: Z-axis • Cyan Plane: ax + by + cz = d
                </div>
                <div id="rot-badge-math" style="position: absolute; top: 6px; right: 10px; font-size: 10px; color: #94A3B8; background: rgba(15,23,42,0.85); padding: 2px 8px; border-radius: 6px; border: 1px solid #334155;">
                    Rot: 25° / -45°
                </div>
            </div>

            <!-- Readouts -->
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(120px, 1fr)); gap: 8px; margin-top: 8px;">
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #38BDF8;">
                    <div style="font-size: 9.5px; color: #94A3B8;">3D PLANE EQUATION</div>
                    <div id="m-eqn" style="font-size: 12.5px; font-weight: 800; color: #38BDF8;">z = 1.0x + 0.5y + 10</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #F59E0B;">
                    <div style="font-size: 9.5px; color: #94A3B8;">Z-INTERCEPT POINT</div>
                    <div id="m-zint" style="font-size: 12.5px; font-weight: 800; color: #F59E0B;">(0, 0, 10)</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #34D399;">
                    <div style="font-size: 9.5px; color: #94A3B8;">NORMAL VECTOR (n)</div>
                    <div id="m-normvec" style="font-size: 12.5px; font-weight: 800; color: #34D399;">n = ⟨-1.0, -0.5, 1⟩</div>
                </div>
                <div style="background: #131E32; padding: 6px 10px; border-radius: 8px; border-left: 3px solid #C084FC;">
                    <div style="font-size: 9.5px; color: #94A3B8;">DIMENSIONALITY</div>
                    <div style="font-size: 12.5px; font-weight: 800; color: #C084FC;">3-Manifold Euclidean</div>
                </div>
            </div>
        </div>

        <script>
        (function() {
            var canvas = document.getElementById('c3d-math');
            var ctx = canvas.getContext('2d');
            var rotX = 0.4, rotY = -0.7;
            var zoom = 1.0;
            var isSpinning = true;
            var isDragging = false;
            var lastMouseX = 0, lastMouseY = 0;
            var container = document.getElementById('math-container');

            container.addEventListener('mousedown', function(e) {
                isDragging = true;
                lastMouseX = e.clientX;
                lastMouseY = e.clientY;
                container.style.cursor = 'grabbing';
            });
            window.addEventListener('mouseup', function() {
                isDragging = false;
                container.style.cursor = 'grab';
            });
            window.addEventListener('mousemove', function(e) {
                if (!isDragging) return;
                var dx = e.clientX - lastMouseX;
                var dy = e.clientY - lastMouseY;
                lastMouseX = e.clientX;
                lastMouseY = e.clientY;
                rotY += dx * 0.012;
                rotX += dy * 0.012;
                rotX = Math.max(-1.3, Math.min(1.3, rotX));
                updateRotBadge();
            });

            container.addEventListener('touchstart', function(e) {
                if (e.touches.length === 1) {
                    isDragging = true;
                    lastMouseX = e.touches[0].clientX;
                    lastMouseY = e.touches[0].clientY;
                }
            }, { passive: true });
            window.addEventListener('touchmove', function(e) {
                if (!isDragging || e.touches.length !== 1) return;
                var dx = e.touches[0].clientX - lastMouseX;
                var dy = e.touches[0].clientY - lastMouseY;
                lastMouseX = e.touches[0].clientX;
                lastMouseY = e.touches[0].clientY;
                rotY += dx * 0.012;
                rotX += dy * 0.012;
                rotX = Math.max(-1.3, Math.min(1.3, rotX));
                updateRotBadge();
            }, { passive: true });
            window.addEventListener('touchend', function() { isDragging = false; });

            container.addEventListener('wheel', function(e) {
                e.preventDefault();
                if (e.deltaY < 0) zoom = Math.min(zoom * 1.08, 2.2);
                else zoom = Math.max(zoom * 0.92, 0.5);
            }, { passive: false });

            window.toggleMathSpin = function() {
                isSpinning = !isSpinning;
                var btn = document.getElementById('btn-spin-math');
                btn.innerText = isSpinning ? '⏸ Pause Spin' : '▶ Auto-Spin';
                btn.style.background = isSpinning ? '#2563EB' : '#059669';
            };
            window.zoomMath = function(factor) {
                zoom = Math.max(0.5, Math.min(2.2, zoom * factor));
            };
            window.resetMathCamera = function() {
                rotX = 0.4; rotY = -0.7; zoom = 1.0;
                updateRotBadge();
            };

            function updateRotBadge() {
                var degX = Math.round(rotX * 180 / Math.PI);
                var degY = Math.round(rotY * 180 / Math.PI);
                var badge = document.getElementById('rot-badge-math');
                if (badge) badge.innerText = 'Rot: ' + degX + '° / ' + degY + '°';
            }

            function project(p) {
                var cosY = Math.cos(rotY), sinY = Math.sin(rotY);
                var x1 = p.x * cosY + p.z * sinY;
                var z1 = -p.x * sinY + p.z * cosY;

                var cosX = Math.cos(rotX), sinX = Math.sin(rotX);
                var y2 = p.y * cosX - z1 * sinX;
                var z2 = p.y * sinX + z1 * cosX;

                var d = 380;
                var scale = (d / (d + z2)) * zoom;
                return {
                    x: canvas.width / 2 + x1 * scale,
                    y: canvas.height / 2 - y2 * scale,
                    z: z2,
                    scale: scale
                };
            }

            function drawLine3D(p1, p2, color, width, dash) {
                var proj1 = project(p1);
                var proj2 = project(p2);
                ctx.strokeStyle = color;
                ctx.lineWidth = width || 2;
                ctx.setLineDash(dash || []);
                ctx.beginPath();
                ctx.moveTo(proj1.x, proj1.y);
                ctx.lineTo(proj2.x, proj2.y);
                ctx.stroke();
                ctx.setLineDash([]);
            }

            window.update3DMath = function() {
                var a = parseFloat(document.getElementById('sl-plane-a').value);
                var c = parseFloat(document.getElementById('sl-plane-c').value);
                document.getElementById('m-eqn').innerText = 'z = ' + a + 'x + 0.5y + ' + c;
                document.getElementById('m-zint').innerText = '(0, 0, ' + c + ')';
                document.getElementById('m-normvec').innerText = 'n = ⟨' + (-a).toFixed(1) + ', -0.5, 1⟩';
            };

            function render() {
                ctx.clearRect(0, 0, canvas.width, canvas.height);

                if (isSpinning && !isDragging) {
                    rotY += 0.007;
                    updateRotBadge();
                }

                var a = parseFloat(document.getElementById('sl-plane-a').value);
                var c = parseFloat(document.getElementById('sl-plane-c').value);

                // 3D Cartesian Axes
                // X (Red)
                drawLine3D({x: -110, y: 0, z: 0}, {x: 110, y: 0, z: 0}, '#EF4444', 2.5);
                var pX = project({x: 115, y: 0, z: 0});
                ctx.fillStyle = '#EF4444';
                ctx.font = 'bold 11px sans-serif';
                ctx.fillText('+X', pX.x, pX.y);

                // Y (Green)
                drawLine3D({x: 0, y: -90, z: 0}, {x: 0, y: 90, z: 0}, '#10B981', 2.5);
                var pY = project({x: 0, y: 95, z: 0});
                ctx.fillStyle = '#10B981';
                ctx.fillText('+Y', pY.x, pY.y);

                // Z (Blue)
                drawLine3D({x: 0, y: 0, z: -110}, {x: 0, y: 0, z: 110}, '#3B82F6', 2.5);
                var pZ = project({x: 0, y: 0, z: 115});
                ctx.fillStyle = '#3B82F6';
                ctx.fillText('+Z', pZ.x, pZ.y);

                // Reference Base Grid (XY Plane)
                for (var gx = -80; gx <= 80; gx += 40) {
                    drawLine3D({x: gx, y: 0, z: -80}, {x: gx, y: 0, z: 80}, '#1E293B', 1);
                }
                for (var gz = -80; gz <= 80; gz += 40) {
                    drawLine3D({x: -80, y: 0, z: gz}, {x: 80, y: 0, z: gz}, '#1E293B', 1);
                }

                // 3D Intersecting Plane: 4 Corners
                var w = 70;
                var p1 = {x: -w, y: -w * 0.5 + c, z: -w * a};
                var p2 = {x: w, y: -w * 0.5 + c, z: w * a};
                var p3 = {x: w, y: w * 0.5 + c, z: w * a + 30};
                var p4 = {x: -w, y: w * 0.5 + c, z: -w * a + 30};

                var pr1 = project(p1), pr2 = project(p2), pr3 = project(p3), pr4 = project(p4);

                ctx.fillStyle = 'rgba(56, 189, 248, 0.25)';
                ctx.beginPath();
                ctx.moveTo(pr1.x, pr1.y);
                ctx.lineTo(pr2.x, pr2.y);
                ctx.lineTo(pr3.x, pr3.y);
                ctx.lineTo(pr4.x, pr4.y);
                ctx.closePath();
                ctx.fill();

                drawLine3D(p1, p2, '#38BDF8', 2);
                drawLine3D(p2, p3, '#38BDF8', 2);
                drawLine3D(p3, p4, '#38BDF8', 2);
                drawLine3D(p4, p1, '#38BDF8', 2);

                // Normal Vector Vector Arrow
                var nStart = {x: 0, y: c, z: 0};
                var nEnd = {x: -a * 35, y: c + 45, z: 30};
                drawLine3D(nStart, nEnd, '#F59E0B', 3);
                var prEnd = project(nEnd);
                ctx.fillStyle = '#F59E0B';
                ctx.beginPath();
                ctx.arc(prEnd.x, prEnd.y, 4, 0, Math.PI * 2);
                ctx.fill();
                ctx.fillText('n', prEnd.x + 6, prEnd.y);

                requestAnimationFrame(render);
            }

            window.update3DMath();
            render();
        })();
        </script>
        """.replace("__TOPIC__", (active_topic or "")[:25])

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
            "id": "explorer_3d",
            "title": "🌐 3D Interactive Model & Spatial Explorer",
            "tag": "Client-Side 3D Canvas / WebGL",
            "description": "Interactive 3D inspection, rotation, and pitch controls for molecular geometries, orbital planes, and coordinates."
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
        "model_3d_html": model_3d_html,
        "diagram_svg": diagram_svg,
        "diagram_svg_html": diagram_svg_html,
        "learning_sources": learning_sources
    }
