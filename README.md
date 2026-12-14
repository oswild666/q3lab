# Q3Lab 0.3
Run `python -m http.server 8080` in this directory and open http://localhost:8080. Internet required for pinned CDN modules. No build step.
WASD, mouse, Space, left mouse, Esc. Empty arena included. GLB or self-contained GLTF uses meters, Y-up; spawn origins interpreted as feet. MAP uses classic plane brushes and Quake Z-up coordinates scaled by 0.0254. External GLTF dependencies, Q3 patches, textures, lightmaps, shader scripts and spawn yaw are not implemented. Rapier is a separate sandbox with a flat floor only, not imported level collision or player coupling. Entity list is in-memory only. Movement is an independent JS implementation of projection acceleration and ground friction, not a verbatim ioquake3 port. Auto-hop optional. No step climbing or exact Q3 collision parity. Reference: https://github.com/ioquake/ioq3/blob/main/code/game/bg_pmove.c and https://threejs.org/examples/webgl_games_fps.html . Browser runtime not tested.

## v0.2 movement
q3-pmove.js isolates projection acceleration, friction, jump-before-friction,
velocity clipping, slope probing and experimental step climbing. Fixed 120 Hz.
This is an independent Q3-inspired implementation, not a literal ioquake3 port.
Octree overlap resolution is not BSP swept-box tracing; stairs and slopes require browser QA.

## v0.3 UI
Compact 11px monospace layout, nested native details groups, persistent open/closed state, live railgun range, beam lifetime, radius and impulse. Physics unchanged. Browser visual QA pending.

## v0.4
Movement lab: runway, stairs, ramp, elevated platforms, circle marker and physics boxes. Debug panel samples horizontal speed at 20 Hz (10 seconds), shows peak, vertical speed, wish angle and approximate FPS. World-space arrows and capsule are visible in unlocked preview only. VQ3 defaults is a parameter preset, not exact original physics.
Project JSON schema v1 stores settings, palette, group states, level type, embedded original map/GLB/self-contained GLTF and added entity spawn positions. Settings JSON omits level. Load either via Load project JSON. Runtime body state, external GLTF dependencies and player trajectory are not saved. Rapier retains its original flat-floor collision limitation. Browser testing pending.

## v0.5 Level pipeline
MAP core supports classic brushes, brushDef and quadratic patchDef2 (4 subdivisions per segment). Greybox materials retain shader names; entity properties including target/targetname are exported as extras. Helper and trigger surfaces use heuristic visibility/collision flags; no shader scripts or CSG. Rapier static trimesh is rebuilt on level changes. Imported moving brush entities remain static. Spawn origin is adjusted by 24 Q3 units to approximate feet. Browser integration is not tested.

Regression: extract your q325_deck.map and run `node tests/map-test.mjs /path/to/q325_deck.map`. Report from the supplied map is in tests/deck-report.json. Original map is not bundled. GLB export includes hidden geometry with metadata; external viewers may display it.

## v0.6 workspaces
EDIT: orbit/pan/zoom, Top orthographic view, double-click orange point markers or select in entity list. Move/Rotate gizmo, numeric XYZ (metres), yaw and JSON properties. Brush entities are read-only to avoid stale collision geometry. Save project JSON includes point edits; settings-only export does not. LOGIC shows imported target links read-only; no runtime yet. PLAY selects FPS workspace; FPS TEST captures mouse, Escape releases it. Physics pauses outside PLAY, but dynamic simulation state is not rolled back. Browser testing still required.

## v0.7 Logic Patcher
LOGIC: add nodes, drag their titles, click output then input to connect. Select a node to edit parameters or delete/unlink it. Import Q3 triggers creates Enter -> JumpPad/Teleport pairs for resolved targets. Project JSON stores graph. PLAY starts a fresh runtime; simulation runs while pointer is locked. Trigger detection uses entity AABB and capsule sample points, not exact brush volumes. Velocity uses Q3 units; teleport and jump targets use entity IDs. Branch compares variable >= value. Delay uses simulation time. No typed data ports or subpatches yet. Browser integration not tested.

