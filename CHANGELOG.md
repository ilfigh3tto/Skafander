# Changelog

All notable changes to Skafander. Dates are year-month-day.

## [0.3.3] - 2027-01-01

A small patch for five things that could ruin your evening.

### Fixed
- **With Physics Mod installed you could never leave Earth.** The countdown ran, and the ship turned back every time; and no other ship ever flew by. Now you jump, and the sky has company.
- **With a shader pack on, the first space station was a tangle of sheets as big as the sky.** Now you see the station.
- **With Tectonic installed, a world with a ship in it closed as soon as you came back to it.** Now it opens.
- **Landing could close the game, or keep it from ever closing.** It happened to ships with an arm made only of machines: an engine alone on a hinge, for instance. Now they land like all the others.
- **A ship left hanging in the air stays where you left it.** Fly far away and come back: it could fall a hundred blocks while nobody was looking, or shoot off into the sky.

## [0.3.2] - 2027-01-01

A small patch: your ship stays with you when you jump, and Skafander gets along with the other mods you have.

### Fixed
- **Your ship no longer vanishes when you jump.** As soon as the countdown began the whole hull could disappear, leaving you and the engine flames alone in the dark until the other side. Now it is there
  from the countdown to the way out, from the cockpit and from outside.
- **Halfway through the rift the view stays where it was.** For almost a second, anyone flying from outside used to end up inside the cabin, and the other way around.
- The hole in space opens around your ship. It no longer covers it as you go in and out.

### Together with other mods
We played with twenty-four of the most popular ones at once: Embeddium, Oculus with shaders, Create, Eureka, JEI, Jade, Xaero's maps and more.
- **`M` opens the route map again, and `B` your wrist computer.** With Xaero's maps installed you got their screens instead, and from the pilot's seat you could no longer jump. At the controls, and with the suit on,
  our keys now come first.
- **With Radium or Canary installed (Lithium for Forge) the game closed as soon as you opened a world.** They clash with Valkyrien Skies over how villagers look for a bed, and with us over one more thing. Skafander now
  asks them to switch off just that piece, and you can keep them.
- At the controls Jade no longer writes the name of the glass over the line that tells you where to go, and our gauges start below the minimap.

## [0.3.1] - 2026-12-31

A small patch: the game no longer closes on you at an open hatch.

### Fixed
- **The game could close while you stood right in the frame of an open hatch**, or exactly where a hull block was missing: walking into Zero Stop, for instance. It no longer does. We now check every door and every
  hull block of every ship in the mod.
- **Wings left behind in the sky.** When a passing ship went home with nobody around to see it, its wings and hatches could stay up there for good. Now the whole ship leaves.
- A ship taken away twice in the same instant could close the world. It can't any more.

### Lighter
- The sign on your first ship used to glow, and the game drew it nine times over: on the PC we measured, an eighth of all the drawing. Now it is black ink on pale wood. Worlds you already have get the new one the next
  time you walk up to the ship.

## [0.3.0] - 2026-12-31

Stolen Wings: a ship of your own in the first minute, a sky full of people, and a crack in space to fall through.

### Fly where you look
- **The ship follows your crosshair**, in every direction. Look up and the nose goes up; keep pulling and it goes all the way over. Point it straight at the sky, press `W`, and the engines in the back take
  you up like a rocket.
- The white ring is where you want to go, the orange wings are where the nose is right now. When they meet they lock together and turn green. The arc around them is always on the side of the ground.
- Ships lean into their turns, slow down in time and stop exactly on your mark. A small craft snaps around in under a second; a big one takes its time.
- `Q` and `E` roll for as long as you hold them. Near a planet the ship levels itself afterwards; in space, and with `G`, it stays the way you put it.
- Hold `Alt` to look around while the ship keeps its course. Let go and your eyes glide back to the front.
- **The figures on a double tap are one smooth gesture now**: they build up speed, hold it and ease out, wings and all, even when the server falls behind. From outside, the camera swings around the ship
  while it turns back over your head.
