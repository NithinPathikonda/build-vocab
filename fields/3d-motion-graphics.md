# 3D, animation and motion

## 3D

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Mesh | Surface made of points and faces | "3D shape" | Generate a low-poly mesh of a tree.
Polygon count | Number of faces | "too heavy; too many triangles slows rendering" | Keep the character under 10,000 triangles.
Low-poly | Simple faceted style | "blocky 3D" | Make a low-poly island scene.
Topology | How faces are arranged | "bends weirdly; bad edge flow when animating" | Explain how to retopologize this for animation.
UV mapping | Flattening a surface for texture | "picture is stretched" | Fix the UV mapping on this box.
Texture | Image on a surface | "make it look like wood" | Apply a tiling wood texture.
Normal map | Fake surface detail through light | "bumps without more shape" | Add a normal map for brick depth.
PBR material | Physically based surface settings | "realistic metal; roughness and metalness settings" | Use a PBR material: metalness 1, roughness 0.3.
Shader | Program that draws surfaces | "cool effects; custom material effect like water or glow" | Write a water shader with waves and foam.
Rigging | Adding a skeleton | "make it move; add bones so a character can bend" | Describe a simple rig for this biped.
Keyframe | A set pose at a set time | "starts here ends there" | Animate with keyframes at 0, 0.5 and 1 second.
Inverse kinematics | Joints follow the hand or foot | "feet slide" | Use inverse kinematics to plant the feet.
Ray tracing | Simulating light paths | "real reflections" | Is ray tracing feasible here, or should reflections be faked?
Ambient occlusion | Soft shadow in corners | "looks flat" | Add subtle ambient occlusion.
Global illumination | Light bouncing around | "light looks fake" | Bake global illumination for this static room.
Three-point lighting | Key, fill and rim lights | "light it nicely" | Set up three-point lighting around the product.
LOD | Simpler models when far away | "slow with many trees; lower detail at a distance" | Add three LOD levels.
Draw call | One instruction to the graphics chip | "GPU is slow" | Reduce draw calls with instancing.
WebGL / Three.js | 3D in the browser | "3D website" | Build a Three.js product viewer with orbit controls.
Field of view | How wide the camera sees | "too zoomed in" | Set the field of view to 50 degrees.

## Motion

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Easing | How speed changes in a movement | "feels robotic; start or stop smoothly" | Use ease-out for things entering and ease-in for leaving.
Spring animation | Physics-like motion | "bouncy" | Use a spring with slight overshoot on the card.
Stagger | Items start one after another | "appear one by one; short delay between each item animating" | Stagger list items by 40ms.
Transition | Animated change between states | "smooth change" | Add a 200ms opacity transition.
Anticipation | Small move before the main one | "wind up; crouch before jumping" | Add anticipation before the jump.
Squash and stretch | Shape change showing weight | "cartoony" | Add squash and stretch to the ball.
Scroll-triggered animation | Motion started by scrolling | "appears when I scroll" | Fade sections in on scroll, once only.
Lottie | Vector animation as a small file | "animated icon" | Use a Lottie file for the success check.
Morphing | One shape becoming another | "turns into" | Morph the play icon into pause.
Reduced motion | Setting for people who avoid motion | "makes me dizzy" | Respect prefers-reduced-motion.
SVG | Scalable vector image | "logo gets blurry" | Make this icon as a clean SVG.
Particle system | Many small moving bits | "sparks and smoke; rain, fire or confetti effect" | Add a particle system for confetti.
linear() easing | Piecewise CSS curve enabling spring physics without JS loops | "bouncy spring feel in pure CSS" | Build the button spring curve using CSS linear() easing.
Follow-through and overlapping action | Secondary parts settling slightly after the main movement stops | "animations feel stiff when everything stops at once" | Use follow-through and overlapping action so status badges settle 50ms after the tile.