## v0.7.1
Run `python server.py` or `start.bat` (Windows), then open http://127.0.0.1:8081. No cache; explicit module MIME types.
Data: click a value node's data outlet, select destination node, click typed input in inspector. Subpatch: New subpatch, connect In to Out through actions, Back to root, add Subpatch and set name. Select it and Open subpatch to edit. Variables shared globally. Subpatches have one event input/output; no data interface yet. Active wire highlighting is transient and visible in the graph only when displayed. Browser integration not tested.

## v0.8 weapons
1/2/3 select weapons in FPS. Hold LMB to fire. SVG viewmodels, rail hitscan, rocket and plasma swept rays, rocket self impulse, onFire/onHit Event nodes. No health or ammo yet.

## v0.8.1 Gameplay
Health, armor, ammo, pickups (15 s respawn), rocket self damage and player respawn (2 s). Logic events onDamage/onDeath/onPickup/onRespawn. Add pickup entities in EDIT before entering PLAY. No enemies or multiplayer yet. Browser integration not tested.

## v0.8.4 Asset Library
Import GLB/OBJ into the library, select an asset and assign it to an entity or class. XYZ scale, rotation (degrees), offset (meters). Existing instance overrides take precedence. Project JSON stores assets and class defaults. Collision unchanged.

## v0.8.5 Adaptive Workspace
Drag either divider; arrow keys resize focused divider, Shift accelerates, double-click resets both. Panel widths persist locally. Controls reflow without changing semantic order.

## 0.8.6 Physics / Collider
Select a point entity, open Physics / Collider, choose box, sphere, capsule or none, fixed/dynamic, dimensions in metres, mass, friction, restitution, gravity scale and sensor. Sphere uses X diameter; capsule uses X diameter and Y total height. Apply physics; wireframe preview in EDIT. PLAY resets bodies to authored positions. Physics definitions persist in entity edits. Rapier collision events: onCollisionEnter/Exit, onTriggerEnter/Exit, plus _classname variants. These are Rapier body contacts, not player capsule contacts. Q3 movement still uses the level Octree. No hull/trimesh generation for individual entities yet; imported map collision remains static. Browser integration not tested.

## v0.8.7 experimental player physics bridge
Q3 movement now queries Rapier entity colliders alongside the static Octree. Sensors do not block movement. Player contact transitions emit existing collision/trigger events; dynamic side contacts receive a bounded approximate push. No moving platform carry, continuous player sweep, or reciprocal rigid-body force yet. Browser/Rapier integration requires verification. Character Studio is reserved for a separate integration.

## v0.8.8 Advanced Colliders
Assign a GLB/OBJ visual, select convex or fixed trimesh in Physics, and apply. Model transforms are baked into collider vertices; collider Offset is additional and local. Size applies only to primitives. Convex preview shows source mesh, not exact hull. Browser/WASM integration not tested. Reapply physics after visual changes or reenter PLAY.

### Inventory (0.8.9)
Optional custom item property: `"inventory":{"category":"key","stack":10,"slot":"hand","usable":true,"consume":true}`. Items with this property are stored on pickup; effects run on Use. ESC releases pointer lock for inventory controls in PLAY. Equipment slots are logical, with events for graph-driven effects. Inventory resets on PLAY and respawn. Logic nodes InventoryAdd/Remove/Use/Equip/Unequip/Count. No world drop yet. Project saves definitions, not live inventory.

## v0.8.10 — Abilities & Cooldowns (current)
Use start.bat or start.sh (server.py, port 8081), not the historical server command at the top. Open 10 / ABILITIES in EDIT, edit JSON definitions and Apply abilities. Q and R activate the default event definitions in locked PLAY if enough energy is available. To create actual effects, connect Event / onAbility_dash or onAbility_regeneration to LOGIC actions. AbilityUse and AbilityRemaining nodes are available. Definitions save in project JSON; cooldowns are runtime-only and reset on respawn. Cooldowns pause outside locked PLAY. See LLM_CONTEXT.md for technical handoff. No automatic dash, healing, timed modifiers or browser verification in this release.