- Flying from outside with `F5`? The wheel brings the camera closer or farther, and the game remembers.
- `A` and `D` slide sideways, `S` brakes and then backs up slowly, which makes parking a lot easier. Close to the ground the ship keeps itself flat, ready to land.
- The view turns at every frame instead of twenty times a second, so it is smooth even in the heaviest ship. From outside you watch the ship bank, roll and loop in front of you.
- **Flames look like flames in daylight too**: blue at the nozzle, orange along the jet, soft at the edges. Against a bright sky they used to turn into plain white tubes. Same for the suit's jets,
  plasma shots and missiles.
- **In space, dust drifts past the glass.** It stands still and you fly through it, so you feel how fast you are going and see where you are really heading, even with the nose turned another way.
- Prefer keys only? Press `R`. The game remembers.

### Your first ship
- A new world gives you one, and one to every friend who joins, each with a suit in the barrel by the door and a name on the sign. Follow the column of light (an arrow points the way when trees hide it), sit down, hold Space: the ship lifts off by itself, with the cables already in place. Hold C and it puts itself down again.
- White arrows on the landing pad lead to the door, and every sliding door now has a frame of light around it.
- No crafting required to fly. Building your own is still there for whoever wants it.
- There is a pilot's suit in the barrel next to it, and the ship already has a navigation console and a full tank: enough to go and see another world.
- Put the suit's pack on and its keys show up on the side for a few seconds.
- **Wondering what comes next?** Eight-and-a-Half tells you on the radio, once: a minute into your first flight, and again when you are in space with fuel enough for another world.
- **One line at the top always says what to do next**, and stays there until it's done: climb, stop for the first coffee, take the parcel, open the chart. Fly past Zero Stop and Ombretta calls you
  back on the radio.
- **Marks show you the way**: to the first coffee at Zero Stop, to Cardo when you look down from orbit, and to whoever is waiting for the parcel in your pocket, with an arrow for the street above
  or below. No more reading coordinates off a label. The cross on Eight-and-a-Half's map shows up in the real sky too.
- Found a Beacon shard? Sit down, and your navigation console tells you what it wants with it.
- The first time you reach Brina you come out right inside the aurora, facing the spot where all its curtains meet. A mark shows where the village is, far below.
- **Out of plasma?** The route chart says where to buy some on the world you are on, a mark leads you there, and the cell itself tells you where it goes. The chart counts the tank of a parked ship too.
- **The story always points at its next step**: whoever you should talk to next has a mark over their head, even two streets up, even if they only come out at night. Rather find your own way? Turn
  `marks` off in `skafander-guida.toml`.

### Small ships with moving parts
- Eight new small craft, each with its own shape: from the Petardo, a rocket with a seat on it, to the Paguro with its loading ramp.
- Wings swing open and shut with `F`, and it matters: open they turn, shut they run. Canopies and ramps open with `O`, and you climb in like a person, not through a wall.
- **The little hatch on the side is a door handle.** Click it and the canopy opens, click again and you are in the seat. Get up after landing and you step down right in front of it, instead of
  climbing over the wings. It works on the ships you build too: brush a Hull Detail until it becomes a hatch and put it next to the cockpit.
- The older ships have been redrawn from scratch, sealed tight and with a proper inside. The Balena has twice the engines and three times the gyroscopes: still the heaviest thing in the sky, but it goes
  where you look. You can walk into its hangar from the ground, too.

### The hangars of Cardo
- **Buy**: pick a ship from the list, look at it full size as a hologram, choose the colour and watch the printer build it in front of you.
- **Steal**: the ships parked next door can be forced. If nobody is looking, it is yours. If somebody is, two patrol ships come after you with a tractor beam: snap it with a double tap on Q or E,
  put a rock in between, or pay the fine.
- **Repaint**: one coat all over, and nobody recognises your ship any more. Dyes work directly on the hull too.

