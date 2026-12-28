# Gaming and game development

## Design

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Core loop | Actions the player repeats | "what you do in the game" | Define the core loop: explore, collect, upgrade, repeat.
Game mechanic | A rule or action in play | "how it plays" | Prototype one mechanic: a grappling hook.
Game feel (juice) | Feedback that makes actions satisfying | "feels boring; actions need more punch and feedback" | Add juice: screen shake, particles, hit pause and sound.
Difficulty curve | How challenge grows | "too hard too fast" | Smooth the difficulty curve over ten levels.
Balancing | Tuning so choices are fair | "that gun is too strong; make weapons and units fair" | Put weapon stats in a table and balance damage per second.
Player progression | How players grow | "leveling up" | Design progression with an XP curve to level 20.
Skill tree | Branching upgrades | "choose powers" | Create a skill tree with three branches.
Game economy | Flow of currency and items | "coins; where players earn and spend money" | Design the economy with sources and sinks to avoid inflation.
Loot table | Chances of each drop | "random rewards; probability chart for enemy drops" | Write a loot table with rarity weights.
Level design | Shaping spaces and challenges | "make the maps" | Design a level that teaches wall jumping without text.
GDD | Game design document | "write my game idea down" | Write a one-page GDD from this idea.
Vertical slice | One small part at full quality | "a demo; one finished level showing the final game" | Build a vertical slice: one level, one enemy, final art.
Greybox | Playable level in plain shapes | "test map; block out the level with simple cubes" | Greybox the level before making art.
Permadeath | Death is final | "lose everything" | Add permadeath with unlocks that carry over.

## Genres

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Roguelike | Runs with random levels and permadeath | "different every time" | Make a top-down roguelike with ten-minute runs.
Metroidvania | Explorable map opened by abilities | "come back later with a power" | Design a small Metroidvania map with three ability gates.
Platformer | Jumping between platforms | "like Mario" | Build a 2D platformer with tight jump controls.
Tower defense | Placing defenses against waves | "stop them reaching the end" | Build tower defense with four tower types.
Idle game | Progress continues by itself | "clicker" | Build an idle game with offline earnings.
Battle royale | Last one standing in a shrinking area | "like Fortnite" | List the systems a battle royale needs, and a tiny version.
Sandbox | Open play with player-made goals | "like Minecraft" | Build a small voxel sandbox.
Deckbuilder | Building a deck as you play | "card game" | Prototype a deckbuilder with 20 cards.

## Programming

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Game engine | Software that runs the game | "what do I make it in?" | Compare Godot, Unity and Unreal for a 2D solo project.
Game loop | Update and draw, every frame | "keeps running" | Write a game loop with a fixed timestep.
Delta time | Time since the last frame | "faster on some PCs" | Multiply movement by delta time.
Sprite sheet | Many frames in one image | "animation pictures" | Animate the walk from this sprite sheet.
Tilemap | Level made of repeated tiles | "blocks map" | Build the level with a tilemap and collisions.
Hitbox / hurtbox | Areas that deal and receive damage | "hits don't count" | Separate hitboxes and hurtboxes and draw them in debug mode.
Collision detection | Knowing when things touch | "walks through walls" | Fix collision detection so fast bullets don't tunnel.
Rigid body | Object moved by physics | "falls and bounces" | Make crates rigid bodies.
Raycast | Invisible line that detects hits | "what am I looking at" | Use a raycast for shooting.
Finite state machine | One state at a time with rules | "animations mixed up" | Control the player with a state machine: idle, run, jump, attack.
Pathfinding | Finding a route | "enemies get stuck" | Use A* pathfinding around obstacles.
Behavior tree | Structured AI decisions | "smarter enemies" | Write a behavior tree: patrol, chase, attack, flee.
Procedural generation | Content made by rules | "random maps" | Generate dungeons procedurally from a seed.
Object pooling | Reusing objects | "lags when shooting; recycle bullets instead of recreating them" | Pool the bullets.
Coyote time | Jump allowed just after leaving an edge | "it ate my jump; grace period after walking off a ledge" | Add 100ms of coyote time and jump buffering.
Hit pause (hitstop) | Brief freeze on impact | "hits feel weak" | Add 60ms of hit pause on heavy attacks.
HUD | On-screen info during play | "health bar and stuff" | Design a minimal HUD: health, ammo, objective.
Parallax | Layers moving at different speeds | "depth background; distant hills scroll slower" | Add a three-layer parallax background.
Tick rate | Server updates per second | "lag in online fights" | Choose a tick rate for a 10-player game.
Netcode | How multiplayer stays in sync | "make it online" | Use server-authoritative netcode with client prediction.
Client-side prediction | Showing your move before the server replies | "input delay; move instantly while waiting for server" | Add client-side prediction and reconciliation.
Matchmaking | Grouping players fairly | "find an opponent" | Build matchmaking by skill rating that widens over time.
Frame rate (FPS) | Frames drawn per second | "it's choppy" | Hold 60 FPS and find what misses the 16.6ms budget.

## Business and player terms

Term | What it means | What you might say without it | Say this to Claude
---|---|---|---
Free-to-play | Free with optional purchases | "free game that earns" | Design fair free-to-play with cosmetics only.
Pay-to-win | Paying gives power | "unfair" | Check the shop for pay-to-win items.
Battle pass | Seasonal reward track | "season rewards" | Plan a 30-tier battle pass.
LiveOps | Events and updates after launch | "keep it alive" | Plan three months of LiveOps.
Meta | The strongest current strategies | "what everyone uses" | How would this change shift the meta?
NPC | Character not run by a player | "villagers" | Write dialogue for an NPC shopkeeper.
AFK | Away from keyboard | "not playing" | Kick players who are AFK for five minutes.
Nerf / buff | Weaken / strengthen | "make it weaker" | Nerf the shotgun's range by 15%.
Early access | Selling before it's finished | "release it now" | Write an early access plan and roadmap.