## v0.8.11 / Weapon Studio
Open WEAPON STUDIO from the main toolbar (allow popup). Generate rail, rocket, plasma, scatter or BFG-inspired fictional visual models; edit dimensions, barrels, ribs, colors. Import GLB/OBJ, orbit or FPS preview, export GLB or send to one of three existing FPS slots. FPS transform uses camera-local meters, degrees, uniform scale; forward is -Z. Save recipe JSON for procedural geometry only. Project JSON embeds assigned weapon GLBs. Existing gameplay remains unchanged. Browser integration not tested; OBJ MTL, muzzle markers, animation and shared asset registry not implemented.

## v0.8.12 Modular Parts Editor
Weapon Studio presets become editable parts. Select a part in the list, edit its name, size, local position, Euler rotation, color and emission. Add box, tube, sphere or cone; duplicate, mirror X or delete. Recipe v2 stores parts; legacy recipes regenerate presets. Global geometry/color controls regenerate and discard manual edits. Imported GLB/OBJ remain whole models; export them as GLB. Browser integration not tested.

## v0.8.13 / Direct Modeling
Select procedural parts by clicking in Orbit view. W/E/R select move/rotate/scale. Snap enables translation grid (meters), 15-degree rotation and 0.05 scale increments. Ctrl+Z / Ctrl+Shift+Z or Ctrl+Y undo/redo part edits. History is session-local (100 snapshots), cleared on import/load. Imported meshes remain non-editable. Browser integration not verified.

## v0.8.14 — Hard Surface Generator
In Weapon Studio > Parts select bevel, panel, vent or ribs and Add part. Edit Size XYZ, position, rotation, color and emission as before. Bevel fraction is 0.01–0.24; Detail count is an integer 2–20. Vent/ribs are merged raised strips on a backing, not boolean cutouts. Recipe v2 remains compatible; new optional fields bevel/count are preserved. Export GLB and Send to Q3Lab use the existing path. Node parameter and regression tests pass; actual Three.js geometry rendering/export and browser interaction not tested.

## v0.8.15 / Architectural Detailing Studio
Open DETAILING STUDIO from Q3Lab. Nine architectural patterns, dimensions, joints, seeded variation, colors, wall/floor orientation, recipe JSON and GLB export. Import the exported GLB through the existing level or visual asset workflow. Polygonal masonry is a chamfered staggered block approximation; pyramid and white stone are stylistic presets, not archaeological reconstructions. Browser and GLB round trip not tested.

## v0.8.16 — Advanced Polygonal Masonry
Polygon style now uses seeded weighted power cells clipped to the rectangular surface, with half-joint edge inset and a closed faceted relief mesh. `masonry.mjs` is pure JS; `architecture-studio.js` builds the mesh. New recipe fields: sizeVariation, irregularity, bevel, convexity, relief (0–1); old recipes use defaults. Unit width/height control approximate density; maximum 1200 sites (quadratic clipping). Other patterns unchanged. Tests: `node tests/masonry-test.mjs`, `node tests/architecture-test.mjs`. Browser and GLB roundtrip not verified. Straight convex shared boundaries only; curved shared edges, cell merging, erosion and surface noise remain future work. Character Studio remains deferred.

## v0.8.17 / Organic Masonry & Weathering
Detailing Studio polygon preset adds Organic (coordinate warp), Merge (attempt convex adjacent unions), Weathering (front edge chips), Roughness (front ring height noise). All values 0–1, saved in Recipe v1. New polygon presets enable these; old recipes default to zero. Export GLB as before. Warp is sampled per edge, so curved seams are approximate, especially after merging or inset; no true erosion simulation. Browser and GLB roundtrip not tested.