### The Granpavese
- A carrier in orbit above Ruggine, a hundred and forty blocks long, with a hangar running straight through. The two gates are force fields: fly in through one, out through the other, and breathe inside.
- The first time a ship of yours comes out of the rift over Ruggine, the Granpavese is right there in front of you, gate open.
- A flight deck with three pads, a mess with a glass wall on the planet, bunks, a workshop, a bridge, and a crew with opinions. You can see it from the streets of Cardo.
- Service ships come and go: they settle on a pad, wait, and leave again. Two small ones are moored in the hangar, and they can be stolen under the bridge's nose.
- **Make yourself at home**: you can build aboard, here and at Zero Stop. Put down a barrel, a bookshelf, a projector, whatever you like, and take it back when you want. Only landing pads, gates, doors and
  the places where people stand stay clear, and the station itself cannot be broken.

### Faster
- **The rift**: hold the course to another world for five seconds and space cracks open in front of you. The ship falls in, and you come out on the other side.
- **The run**: hold the sprint key for three seconds and fly between planets yourself, with the stars stretched into lines. Let go and you are back to normal speed.

### A sky with people in it
- Couriers and private pilots fly between the pads, stop, and leave again. They say hello. Shoot one and it shoots back.
- Shuttles, taxis and cargo drones follow their own lanes through the gorge of Cardo. The shuttle has stops, with a shelter and a countdown: get on, look out, get off somewhere else.
- Rakers gangs claim a piece of sky as theirs: they count first. Leave, or stay and take it from them.

### The wrist computer
- Press `B` and look at your right wrist: the cover of the suit's wrist computer flips open and a small screen lights up on it. One big icon in the middle, and one or two words below it.
- It comes up on your right, turned towards your eyes: the middle of the view and the crosshair stay free.
- `Ctrl` and the mouse wheel turn through it, `Ctrl` and a click on the wheel chooses. Your other hand really does it, and everybody around you sees that.
- **Your ships have names.** Call them from the wrist, one by one, or ask where they are and follow the mark in your visor. The suit remembers twelve.
- **A small hologram of the ship floats above the screen**, made from its real blocks in its real colours: you know which one you are calling without reading its name.
- **A parked ship hears the radio too.** It wakes up, lifts off by itself if there is room above it, and comes. When it gets to you it opens its door, and shuts it behind you once you sit down.
- **Fly it from where you stand.** Take the controls from the wrist and the ship goes where you look, with the keys you already know. Let go and it stops. Whoever sits down in the seat is in
  charge at once. The hologram tilts and turns with the real one.
- **See through its eyes**: a camera behind the ship, while you stay where you are.
- Open and close its hatches from outside, before you even get there.
- Holding `B` still calls the last ship you flew, no menu involved.

### A ship of your own mind
- **She stays where you leave her.** Get up in the middle of a run and she stops right there, turned the way she was. Push her and she comes back to her spot. With somebody standing aboard she levels out gently first.
- **«Defend me»**, on the wrist computer. If something comes after you, your ship wakes up, turns her nose, puts herself in between, fires a warning in front of its feet and then the real thing. She never shoots a
  friend, and never through you. No guns? She stands over you and her engines blow them away.
- **If you are badly hurt she comes to get you**: she turns her back, lowers the ramp right in front of you, shuts it behind you and flies you out. When it is over she goes once around you, to see how you are.
- «Follow me», and she goes where you go, like a dog that floats. Leave her alone and every now and then she looks at you, or at what you are looking at.
- **Her rules are yours.** Who may fly her: anybody, friends, only you. Doors locked or not. Whether she talks. Whether her fire breaks blocks. Friends are the people you have flown with.

### Airtight
- **In space you breathe inside a closed ship, and only there.** A missing block is a hole: the air rushes out and takes with it whatever is loose, apples and you included. Crouch, or switch on the magnetic boots, and
  hold on.
- An alarm sounds, the hole is marked, and a white jet shows it from outside. Put a block in it, any solid block, and the ship makes new air in a few seconds.
- The first click on the core tells you whether the ship is airtight, and shows you where it is not, before you leave.
- Doors close by themselves when you travel. In space the ship asks twice before she opens one on somebody without a suit.

