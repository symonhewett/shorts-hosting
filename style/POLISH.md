# POLISH STANDARD (owner request Dec 18: "videos do not look very polished, clean up rough edges, improve animations")

Read before building ANY video. Applies to Shorts and long-form. It adds to, and never weakens, the safe zones, fact-check, cutout and self-review rules.

## Rough edges found in the Dec 18 frame review (fix all of these)
1. Dead space: roughly the bottom 35% of build/mods frames was empty dark gradient between the car and the caption, and the area beside the title was empty. Fill the frame: place the hero (car or mechanism) centred in the safe band (8%-78% height), scale it large (car about 90% of width), and use the lower area for the part or number being discussed.
2. Cropped car: the first frame of one video had the car cut off by the frame edge. Nothing important may touch or cross the edge except a deliberate, animated entrance.
3. Tiny, low-contrast text: stat labels (STOCK, WASTED SO FAR, base price) and the footer were too small and too grey. Minimum text height 4% of frame height (5% long-form), contrast ratio at least 4.5:1 against its background, and one consistent caption style per video (same size, weight, position).
4. Flat schematics: boxes with thin outlines (ENGINE box, SUPERCHARGER box) looked like wireframes. Draw parts with layered fills, metallic or glossy gradients, inner shadows, highlights, soft drop shadows and rounded bevels; label with leader lines, not floating text.
5. Static hero: the car sat motionless for seconds. Keep something alive on the hero at all times (see motion list).
6. Plain background: one flat dark gradient in every video. Add depth: soft radial vignette, a floor with a faint reflection or contact shadow, slow-moving light sweep or bokeh, 2-3% film grain, and parallax between background, hero and foreground.
7. Abrupt state changes: counters, labels and parts that pop in or out. Everything eases in and out.

## Motion toolkit (use at least 5 per Short, 8 per long-form, varied from video to video)
- Slow camera push-in or drift (1.00 to 1.06 scale over a scene) with ease-in-out, plus a match-cut or whip pan between scenes.
- Car: gentle suspension bob and body pitch on accelerate or brake, wheel spin at the right rate (use wheel rotation, motion blur on fast spokes), subtle exhaust or heat shimmer on mod beats, headlight glow pulse, speed lines or road streaks behind during "fast" moments.
- Parts flying in: arc path (not straight line), overshoot then settle (spring easing), small motion blur, a light flash or ring ping on impact, then the label slides in from the part.
- Numbers: counters roll with easing and a brief scale pop at the final value; bars fill with ease-out; the running total ticks with a light sound.
- Text: captions animate in word by word (pop, slide or mask reveal) and out; highlighted key word changes colour and scales 10%; no instant cuts of text.
- Mechanisms: continuous rotation at correct ratios, flowing particle streams that follow the geometry, pulsing glow for heat or pressure, cutaway reveals (wipe or fade the housing away to show the inside).
- Transitions: use a mix (whip pan, zoom-through, mask wipe, flip), never the same one three times in a row.

## Render quality
- Render at 2x device scale or supersample, then downscale (clean anti-aliased edges), 30 fps, encode H.264 CRF 18 (not 20-23), keep 1080x1920 (Shorts) / 1920x1080 (long-form) when the time budget allows.
- Use easing everywhere (cubic or spring); no linear motion except constant-speed rotation.
- Frame-check for popping: render a frame at every 0.1 s around each transition and confirm nothing jumps or flickers; check first and last frames (loop point).
- Audio: voice clear, SFX under it, no clipping, no silence gaps over 0.3 s (see FLOW RULES), fade the last 150 ms.

## Polish gate (add to the self-review; any "no" means fix and re-render, max 2 rounds)
(P1) no empty zone larger than about 25% of the frame without motion or content; (P2) nothing cropped by the frame edge except animated entrances; (P3) all text at minimum size and contrast, one caption style; (P4) parts are layered and shaded, not outlined boxes; (P5) the hero is never static for more than 1 second; (P6) at least 5 (Shorts) / 8 (long-form) items from the motion toolkit used, with eased timing; (P7) background has depth (vignette, floor or reflection, grain, parallax); (P8) no popping, flicker or jump at transitions, loop point is smooth.

