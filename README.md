# Small Matter

An interactive look at atoms and molecules. Heat, freeze and seal a drop of water, follow the steam into the open space, push it back together, fill the space with any molecule you have built, dissolve salt, see why oil will not mix, zoom from the drop to a molecule to an atom, and build molecules from single atoms.

Status: mockup 89 (January 2027). The main area is a playground for free play. The Classroom holds the periodic table, guided reactions and short experiments.

## Files

- `index.html`: the page and its styles
- `elements.js`: every element, the families they belong to, and how strongly each pair of atoms holds together. Start here to add an element
- `table.js`: the periodic table
- `sim.js`: the drop. Water, ions, ice, salt, oil, the lid, pressure, steam and the sliding lid
- `fluid.js`: turns any built molecule into something the space can be filled with
- `mix.js`: several kinds of molecule sharing the chamber, each melting and boiling at its own temperature
- `react.js`: reactions, worked out from measured bond strengths and heats of formation: burning, splitting and joining
- `places.js`: air pressure on Everest, Mars and elsewhere, and the melting and boiling points there
- `keep.js`: saving your work to a file on your own device and opening it again
- `build.js`: the build bench. Bonds, burning, and how atoms and electrons are drawn
- `see.js`: the "What's this?" cards, from rings to clouds to bonds
- `log.js`: the reaction collection: what you made, how it started, and every step
- `stash.js`: only inside claude.ai, a second copy of your progress in your own private part of the page's storage
- `pick.js`: adding a whole molecule, already joined
- `here.js`: the live list of what is in the chamber, and the "How it was made" replays
- `toss.js`: throwing things in the build area, one hit at a time
- `crystal.js`: how solids stack: six-sided ice, checkerboard salts, packed metals
- `one.js`: the locked lid, taking things out, and metals that react with water
- `guide.js`: guided reactions in the Classroom (add a lesson by adding an entry to LESSONS)
- `volt.js`: the battery, what carries electricity, splitting water, and lightning
- `hand.js`: the close-up of electrons changing hands
- `temps.js`: adds Fahrenheit next to every Celsius number in the text
- `films.js`: short drawn close-ups for the lessons (salt coming apart, ice starting, soap, electrons in copper and more)
- `soap.js`: how soap takes hold of oil
- `vapor.js`: evaporation
- `names.js`: names, structures and measured melting and boiling points for about 11,700 real molecules. The data comes from PubChem and other public tables, by way of the open-source [chemicals](https://github.com/CalebBell/chemicals) library (MIT license, Caleb Bell and contributors)
- `catalog.js`: names a molecule by how its atoms are joined, plus search and flat drawings
- `soak.js`: dissolving, acids, and salt crystals coming back
- `plasma.js`: the "What is plasma?" cards
- `now.js`: the "Why?" cards, built from the reaction on screen
- `heat.js`: the "Where does the heat come from?" cards
- `cloud.js`: electron clouds, sampled from Slater orbitals; shared pairs are two orbitals added and squared
- `molecules.js`: the 74 substances in the collection
- `why.js`: the "Why do they move?" walkthrough
- `quests.js`: the Classroom, and the tools and live panel on large screens
- `app.js`: camera, dragging and zooming, info cards, tour and dialogs

Open `index.html` in a browser to run it. There is nothing to install.

## What is simulated and what is guided

Every place where the site is not simply following measured physics is marked in the code, with the reason. Search the files for `ASSUMPTION` (something taken to be true, or left out, to keep things simple) and `ALTERED` (real physics changed on purpose, usually so it can be seen in seconds or with about a hundred molecules). The general ones, including what the container is assumed to be, are at the top of `sim.js`.

- Attraction between + and − parts, contact and heat motion are calculated in a flat slice.
- The ice pattern, how fast salt spreads and oil floats, the temperature scale, and the lid blast are guided. For molecules other than water, measured melting and boiling points are given to the simulation, which tunes how tightly they stick to match.
- Surface tension follows the real rule, with a strength set by trial.
- The space and pressure figures shown are measured values for real water.

Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic). See `LICENSE`.

## Where the numbers come from

Heats of formation, entropies, melting and boiling points and critical points were compared in December 2026 with NASA's thermodynamic database (through Cantera), the CRC Handbook and Argonne's ATcT tables. How much of a gas comes apart at each temperature was compared with calculated equilibrium at normal pressure. Ignition temperatures vary by a few tens of degrees between sources.

Tests: `tests/play_quizzes.py` plays all the "Guess first" quizzes with real taps and drags (needs Python, Playwright and Chrome). If a quiz gets a new kind of action, add it to `MOVE` there.