### Lights on
- **`I` is the master switch.** Your hand lets go of the stick, reaches for the small orange lever under the screens and throws it. *Clack*, a rising hum, and the lights run through the ship away from you, a few of them
  blinking twice before they make up their mind. Screens and holograms wake up last.
- In flight it takes the engines with it: everything goes quiet, and down you go until you throw it back. In the dark, two amber dots tell you where the lever is.
- On the ground the engines are silent anyway, and the lights stay as you left them. Take off in the dark and she wakes up by herself. So does a ship you call on the radio.
- **Two hard hits in a row and the power drops**: lights tremble, screens go black for a moment. If the core fails it is a blackout, until it starts again.

### The tether
- Press `G`: a hook flies from your belt and bites the hull you are looking at, up to 32 blocks away. The line floats, sways, goes taut, and takes you with it when the ship leaves.
- Hold `G` to be reeled home. `Ctrl` and the wheel pay out or take in line. Press `G` again to let go.
- It works with a dead battery, because that is when you need it.
- Hang from a flying ship and your whole body swings with it, one fist on the line.

### Outside without a suit
- **Space is out to get you.** Your breath leaves in one puff of ice and the bubbles run down: ten seconds. Frost grows over your eyes in little ferns, over your hand and your body too. Colours fade, your sight
  narrows with every heartbeat, your eyes close. In twenty seconds it is over.
- Get back in time and the frost melts and runs down the glass, drop by drop.
- Wearing a pack but not the suit? The game tells you which key will save you.

### Your own way
- The first coffee at Zero Stop comes with a question: the story, just jobs, or neither. You can change your mind whenever you like, and nothing in the game is locked behind the story.

### The radio
- Press `N` at the controls, or pick it on the wrist computer, and the ship's radio comes on. Everybody aboard hears the same thing. It is off until you want it.
- Four stations, all of them real recordings: the bar at Zero Stop plays ragtime, the tavern in Cardo plays Caruso off records from 1904 and 1916, an orchestra plays through the night, and
  the last one is the sky itself: lightning from the far side of the planet, whistling down. On Brina it is the song of the aurora.
- The stations go on whether you listen or not. Far from Zero Stop its music drowns in static. Walk into the bar, and the song you had on in the cockpit is still playing on the counter.

### Building
- Holograms: put any item on the projector and it floats above it in light. Dye it, resize it, take it aboard.
- Cladding that joins into one surface, in brass, walnut and padded, and hull panels that do the same.
- Awnings join up: put a few in a row, and the ones in the middle lie flat. That's a cloth roof, and Cardo's market has them on every stall.
- Fewer blocks to look through: colours are now dyes, and the creative menu has two tabs. Vanilla blocks and blocks from other mods work on ships.
- **The rotary joint has a dial.** Right click it with empty hands and drag the pointer around: a small copy of your own hatch, tail or wing bends as you turn it, and shows what the key is going to do. It can come
  back when you let go, work like a switch, or stay where you leave it; slow, normal or fast; with the key you like. Redstone moves it too.

### In the cockpit
- A small hologram of your own ship stands next to the dashboard. The wings are where they really are, and whatever gets shot off turns red.
- The run counts down with three rings that turn, close in and lock.
- The screen in the middle of the dashboard is a little window with sky and ground: all sky when you climb straight up, all ground in a dive.
- The stick leans the moment you move the mouse. Watch your own hand.
- **Two hands, always.** When you take off with the suit, or look at your wrist, the arm you already see is the one that moves. For a moment there used to be four of them.
- Messages have a dark plate behind them, so they can be read against any sky.

### Lighter on the PC
- People, planets and stars: only the sides facing you, and the piece of sky in front of you, are worked out at every frame. The carrier seen from far away costs nothing once it is ready.
- With *Fast* graphics there are fewer shuttles in the gorge and the run loses its lens, which was most of what it cost.
- Holograms prepare themselves on a thread of their own.
- Every ship kept 841 empty chunks ready around its blocks, counted them twenty times a second and wrote them to disk when it left. Now it keeps 25.
- Around every ship more than a thousand empty pieces were getting ready to be drawn, and some stayed in memory after the ship was gone. After twenty minutes next to the carrier that was
  1.5 GB of nothing. Now the empty ones are simply skipped.