## Report
State which toolkit items were used and the P1-P8 result.

---

# 3D MODE (owner request Dec 18: "animations are rough and simple compared to competitors, make them much more 3D and detailed")

Competitors that win (hydraulic clutch 3.3M, ABS 895K) use real 3D mechanism renders. We can do that here: a real WebGL 3D renderer was tested in this environment on Dec 18 and works in headless Chromium without a GPU.

## Setup that was verified
- `npm install three` in the project folder (no other install). Serve the project folder with a local static server (python3 -m http.server) and load pages over http, not file://, so ES modules and an importmap for `three` and `three/addons/` work.
- Launch the browser from Playwright's pre-installed Chromium with the flags `--use-gl=angle --use-angle=swiftshader --enable-unsafe-swiftshader --ignore-gpu-blocklist` (software WebGL). Use `preserveDrawingBuffer: true` on the renderer.
- Drive time yourself: expose a `window.frame(t)` function that poses the whole scene for time t and renders once; the capture script calls it per frame and saves `canvas.toDataURL('image/png')`. This keeps animation perfectly deterministic and synced to the audio timeline. Then encode with ffmpeg as before.
- Measured cost: 1080x1920 with shadows plus bloom took about 1.5 s per frame (a 30 s Short is about 900 frames, about 22 minutes, so run it in the background and wait with a Monitor loop). For long-form use 1280x720 at 24 fps and render in 2-4 parallel chunks of frames. Lower shadow map size or drop bloom if the time budget needs it.

## What to model (procedural geometry, no downloaded models)
Build each mechanism as real 3D parts with physically based materials: disc brake (vented rotor with drilled holes and ribs, hub, caliper with pistons and pads), pistons and crank/rods with correct kinematics, valves and cams, gear sets and differentials, clutch plates and flywheel, turbo compressor and turbine wheels (blades from extruded shapes), belts and pulleys, springs and dampers, wheels and tyres, intake and exhaust pipes (TubeGeometry along curves). Use ExtrudeGeometry with holes and bevels, LatheGeometry for shafts and discs, RoundedBoxGeometry for housings, TubeGeometry for hoses and pipes, InstancedMesh for teeth, fins and bolts.
- Materials: MeshStandardMaterial / MeshPhysicalMaterial with metalness 0.9-1.0 and roughness 0.2-0.4 for steel, clearcoat for painted parts (red calipers), rubber 0.9 roughness, emissive for heat glow.
- Lighting: an environment map (RoomEnvironment through PMREMGenerator) for realistic metal reflections, one key directional light with soft shadows, a coloured rim light and a coloured fill light. Add a reflective floor or backdrop and light fog for depth.
- Cutaways: make housings semi-transparent (transmission with depthWrite false) or slice them with clipping planes to show the inside; explode assemblies apart with eased motion, then re-assemble.
- Flow: animated particles or tube-following spheres for air, oil and exhaust, coloured by temperature or pressure; glowing emissive parts for heat.
- Camera: orbit, dolly and push-in with easing, focus on a sub-assembly (move the camera, dim other parts), different angle per scene (do not hold the same angle more than 3-4 seconds).

