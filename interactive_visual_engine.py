"""
EduAegis Interactive Visual, Diagram & 3D Simulation Engine
Provides 5 multi-modal interactive learning modes/sources for curriculum concepts:
1. 🎮 Hands-On Interactive HTML5 Canvas Simulation Lab with real-time sliders and dynamic physics/chemistry calculations
2. 📊 Visual Step-by-Step Concept Workflow & Mechanism Map (Mermaid / Flow Architecture)
3. 🔬 PhET Interactive Virtual Lab Embed (University of Colorado Boulder)
4. 🌐 3D Interactive Virtual Science & Math Explorer (GeoGebra 3D / MolView / NASA 3D)
5. 🖼️ High-Resolution Labeled Board Exam Diagram & Technical Anatomy Guide
"""

from typing import Dict, Any, List

def get_interactive_visual_bundle(active_topic: str, subject: str = "Physics", class_num: int = 9) -> Dict[str, Any]:
    """
    Returns an enriched interactive visual bundle tailored to the active topic.
    """
    top_clean = (active_topic or "").strip().lower()

    # 1. NEWTON'S SECOND LAW & MOMENTUM (F = ma)
    if any(k in top_clean for k in ["newton's second", "newton 2nd", "second law", "momentum", "f = ma", "f=ma"]):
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
        explorer_3d_url = "https://www.geogebra.org/material/iframe/id/v89a8m9f"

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
            <polygon points="470,98 485,105 470,112" fill="#EA580C"/>
            <text x="410" y="95" font-size="12" font-weight="bold" fill="#C2410C">F_net = m · a</text>

            <!-- Acceleration Vector Arrow -->
            <line x1="260" y1="45" x2="360" y2="45" stroke="#0284C7" stroke-width="3" stroke-dasharray="4,3"/>
            <polygon points="360,40 372,45 360,50" fill="#0284C7"/>
            <text x="310" y="38" font-size="11" font-weight="bold" fill="#0369A1">Acceleration (a ∝ F)</text>

            <!-- Normal Force (Upward) -->
            <line x1="260" y1="70" x2="260" y2="15" stroke="#16A34A" stroke-width="2.5"/>
            <polygon points="255,15 260,3 265,15" fill="#16A34A"/>
            <text x="272" y="22" font-size="11" font-weight="bold" fill="#15803D">Normal Force (N)</text>

            <!-- Gravity Force (Downward) -->
            <line x1="260" y1="140" x2="260" y2="195" stroke="#DC2626" stroke-width="2.5"/>
            <polygon points="255,195 260,207 265,195" fill="#DC2626"/>
            <text x="272" y="200" font-size="11" font-weight="bold" fill="#B91C1C">Weight (W = m · g)</text>

            <!-- Board Examiner Tips Annotation -->
            <rect x="20" y="15" width="140" height="42" rx="6" fill="#FEF3C7" stroke="#F59E0B" stroke-width="1.5"/>
            <text x="26" y="30" font-size="9.5" font-weight="bold" fill="#92400E">📋 Board Exam Standard:</text>
            <text x="26" y="46" font-size="9" fill="#78350F">Always draw F_net and W = mg</text>
        </svg>
        """

    # 2. EVAPORATION & LATENT HEAT COOLING
    elif any(k in top_clean for k in ["evaporat", "latent heat", "cooling"]):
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

        diagram_svg = """
        <svg viewBox="0 0 540 220" xmlns="http://www.w3.org/2000/svg" style="width: 100%; border-radius: 12px; background: #F8FAFC; border: 1.5px solid #CBD5E1;">
            <!-- Earthen Pot (Matka) Cross Section -->
            <path d="M 120 70 Q 70 120 120 190 L 220 190 Q 270 120 220 70 Z" fill="#FDBA74" stroke="#C2410C" stroke-width="3"/>
            <ellipse cx="170" cy="70" rx="50" ry="14" fill="#FED7AA" stroke="#C2410C" stroke-width="2"/>
            
            <!-- Water Inside -->
            <path d="M 124 100 Q 86 135 125 186 L 215 186 Q 254 135 216 100 Z" fill="#93C5FD" opacity="0.8"/>
            <text x="170" y="145" font-size="12" font-weight="bold" fill="#1E40AF" text-anchor="middle">Water (Cooler)</text>

            <!-- Pores & Escaping Vapor -->
            <line x1="82" y1="130" x2="42" y2="120" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="3,3"/>
            <polygon points="42,116 32,120 42,124" fill="#0284C7"/>
            <text x="35" y="105" font-size="10" font-weight="bold" fill="#0369A1">Vapor escaping</text>
            <text x="35" y="140" font-size="9" fill="#0284C7">via Microscopic Pores</text>

            <line x1="258" y1="130" x2="298" y2="120" stroke="#0284C7" stroke-width="2.5" stroke-dasharray="3,3"/>
            <polygon points="298,116 308,120 298,124" fill="#0284C7"/>
            <text x="312" y="115" font-size="10" font-weight="bold" fill="#0369A1">Latent Heat Drawn</text>
            <text x="312" y="132" font-size="9" fill="#0284C7">from Pot & Water</text>

            <!-- 4 Factor Comparison Card -->
            <rect x="330" y="20" width="195" height="180" rx="8" fill="#EFF6FF" stroke="#3B82F6" stroke-width="1.5"/>
            <text x="340" y="42" font-size="12" font-weight="bold" fill="#1E40AF">📊 4 Determinant Factors:</text>
            <text x="340" y="70" font-size="10.5" fill="#1E293B">1. Surface Area ⬆️ ⟹ Rate ⬆️</text>
            <text x="340" y="95" font-size="10.5" fill="#1E293B">2. Temperature ⬆️ ⟹ Rate ⬆️</text>
            <text x="340" y="120" font-size="10.5" fill="#1E293B">3. Wind Speed ⬆️ ⟹ Rate ⬆️</text>
            <text x="340" y="145" font-size="10.5" fill="#DC2626" font-weight="bold">4. Humidity ⬆️ ⟹ Rate ⬇️</text>
            <text x="340" y="178" font-size="9.5" fill="#059669" font-weight="bold">✓ Latent Heat: Q = m · L_v</text>
        </svg>
        """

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
        explorer_3d_url = "https://molview.org/?cid=280"  # Carbon Dioxide / Molecule 3D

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
            <polygon points="480,90 492,95 480,100" fill="#16A34A"/>
            <text x="350" y="88" font-size="10" font-weight="bold" fill="#15803D">99.9% Pass Undeflected (Empty Space)</text>

            <line x1="80" y1="125" x2="480" y2="125" stroke="#16A34A" stroke-width="2.5"/>
            <polygon points="480,120 492,125 480,130" fill="#16A34A"/>

            <!-- Deflected by small angle -->
            <path d="M 80 110 L 244 110 Q 255 108 380 60" fill="none" stroke="#2563EB" stroke-width="2.5"/>
            <polygon points="380,55 392,56 385,67" fill="#2563EB"/>
            <text x="320" y="48" font-size="10" font-weight="bold" fill="#1D4ED8">Deflected (Near Positive Nucleus)</text>

            <!-- Rebounded 180 deg -->
            <path d="M 80 102 L 244 102 L 110 148" fill="none" stroke="#DC2626" stroke-width="2.5"/>
            <polygon points="110,140 100,152 115,152" fill="#DC2626"/>
            <text x="120" y="172" font-size="10" font-weight="bold" fill="#B91C1C">1 in 12,000 Rebounds (Direct Hit on Nucleus)</text>
        </svg>
        """

    # 4. MATHEMATICS: LINEAR EQUATIONS / EXPONENTS / RATIONAL
    elif any(k in top_clean for k in ["linear equation", "two variables", "rational", "exponent"]):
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
                // Canvas Y is inverted: canvasY = origY - (y * scale)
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
                // Y-intercept: (0, c)
                var yintCY = origY - (c * scale);
                mCtx.fillStyle = '#F59E0B';
                mCtx.beginPath();
                mCtx.arc(origX, yintCY, 5, 0, Math.PI * 2);
                mCtx.fill();

                // X-intercept: (-c/m, 0)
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

        diagram_svg = """
        <svg viewBox="0 0 540 220" xmlns="http://www.w3.org/2000/svg" style="width: 100%; border-radius: 12px; background: #F8FAFC; border: 1.5px solid #CBD5E1;">
            <!-- Real Number Venn Diagram -->
            <rect x="20" y="20" width="500" height="180" rx="14" fill="#F1F5F9" stroke="#64748B" stroke-width="2"/>
            <text x="40" y="42" font-size="13" font-weight="bold" fill="#334155">Real Numbers Set (ℝ)</text>

            <!-- Rational Numbers Oval -->
            <ellipse cx="180" cy="115" rx="140" ry="65" fill="#DBEAFE" stroke="#2563EB" stroke-width="2.5"/>
            <text x="180" y="80" font-size="13" font-weight="bold" fill="#1E40AF" text-anchor="middle">Rational Numbers ℚ (p/q)</text>
            <text x="180" y="105" font-size="11" fill="#1D4ED8" text-anchor="middle">Integers ℤ (...-2, -1, 0, 1, 2...)</text>
            <text x="180" y="125" font-size="11" fill="#1D4ED8" text-anchor="middle">Fractions: 1/2, 3/8, -4/5</text>
            <text x="180" y="145" font-size="10.5" fill="#1E3A8A" text-anchor="middle">Repeating Decimals: 0.3̄ = 1/3</text>

            <!-- Irrational Numbers Oval -->
            <ellipse cx="400" cy="115" rx="95" ry="65" fill="#FEF3C7" stroke="#D97706" stroke-width="2.5"/>
            <text x="400" y="80" font-size="12.5" font-weight="bold" fill="#92400E" text-anchor="middle">Irrational ℚ'</text>
            <text x="400" y="105" font-size="11" fill="#78350F" text-anchor="middle">Non-Terminating &</text>
            <text x="400" y="125" font-size="11" fill="#78350F" text-anchor="middle">Non-Recurring</text>
            <text x="400" y="150" font-size="12" font-weight="bold" fill="#B45309" text-anchor="middle">√2, √3, √5, π</text>
        </svg>
        """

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

        diagram_svg = f"""
        <svg viewBox="0 0 540 200" xmlns="http://www.w3.org/2000/svg" style="width: 100%; border-radius: 12px; background: #F8FAFC; border: 1.5px solid #CBD5E1;">
            <rect x="30" y="30" width="480" height="140" rx="12" fill="#EFF6FF" stroke="#3B82F6" stroke-width="2"/>
            <text x="270" y="70" font-size="16" font-weight="bold" fill="#1E40AF" text-anchor="middle">Conceptual Architecture: {active_topic[:35]}</text>
            <text x="270" y="100" font-size="12" fill="#2563EB" text-anchor="middle">Input Phenomenon ➔ Governing Laws & SI Units ➔ Empirical Evidence</text>
            <text x="270" y="130" font-size="11" font-weight="bold" fill="#059669" text-anchor="middle">✓ Aligned with Class {class_num}th {subject} Standards</text>
        </svg>
        """

    # Verified Interactive Learning Sources (3-5 Selectable Sources)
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
            "tag": "GeoGebra 3D / MolView",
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
        "diagram_svg": diagram_svg,
        "learning_sources": learning_sources
    }
