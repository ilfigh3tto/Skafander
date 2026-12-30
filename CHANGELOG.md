# Changelog

All notable changes to Skafander. Dates are year-month-day.

## [0.2.0] - 2026-12-30

The Beacon Routes: somewhere to go, somebody to meet, somebody to run from, and a light to turn back on.

### The story
- Seven chapters, kept as advancements: a last coffee, a first parcel, small print, a race in the dark, pirates to rob, something the Nemi remember, and a Beacon.
- Your call: with the first coffee Ombretta asks what you came for. The story, jobs only, or nothing at all. Change your mind with her or from the manual whenever you like: nothing you did is lost,
  and those who skip the story can still buy what a Beacon needs.
- People ask, answer and send you on according to what you have done. Nothing is on a timer and nothing locks you out: with pirates turned off, a smuggler sells what you would have had to steal.
- Put a heart grown on Brina and a lens made in Cardo in the cradle at the top of a Beacon and it lights up, for everyone and for good. Jumps from and to that world cost half the plasma,
  the light crosses half the sky, and you can see it from the city.

### Zero Stop
- A service station in orbit above your world, 1,200 blocks up. It is there in worlds you already have too: look up at night, or use a spyglass.
- Eight pads with docking clamps. Green lights mean free, and a ship parked there cannot be damaged or taken. Call yours from the station and it parks itself.
- Plasma pumps: park, click, pay in chips, and the plasma finds its own way to your tanks.
- Ombretta's diner, where the broth floats and every dish helps a pilot. A capsule hotel: take a bunk and that is where you wake up if things go badly.
- Shops, a job board, thirteen people with opinions, and a lounge with a view of the whole planet.
- Coffee machine, broth pot, bunk, counter, stools, tables and pump can be crafted for your own ship.

### Routes
- Navigation Console: open the chart with `M`, pick a world, and the ship jumps with everyone and everything aboard, docked ships included. No loading screen.
- The jump burns plasma, kept in tanks. Flying around stays free.

### Ruggine
- A red planet with lighter gravity: dunes, mesas, canyons, salt flats and scrap fields, with wrecks to pick through.
- Cardo, a city wedged into a canyon, with eight landing pads, bridges, neon signs and a market at the bottom.
- Three great halls dug into the rock halfway up the gorge, open on the void: big enough to fly a ship into.
- Dust storms that you see coming from far away.
- A Beacon: a black tower 240 blocks tall that wakes up when you come close. There is more to it than the front door.

### Brina
- A second planet, all ice: frozen sea, spires, glaciers, caves of crystals that sing when you touch them, a ring across the sky.
- An aurora that never goes out, made of real curtains: follow it to where it narrows, or fly through it.
- Sottovoce, a village of the Nemi carved around a well of ice, with shops, a crystal garden and a choir.
- A Beacon that fell like a needle, with an eye a ship can fly through and a door that opens to a tune.
- Nobody remembers the way there. The route has to be found.

### The Cardo Run
- After dark, on pad 3, Bice Contagiri runs a race the Consortium has forbidden: three laps and thirteen rings through the gorge, inside a wrecked freighter, under the bridges and over the roofs.
- Three rivals who press the same keys you do, make mistakes and hold grudges. Fly your own ship or borrow one.
- Chips for the first three, a cup for your first win, and best times kept with the world.
- The story only asks you to reach the podium. Lose twice and the other three ease off a little, until you make it.

### People
- Tarsi, Nemi and humans who talk, trade and remember how you treated their friends. Everyone has a first name and a surname.
- Cardo has shoppers: they stroll from stall to stall, stop to look, haggle, and step aside when you are in the way.
- Credit chips, prices that move with your reputation, and boards with new jobs every day.

### Pirates
- The Rakers fly real ships with the same controls as you. They chase, dodge, run when it goes badly, and give up.
- Board a ship that surrendered, empty its hold, or put a new core in it and keep it.
- Radar and enemy markers on the pilot's display.