## v0.8.18 — Exact Shared Edges
Canonical shared edge samples before joint offset; concave polygon unions via directed edge cancellation; triangulated caps. Existing recipe fields retained. Joint offsets are approximate at acute corners; bevel appearance is simplified and convexity is per triangle. Browser/GLB verification pending.

### v0.8.19 Classical Masonry
Detailing Studio: silicate, rustic and ceramic presets; seven bond layouts, bevels, depth variation, raised ceramic ribs and flush/recessed mortar. Existing recipes use defaults for new fields. Flat walls only; no true cavities, herringbone, openings or corner bonding. Browser/GLB export not tested.

## v0.8.20
Detailing Studio: Brick Weathering controls, deterministic geometric relief, edge wear and pores. Rustic preset enables effects. Reduce faceResolution for large walls. See LLM_CONTEXT.md.

## v0.8.21 - Corner Bonding & Openings
Detailing Studio / Construction: single or L-shaped classical walls, alternating corner ownership by course, rectangular window or door, visual lintel. Dimensions in meters. Export and recipe use existing controls. Prototype: corner bricks are clipped rather than full structural bonds; no structural analysis. Browser and GLB export not tested.

0.8.22: Cathedral Studio, four portal presets, meter dimensions, GLB and recipe export.

## v0.8.23
Cathedral Studio > Profile & Ornament: continuous swept mouldings, twisted jamb trim and radial rosettes. JSON and GLB use existing export workflow. See LLM_CONTEXT.md.

### v0.8.24
Cathedral Studio: select `brick` for a red brick facade, turned pale columns and colored floral arch motifs. Prototype; facade edge uses whole-brick omission, no door or mortar yet.

## v0.8.25 Architectural Assembly Studio
Open ASSEMBLY STUDIO from the main toolbar. Add independent wall, arch, column, trim, block and door components; select in the list, edit parameters and transforms, duplicate or delete. Recipe JSON preserves instances; GLB exports visible geometry. Example is a modular entrance study. Units: meters, degrees, dimensionless scale.

### v0.8.26 / Architectural Snap & Sockets
In Assembly Studio select a child, open 06 / SOCKETS, choose its local socket, parent component and target socket, then Attach. Detach preserves the current position. Changes to parent geometry or transforms propagate through chains. Position-only constraints; one parent per child. Red markers indicate selected component, green other visible components. Save Recipe to retain links.

## v0.8.27
MAP SKETCH: top-view drawing, grass, roads, box/ellipsoid surface prototype, Recipe and GLB. See LLM_CONTEXT.md for limitations.

### v0.8.28 Universal Brush Editor
Open MAP SKETCH. Choose box, sphere, cylinder, cone, wedge or plane, set grid and height, drag in TOP. Select a brush and edit dimensions/position/yaw in the inspector, then Apply transform. Undo/Redo and Duplicate are available. Grass and road tools remain available. Collision is metadata only in this editor.

## v0.8.29
MAP SKETCH: default 3D, Space cycles views, Shift+Space toggles four views. See LLM_CONTEXT.md.

## v0.8.30
Face / edge / vertex bounds handles in MAP SKETCH. Select a brush and drag orange handles. Escape cancels.

## v0.8.31
Map Sketch: independent procedural face recipes, select face in inspector and Apply surface.

## v0.8.32
Roof profiles and parallel named state nodes; see LLM_CONTEXT.md.

### v0.8.33 Roof Structure
In MAP SKETCH select a Box, open ROOF STRUCTURE, choose shed/gable/mansard, cover, pitch and overhang, then Apply roof. The roof follows brush dimensions and rotation. Recipe JSON retains parameters; GLB exports generated meshes. Rectangular footprints only; no ridge caps or gable infill yet.

## v0.8.34
Advanced roof prototypes and open timber mode in MAP SKETCH. See LLM_CONTEXT.md for limitations.