- Shuttles, taxis and barges live in the video card: at every frame the processor only says where they are.
- On a slow PC the ship waits for you: it does not leave while you are still loading.
- Couriers, patrols and pirates used to stop the game for a second or two when they appeared. The place where their ship is put together is now made ready eight seconds before.
- **On a busy PC ships no longer fly in slow motion.** With other programs running, their physics went at a third of its speed; now it keeps its pace, and the first lift-off takes a second and a half
  instead of seven. If the world stops for a moment, your ship waits for it instead of flying on by itself.
- Racing over new land, or meeting a bee, no longer stops the game while the ground is being made.

### Lessons
- Hold `W` over the new things too: cladding, ramps and canopies, the projector, the wrist computer and the tether. Every colour of a plate opens the lesson of its shape.

### Fixed
- With the suit on, a jump aboard a station or a parked ship was cut short: the magnetic boots pulled you down as soon as you slowed. Now you jump exactly as you do on the ground.
- Blocks you placed on the Granpavese or at Zero Stop vanished, and in survival they looked lost for good.
- In a new world, a few seconds after starting, ships further than 128 blocks away used to freeze in place. They keep flying now, up to 256.
- Coming close to Zero Stop, or loading a world you saved next to it, no longer holds every ship still for a few seconds.
- A ship put together right in front of you could have a slice missing until you walked away and came back. It was all there, only not drawn.
- Halfway through a jump the screen went black for a moment, and the cockpit with it.
- At a space station the pad pulls your ship onto its clamp from up to seven blocks away. You had to stop within two and a half, floating, by eye.
- A single branch under a wing was enough for "no room to land here". Leaves, flowers and snow give way now; a hedge you planted does not.
- After a jump the ship kept going while a slower computer was still loading the new world, and you could find yourself a mile away. Now a ship waits for its pilot. If the connection drops, too.
- Getting up from the seat of a landed ship could leave you stuck between the cushion and the backrest.
- The inside of an open sliding door no longer flickers: the blades now slide into a slot in the frame.
- No more dust storm warnings from orbit.

### Look and sound
- Engine flames redrawn: blue at the root, standing shock diamonds inside, threads of plasma around, and a flare when you look straight into them.
- **Engines stir whatever is under them.** Hover low over the sea and rings of foam spread out from the nozzles; race across it and you drag a wake of spray behind you. Over land it is dust,
  in the colour of the ground: yellow from sand, white from snow, blades of grass from a meadow. The closer you are and the harder you push, the more of it.
- New sounds everywhere there was none: the rift, the run, the chase, the gorge and its shuttles, wings, canopies, the wrist computer and the tether.

## [0.2.0] - unreleased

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

### Fixed
- A big ship on a slow computer could lose its cables when the world loaded: the seat gave up on every device that was not there yet. Now it waits for the rest of the ship.
- With Embeddium, glass and anything you see through disappeared in space.
- With Chunk Builder set to *Fully Blocking* in Video Settings the game crashed. It is a bug of Valkyrien Skies 2.4.11, and it no longer happens with Skafander installed.
- From the pilot's seat the windshield hid what was behind it: shots, trails, plasma, the fire of re-entry, and even clouds, rain and smoke. Now you see them through the glass, and only
  the frame covers them.
- With Fabulous graphics the sea disappeared for a while on the way up to space.
- Whoever sat down next to the pilot could end up with the controls. Now the one who is flying keeps them.
- Close a world with a ship docked, open it again, and the clamp no longer let go: a second invisible lock had grown next to the first, and one more at every visit. Rotary Joints did the same.
  Worlds where it already happened mend themselves as soon as the ship loads, even if you broke the clamp trying to get free.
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