### The Consortium
- Patrols with two ships of their own, the Lama and the Esattore. If your reputation is bad they call you on the radio and ask for a toll. They only shoot at those who run.

### The pilot's display
- Half the size and out of the way: speed and altitude sit right next to a small horizon, weight and engines moved to the bottom, where the hotbar would be, and the altitude bands to the
  right edge. The dashboard in front of you is no longer covered, and the sight fades away when you look down at it.

### Paint
- Hull plates and wedges in midnight blue, teal and cherry, numbered plates and six hand-painted panels.

### Sound
- Every sound is a real recording now: markets, winds, engines, metal, voices. All of them public domain, each one listed with its source in `docs/SUONI_FONTI.md`.
- You hear ships before you see them. Big and small engines have different voices, the pitch drops as a ship goes by, and the roar comes from where it was a moment ago. In the cabin it is a low
  rumble; in space, only what reaches you through your own hull.
- Cardo is full of people: the murmur of the market comes from whoever is really around you, goes dull behind a wall and thins out at night. Every land has its own wind, which fades into the next
  as you walk and drops when you find shelter.
- Blocks sound like what they are made of: sheet metal, grating, scrap, glass, crystal, plaster, salt, ice. Canyons and caves echo.
- People, ships and places have their own volume in `skafander-suoni-client.toml`.

### Lighter on the PC
- Every ship kept 841 empty chunks ready around its blocks, counted them twenty times a second and wrote them to disk when it left: about three megabytes a ship. Now it keeps 25 or so, and a ship
  adds a tenth of a megabyte to your world.
- Only the parts of a ship that have something in them are looked at when it is drawn, and small machinery is skipped from where nobody could tell.
- Measured with twelve ships in view, same scene, same PC: from 30 to 58 frames a second on normal graphics, from 46 to 95 on low. When those twelve ships left, the game used to freeze for
  sixteen seconds. Now it is half a second.

### Fixed
- A big ship on a slow computer could lose its cables when the world loaded: the seat gave up on every device that was not there yet. Now it waits for the rest of the ship.
- With Embeddium, glass and anything you see through disappeared in space.
- Watching a very big ship appear, you could be left with a sixteen-block hole in its hull: the blocks were there, but nobody drew them.
- Standing up from a seat with the ship on the ground left you stuck inside it, between the cushion and the backrest. Now you end up on your feet beside it, or outside if the cockpit is too tight
  to stand in, like the Vespa's. The same goes for passenger seats and diner stools.
- You could see the seat of a closed cockpit through its glass, but clicking did nothing: the glass got in the way. Now the click goes through and you climb in, whatever glass you built it with.
  Sneak, or hold a block, to build on the glass.
- With Chunk Builder set to *Fully Blocking* in Video Settings the game crashed. It is a bug of Valkyrien Skies 2.4.11, and it no longer happens with Skafander installed.
- From the pilot's seat the windshield hid what was behind it: shots, trails, plasma, the fire of re-entry, and even clouds, rain and smoke. Now you see them through the glass, and only
  the frame covers them.
- With Fabulous graphics the sea disappeared for a while on the way up to space.
- Whoever sat down next to the pilot could end up with the controls. Now the one who is flying keeps them.
- Close a world with a ship docked, open it again, and the clamp no longer let go: a second invisible lock had grown next to the first, and one more at every visit. Rotary Joints did the same.
  Worlds where it already happened mend themselves as soon as the ship loads, even if you broke the clamp trying to get free.
- Every jump left the planet you came from in memory: after a few worlds the game was carrying all of them, and on a small PC it slowed
  down until it stopped. Valkyrien Skies 2.4.11 never let go of them. Now the worlds you leave are let go.
- Shader packs kept painting their own sky, fog and clouds over space. BSL, Complementary and Photon now show the same stars, moon and planet you see without them, all the way up.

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