## Lessons from the Dec 18 test scene (avoid these)
- Keep bloom subtle (threshold high, strength about 0.3-0.5); the first test washed out the metal. Keep tone-mapping exposure about 0.9-1.0.
- Do not frame too close; leave the whole assembly inside the safe band with margin so it is never cropped.
- A plain box caliper looks cheap; model rounded housings, bolts, bleed screws and piston bores.
- Hubs and cavities rendered black; give dark parts some metalness/roughness and an environment map so they read as dark metal, not holes.
- Clearcoat parts (red calipers): rim lights 0.3 max, clearcoat 0.5, roughness 0.38, or the bevels flare; heat glow goes on the outer radius only, never evenly; when exploding an assembly, show hidden parts (pads, pistons) from a side camera at the peak.
- Blades and fans: sweep a thin surface between a hub curve and a shroud curve; spin under half the blade spacing per frame (3 turns per 4 s loop for 14 blades). Gas flow: instanced spheres on pure functions of t with a 4-step tapering trail and fade at path ends; cutaways via one clipping plane on housings only.
- Round parts (gears, rotors, wheels): camera distance about 2.2 times the part diameter, never polished roughness-0.24 metal on big shafts, and drive gear phases analytically (carrier turns a multiple of 120 degrees per loop for three planets) so the loop is exact.
- Cams: derive the outline from the follower lift (conjugate envelope) and keep lobe curvature positive; cutaway faces get a diagonal hatch texture; never name a GLSL variable `half` (reserved word kills the shader); unlit particle colours stay under about 1.2 per channel; square parts get side runners/pipes to fill 16:9.
- Heat glow: put it in the material shader weighted by radius (outer 15 percent only, peak 0.3); frame by the tallest part (camera distance about 1.2 times total height) and put bores, springs and shims on the side the hero camera sees at the exploded peak.
- Wide mechanisms (belts, chains, gear trains): mount them on an upright wall plate with the key light at the side (-20, 26, 15) so shadows fall sideways and read at phone size; make loops exact by scaling the layout until belt length is a whole multiple of the travel per loop, and give every pulley whole turns; centre any floor-reflection fade on the rig, not the origin.
- Transparent-canvas part renders (to composite over the photo car): `alpha: true`, clear alpha 0, no background, ShadowMaterial floor (opacity 0.3) as the only ground, environment map for light; rebuild springs from the real seat gap each frame; fit by camera distance, never crop; stock bloom is not alpha-safe so skip it.
- Gear trains (practice Dec 22): build bevel teeth as tapered prisms on the true pitch cone, calibrate tooth phase numerically at each mesh line and check it every frame (zero error picks the rotation signs), make loops whole turns; tilt a hidden driver about the main axis so the mesh shows; never pass clipBias to the Reflector (floor turns black) and keep big metal cylinders at metalness 0.8-0.85 (metalness 1 renders black blobs); use a flat background equal to the fog colour.
- (Practice log in style/3D-LESSONS.md, with sample clips in practice-renders/.) Floor: never use the stock mirror blend on a bright environment, clamp and darken the reflection and fade it with an alpha plane; bloom threshold at least 1.5; no polished metal on big flat plates; changing a shadow camera size needs updateProjectionMatrix; put the key light to the side so shadows show; wide parts go horizontal for 16:9.
- Clutch (practice Dec 22): key the camera azimuth with a periodic Catmull-Rom (side-on hero at the exploded peak, never near-axial), write your own lathe with per-segment normals for sharp edges and cut cover windows with phi gaps, keep push-ins under 15 percent, and make a free-running part gain or lose exactly one turn to close the loop.
- Long thin mechanisms (exhaust, driveshaft; practice Dec 22): scale the radial axes 1.5 in the rig, keep the camera diagonal at distance about 1.3 times the length, never bend a hero pipe toward or away from the camera, and keep some hot emissive above the bloom threshold (about 2.0) or bloom is invisible. Position-based gas tables (speed from radius, grid snapping in the cat) keep flow deterministic.
- Hero part frames (practice Dec 23): build a custom environment of 5-6 soft boxes (intensity under 6, mid-grey walls) so polished metal gets streaks not black; use the real Reflector with a distance-faded additive custom shader (no mirrored copy); set sRGB colour space on every canvas texture; offset the part inside its tilt group so its visual centre is on the camera target.
- Glow on a transparent canvas (practice Dec 23): stock bloom is not alpha-safe; render to a half-float multisampled target, run your own bright pass (threshold 1.0) and blur chain with weights summing to 1, add the glow into alpha, keep hot orange emissive near 1.5 (above 2 it turns cream), and never include the tonemapping chunks in your own ShaderMaterial.
- Cutaways with openings (practice Dec 23 intake): build cut faces from the same outline as the surface, make bores and port mouths with a discard shader on vertical cylinders (no CSG), make hatch uv scale with face size and the stroke period divide the canvas, slide the look-at along x by plus k sin(azimuth), and give flow a pulse integral that gains a whole number per loop so the wrap is exact.
- Exploded engines (practice Dec 24): half-section with one world clipping plane plus a flat BackSide clone for the cut face; parent each oil path to the part it flows in; move the floor and mirror with the rig so the reflection stays in frame; lathe parts need DoubleSide or a bottom-to-top profile; build rods from merged extrusions, never one arc shape.
- Driveshafts and joints (practice Dec 24): derive universal-joint poses from vectors (arm P, tube axis, Q = normalize(P cross axis)) with a basis matrix per part; list every custom lathe profile left to right (axis, up, outer surface, down) or normals invert and parts render black; set fog, backdrop and floor in the same linear colour, and recompute the camera distance and look-at every frame when the far end of a rig swings.
- Section faces (practice Dec 26): a ShaderMaterial on an offset mesh needs its offset added in the vertex shader before any distance-field or discard test; keep lateral ports under 5 units so a lying engine fits 16:9; keep gas particle colours under 1.0 per channel or they tone-map to beige.
- Split housings and gear pairs (practice Dec 24): sweep the case cross-section (hull of two circles) with ExtrudeGeometry and stop it at the cut, capping it with a hatch ShapeGeometry instead of clipping planes; build helical gears as twisted polar-profile slices with opposite twist signs and check penetration numerically at start-up; launch splash from the rim at the oil exit at about 0.95 times rim speed (gravity 85) so droplets stay in the case; mirror floor about 7 units under the part, never 16.
- Exploded brake hero (practice Dec 26): tilt the rig during the explode (axis near vertical, camera low) so pistons and pads show side-on, patch heat into the material weighted by radius squared (outer rim only, bloom threshold at least 1.7), and keep an exploded stack no taller than the frame is wide or the part ends up under 45 percent of the width.

