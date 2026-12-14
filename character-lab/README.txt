Run original start.bat, then open CHARACTER LAB or http://127.0.0.1:8081/character-lab/ . Internet needed for existing CDN dependencies. This is a hybrid prototype, not autonomous muscle-only locomotion: locked pelvis rotation, joint motors and root impulses assist movement; muscle impulses act across knee and arm joints. Weapon is a visual prop following forearms, not physical IK. Browser/WASM runtime has not been tested. Existing v0.8 source files are unchanged except index.html navigation button. To merge into newer version copy character-lab directory and open its URL directly.

v0.3: phase-based sagittal gait, two-link IK targets, contact telemetry, adjustable stride, clearance and assistance. Root drive and upright lock remain. Sideways/backwards movement is assisted, not directional foot planning. Browser physics not validated.

V0.9.2h: Stencil / UV projection. Load an image, click Place on model, click the selected surface, adjust U/V, width, height, rotation and opacity. Finish placement. Stencils are separate persistent layers. UV-space projection, not camera-space baking.

0.9.2i: Appearance Studio > Texture Atlas > Generate atlas. PNG and UV region JSON; no mesh export remapping yet.

v0.9.2k: Apply appearance, record motion, stop recording, choose atlas and sample FPS, then Export textured recording GLB in genome. Exports baked vertex morph animation, not skeletal rig; maximum 120 poses over entire recording. Weapon excluded. Texture upload guidance retained. Browser/Blender not tested.

0.9.2l: skeletal recording GLB, 13 segment-centered bones, first recorded pose bind, 1 or 2 influences per vertex. Existing morph export retained. Browser/Blender not tested.

 v0.9.2n: Joint-centered export rig. Enable Show export skeleton; edit local offsets and axes. Physical joint limits unchanged.
v0.9.2o: optional native hinge limits and soft spherical rotation constraints; settings saved in character JSON. Browser testing pending.

v0.9.3 Animation Studio: open from header. Separate tab, linked static preview in Lab, 2D schematic in editor, full-pose keys, linear/smooth/step, snap, drag, undo/redo, JSON, bake into existing recording (confirmation before replacement). 24/30/60 FPS, max 30 seconds and 1800 samples. No independent per-channel keys or root motion yet. Browser and Blender not tested.

v0.9.4: Animation Studio independent 11 scalar tracks, v1 JSON migration, graph key dragging, numeric cubic Bezier handles, v2 JSON and bake. Add full pose inserts all channels. Linked 3D segment preview uses actual static IK transforms from Lab; schematic fallback if disconnected. No textured skin in this viewport yet. Open from Lab and sync poses after changing body dimensions.

v0.9.5: Dope Sheet multi-select (Shift-click), group drag, shift seconds, copy/paste, mirrored paste, delete. Root X/Y/Z in metres (+/-20), yaw in degrees (+/-180). Insert root keys at playhead; graph supports root ranges. Clip JSON v3 migrates v1/v2. Root offsets applied to body pose in Lab preview and bake, not physical bodies or weapon. No ghost frames or foot locking yet. Browser integration not tested.

0.9.6: Motion Path XZ key dragging, sampled speed, solved ghost frames and limb paths. Open Animation Studio from Lab. Foot height is diagnostic only; no foot locking.

0.9.7: Animation Studio section 08 generates editable forward/run/backward clips and straight-Z target-space foot contact correction. No physical contact solver.

0.9.8: Directional locomotion panel 09. Drag velocity in XZ blend map, then Generate directional clip. Procedural speed blending, directional weights, root X/Z/yaw, idle. Uses existing planar leg IK: sideways travel turns the body, not true strafe. No live state machine. Existing clip restored by Undo.

0.9.9: Animation layers: 8 slots, upper/lower/head/root/all masks, override/additive, clip or pose source, project JSON, flatten. Base undo does not restore layer stack. Composite is sampled to 300 keys per affected channel.

v0.10.0 - Visual Node Editor (section 11 in Animation Studio)
Drag state titles, click OUT + then destination, edit transition in list.
First matching outgoing condition wins. Manual runtime inputs; in-place IK preview only.
Assign current composite copies the clip. Save graph separately as JSON.
Example Jump/Fall/Land/Crouch are placeholder poses, not physical simulation.
Texture recommendations: face/torso 1024x1024, other zones 512x512, PNG/JPG/WebP up to 2 MB; stencil transparent PNG 512x512.

0.10.1: Section 12 adds typed logic blocks, transition binding and parallel body graphs. Save logic and state graphs separately.

0.10.2 Logic workspace: drag node titles; click OUT then compatible IN; right-click IN disconnects. Scroll to pan, zoom slider, graph undo/redo (60 edits). Blue numeric and green boolean wires; false wires dim during simulation. JSON logic files retain positions. Existing state graphs remain separate. Browser interaction not tested.

0.10.3: Reusable logic module templates and inline Help Browser in section 12. Select nodes, capture, save/load, insert editable copies. External links must be reconnected. Not a nested executable subpatch yet.

v0.10.4: Collapse selected logic nodes into a live single-output Subpatch. External inputs become typed Inlet nodes. Double click header to edit, Back to return. Save graph includes nested bodies. Existing transition bindings to removed node IDs must be rebound. Internal live values are not displayed. Maximum evaluation nesting 8. Browser testing pending.

0.10.5: minimap, node comments, inlet labels, internal live signal trace, unified project save/load. Single outlet retained. Browser testing pending.

0.10.6: read-only Live Physics Bridge, see CHARACTER_LAB_GUIDE.md at archive root. Standalone start.bat uses port 8082.
