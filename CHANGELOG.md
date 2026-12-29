# Changelog

All notable changes to Skafander. Dates are year-month-day.

## [0.1.1] - 2026-12-29

### Fixed
- Cannons and missiles did nothing above 320 blocks: every shot went out as soon as it left the barrel. Now they hit ships and creatures in space too.
- With shader packs, flames, trails, plasma and the launch hologram could turn black or break into triangles, and the moon and planets were green.
  They now look right with BSL, Complementary and Photon. In space use BSL or Complementary: Photon paints its own blue sky at any height.

## [0.1.0] - 2026-12-29

The first version: build a ship, wire it, fly it from the inside, take it to space.

### Ships
- Any build becomes a ship: click the Ship Core once to see what will take off, click again to launch it.
- And back again: stop near the ground, click the core twice, and the ship settles onto the grid and becomes blocks.
- Physics by Valkyrien Skies: mass, balance and thrust come from the blocks you used.
- Link Tool: click the Pilot Seat, then engines, joints, clamps, weapons and switches. Each one picks a sensible key by itself; sneak and click to change it.
- Thrusters, ion thrusters, antigravity cores and gyroscopes, each with its own job.
- Rotary Joints: swivel wings, tilt engines, build arms that move while you fly.
- Docking Clamps: lock a small ship to a bigger one, and carry it along.
- A hull set to build with: plates, slopes, wedges, panels, slabs and stairs in several finishes, straight and sloped glass, frames, grilles, antennas and position lights.
- Four ready-made ships: Rondine, Vespa, Balena and Mulo.

### Flying
- Agility comes from the ship: a light one turns 180 degrees in a second and a half, a heavy one with a single gyroscope does not.
- Boost, acrobatic mode, barrel rolls, loops and half loops. The ship refuses a stunt it has no strength or room for.
- Autopilot: holds course, altitude and speed, climbs over the ground ahead, or follows the compass in your hand.
- Players, animals and items stay put aboard a moving ship: you can leave the seat and walk.
- Pilot's display with compass, artificial horizon, speed, altitude, load, warnings and the list of keys.
- The controls in the cockpit move with your hands, for you and for everyone watching.

### Weapons and dashboard
- Plasma Cannon and Missile Rack, with a sight, heat, reloading and lock-on.
- Six dashboard buttons for the Hull Light, Ship Relay, Sliding Hatch, Force Field Projector and Ship Horn.
- Passenger Seat.
- Server option to stop weapons from breaking blocks.

### Space
- Weight and air fade between 350 and 650 blocks up, with no loading screen.
- Stars, a sun with a disc, a large moon, two distant worlds, and the planet below drawn from your own world's seas and coasts.
- Aboard you breathe and keep your feet on the floor. Outside you need the suit.
- Re-entry glow, muffled sounds in the vacuum, an altitude scale and an advancement.

### Pilot suit
- Folds out of a backpack plate by plate, and folds back in.
- Three looks: white pilot, yellow engineer, black assault. Craft the backpack with a dye to change it.
- Flight with backpack thrusters, a battery that charges in the sun and next to your ship, magnetic boots.
- Helmet display, and a radio that calls your ship to you, however far you left it in the same dimension.

### Learning
- Hold `W` over any Skafander item in an inventory to open an animated lesson about it.
- Pilot's Manual, an item that collects every lesson. You get one when you first join.

### Commands
- `/skafander demo [ship]` builds a ready-made ship, `/skafander prova [ship]` also launches it, `/skafander kit` hands you the blocks.

### Known limits
- Paintings, item frames and armor stands do not come aboard when a build takes off.
- Animals and items aboard stay behind when you call the ship from very far away.
- The Chunk Builder video setting must not be *Fully Blocking*: it crashes the game with Valkyrien Skies 2.4.11.