## Combining 3D with the real car photo (rule unchanged: cars are always real photo cutouts)
- Render the 3D mechanism on a transparent canvas (`alpha: true`, transparent clear colour) and composite it over or beside the photo cutout, or cut away from the photo car to a full-frame 3D view of the part, then cut back. Never draw or model a car body; 3D is for parts and mechanisms (wheel, rotor, engine internals, turbo, driveline), the photo is the car.

## Gate additions (add to the polish gate)
(P9) at least 60% of the screen time of an explainer is real 3D-rendered mechanism (lit, shadowed, reflective), not flat 2D drawings; (P10) every 3D scene has a changed camera angle or move, a coloured rim light and a reflective floor or backdrop; (P11) bloom and glow are subtle and metal reads as metal. Report these with the P1-P8 result.
- Half-section cutaways (practice Dec 25): hatch cap plane with a discard-SDF for the voids, front face of the housing boxes invisible, BackSide interiors clipped by one plane plus a grey back plate (interiors never receive shadows); model a flame as a bore-shaped cylinder with a front ring, never a sphere surface; derive valve lift from the cam outline's support function; keep the engine about 80 percent of frame width and the floor visibly lighter than black.
- Hero rigs on a mirror (practice Dec 25): tilt long parts about 0.85 rad for 16:9, track the moving part in the look-at, set the floor from a Box3 over sample poses, keep the base floor rough (0.72) with the additive mirror on top, and never put a strong point light near the floor.
- Hero frames on a mirror floor (practice Dec 25 coilover): lay long parts nearly level (tilt 1.45 rad) so the reflection fits 16:9, fade the additive mirror by distance from the rig (start at half the part length plus 5) and in screen space over the bottom 90 px, make the floor an unlit plane in the background colour plus a ShadowMaterial plane.
- Axial machines and cutaways (practice Dec 26 turbo): orbit through plus or minus 50 degrees or round housings stay edge-on, check winding on custom lathes and sweeps (outside must show paint, cut shows the BackSide cap, cap colour about 0x8c95a3 with env 0.25), stretch particle spheres along velocity as cheap motion blur, and keep the rig off a base plate so the mirror floor shows its reflection.
