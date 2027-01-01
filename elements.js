// Small Matter - every element in one place: the 18 that work in the chamber, the rest of the periodic table, and how strongly each pair of atoms holds together.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
//
// HOW TO ADD AN ELEMENT
// 1. Move it from REST up into WORKS. Its family already says how it behaves (FAMILY below), so only write what is special about it.
// 2. Add how strongly it holds each partner to BOND. Any pair left out gets a weak guess (react.js, bv).
// 3. Add the substances it makes to molecules.js, or to ALSO in react.js, with their melting and boiling points.
// 4. Only if its salts dissolve: soak.js. Only if its crystals have a known pattern: crystal.js. Only if it reacts with water: one.js.
(function (root) {
  'use strict';
  // ---- families. Elements in a family have the same number of outer electrons, or nearly, so they behave alike.
  // kind: the plain name used on the site. text: what textbooks call it. Everything after that is what a new member starts with:
  // need: open seats (for a metal, how many electrons it gives away), val: outer electrons, seats: how many the outer shell holds.
  var FAMILY = {
    alkali: { kind: 'giver', text: 'alkali metals', need: 1, val: 1, seats: 1, metal: 1 },
    earth: { kind: 'giver', text: 'alkaline earth metals', need: 2, val: 2, seats: 2, metal: 1 },
    metal: { kind: 'giver', text: 'post-transition metals', metal: 1 },
    // ASSUMPTION: these can give different numbers of electrons, and no simple rule says how many. Each one has to be written out by hand.
    transition: { kind: 'flex', text: 'transition metals', metal: 1 },
    lanthanide: { kind: 'flex', text: 'lanthanides', metal: 1 },
    actinide: { kind: 'flex', text: 'actinides', metal: 1 },
    sharer: { kind: 'sharer', text: 'nonmetals', seats: 8 },
    metalloid: { kind: 'sharer', text: 'metalloids', seats: 8 },
    halogen: { kind: 'grabber', text: 'halogens', need: 1, val: 7, seats: 8 },
    noble: { kind: 'loner', text: 'noble gases', need: 0, val: 8, seats: 8, noble: 1, en: 0 } };
  // the five plain groups, in the order they are shown
  var KIND = {
    sharer: ['Sharers', 'They fill their open seats by sharing.'],
    grabber: ['Grabbers', 'One seat short of full, so they pull hard on any spare electron.'],
    giver: ['Givers', 'Metals. Their outer electrons are held loosely, so they hand them over. Put the same metal together and they share one big pool.'],
    flex: ['Flexible givers', 'Metals too, but most can give away different numbers of electrons. That is why one metal can make several different things.'],
    loner: ['Loners', 'No open seats, so they never join anything here.'] };
  // ---- the elements that work in the chamber
  // f: family, p and n: protons and neutrons (the most common kind), r: size of the outer shell, inn: inner shells [radius, count], col: color here, en: how hard it pulls on electrons (Pauling),
  // more: extra electrons iron can give when pushed, mass: weight of an atom, size and ball: how close others get and how big it is drawn in the chamber,
  // gap: how far apart the atoms sit in the solid metal (measured), free: kJ to make a mole of loose atoms, glow: its color in a lamp or flame,
  // ions: energy in electron volts to pull off the first electron and the second, then how many ways the atom, the ion and the double ion can sit
  var WORKS = {
    H: { f: 'sharer', name: 'Hydrogen', p: 1, n: 0, r: 0.34, need: 1, val: 1, seats: 2, inn: [], col: '#ff9fb0', en: 2.2, mass: 1, size: 2.3, ball: 0.66, free: 218, ions: [13.598, 0, 2, 1], glow: '#ff5f9e',
      fact: 'The most common element in the universe. It powers the Sun.' },
    O: { f: 'sharer', name: 'Oxygen', p: 8, n: 8, r: 0.62, need: 2, val: 6, inn: [[0.3, 2]], col: '#45cfd0', en: 3.4, mass: 16, size: 3, ball: 1.12, free: 249.2, ions: [13.618, 35.121, 9, 4, 9], glow: '#bfe0ff',
      fact: 'The part of air you need. It is also in most rocks.' },
    C: { f: 'sharer', name: 'Carbon', p: 6, n: 6, r: 0.75, need: 4, val: 4, inn: [[0.3, 2]], col: '#b4dc6c', en: 2.5, mass: 12, size: 3.3, ball: 1.14, free: 716.7, ions: [11.26, 24.383, 9, 6, 1], glow: '#9fd0ff',
      fact: 'The backbone of every living thing.' },
    N: { f: 'sharer', name: 'Nitrogen', p: 7, n: 7, r: 0.68, need: 3, val: 5, inn: [[0.3, 2]], col: '#6b93ff', en: 3, mass: 14, size: 3.15, ball: 1.12, free: 472.7, ions: [14.534, 29.601, 4, 9, 6], glow: '#b07cff',
      fact: 'Most of the air around you.' },
    Na: { f: 'alkali', name: 'Sodium', p: 11, n: 12, r: 1, inn: [[0.3, 2], [0.62, 8]], col: '#ffae5c', en: 0.9, mass: 23, size: 2.5, ball: 1.02, gap: 3.72, free: 107.5, ions: [5.139, 47.286, 2, 1, 6], glow: '#ffb52e',
      fact: 'Half of table salt.',
      tip: 'Just one electron in its outer shell, held only loosely. An atom that pulls hard can take it. Try chlorine.' },
    Cl: { f: 'halogen', name: 'Chlorine', p: 17, n: 18, r: 0.95, inn: [[0.3, 2], [0.6, 8]], col: '#b08cff', en: 3.2, mass: 35.5, size: 3.5, ball: 1.5, free: 121.3, ions: [12.968, 23.814, 6, 9, 4], glow: '#b8ffb0',
      fact: 'The other half of table salt. It also keeps pools clean.' },
    He: { f: 'noble', name: 'Helium', p: 2, n: 2, r: 0.36, val: 2, seats: 2, inn: [], col: '#ffe9a8', mass: 4, size: 2.6, ball: 0.8, free: 0, ions: [24.587, 54.418, 1, 2, 1], glow: '#ffc49a',
      fact: 'Makes balloons float.',
      tip: 'Its only shell holds two electrons, and it already has two. There is no open seat, so no bond can form. Drag another atom into it and see.' },
    Ne: { f: 'noble', name: 'Neon', p: 10, n: 10, r: 0.6, inn: [[0.3, 2]], col: '#ff7f6b', mass: 20.2, size: 2.75, ball: 1, free: 0, ions: [21.565, 40.963, 1, 6, 9], glow: '#ff5a2a',
      fact: 'The red-orange glow in old signs.',
      tip: 'All eight outer seats are taken. There is nowhere for another electron to go, so it never joins anything. Drag another atom into it and see.' },
    F: { f: 'halogen', name: 'Fluorine', p: 9, n: 10, r: 0.6, inn: [[0.3, 2]], col: '#e3f07a', en: 4, mass: 19, size: 2.9, ball: 1.06, free: 79.4, ions: [17.423, 34.971, 6, 9, 4], glow: '#ffb0b8',
      fact: 'The hardest puller of all. A little of it protects your teeth.',
      tip: 'One open seat, and the strongest pull on electrons of any element. It will take or share one with almost anything here.' },
    S: { f: 'sharer', name: 'Sulfur', p: 16, n: 16, r: 0.96, need: 2, val: 6, inn: [[0.3, 2], [0.6, 8]], col: '#f5cf3d', en: 2.6, mass: 32.1, size: 3.6, ball: 1.5, free: 277.2, ions: [10.36, 23.338, 9, 4, 9], glow: '#7fb2ff',
      fact: 'A yellow solid found around volcanoes.',
      tip: 'Six outer electrons and two open seats, just like oxygen. But it is bigger, so once it is full it can still make room for extra oxygens or fluorines.' },
    P: { f: 'sharer', name: 'Phosphorus', p: 15, n: 16, r: 0.97, need: 3, val: 5, inn: [[0.3, 2], [0.6, 8]], col: '#ff8fd0', en: 2.2, mass: 31, size: 3.7, ball: 1.5, free: 316.5, ions: [10.487, 19.769, 4, 9, 6], glow: '#a8ffb8',
      fact: 'In your bones and in your DNA.',
      tip: 'Five outer electrons and three open seats, like nitrogen. It is bigger, so it can also hold extra oxygens, chlorines or fluorines.' },
    Si: { f: 'metalloid', name: 'Silicon', p: 14, n: 14, r: 0.99, need: 4, val: 4, inn: [[0.3, 2], [0.6, 8]], col: '#d9b48c', en: 1.9, mass: 28.1, size: 3.8, ball: 1.5, free: 450, ions: [8.152, 16.346, 9, 6, 1], glow: '#e6d6ff',
      fact: 'Sand, glass and computer chips.',
      tip: 'Four open seats, just like carbon. Its atoms are bigger and sit farther apart, so it is not good at double bonds.' },
    Mg: { f: 'earth', name: 'Magnesium', p: 12, n: 12, r: 1, inn: [[0.3, 2], [0.62, 8]], col: '#c9f2dc', en: 1.3, mass: 24.3, size: 2.3, ball: 0.95, gap: 3.2, free: 147.1, ions: [7.646, 15.035, 1, 2, 1], glow: '#9dffb0',
      fact: 'At the center of chlorophyll, which makes leaves green.',
      tip: 'Two loosely held outer electrons. Oxygen needs exactly two, so they fit perfectly. Or bring in more magnesium.' },
    Al: { f: 'metal', name: 'Aluminum', p: 13, n: 14, r: 1, need: 3, val: 3, seats: 3, inn: [[0.3, 2], [0.6, 8]], col: '#b9c9dc', en: 1.6, mass: 27, size: 2.3, ball: 0.9, gap: 2.86, free: 330, ions: [5.986, 18.829, 6, 1, 2], glow: '#cfe0ff',
      fact: 'Foil, cans and airplanes.',
      tip: 'Three loosely held outer electrons. Oxygen takes two at a time, so work out how many of each you need. Or bring in more aluminum.' },
    K: { f: 'alkali', name: 'Potassium', p: 19, n: 20, r: 1.18, inn: [[0.28, 2], [0.52, 8], [0.8, 8]], col: '#d59bff', en: 0.8, mass: 39.1, size: 2.9, ball: 1.35, gap: 4.54, free: 89, ions: [4.341, 31.625, 2, 1, 6], glow: '#c79bff',
      fact: 'Your nerves need it. Bananas have plenty.',
      tip: 'One outer electron, even farther from the center than sodium’s. So it is even easier to take. Try chlorine.' },
    Ca: { f: 'earth', name: 'Calcium', p: 20, n: 20, r: 1.14, inn: [[0.28, 2], [0.52, 8], [0.78, 8]], col: '#f3ead2', en: 1, mass: 40.1, size: 2.7, ball: 1.15, gap: 3.95, free: 177.8, ions: [6.113, 11.872, 1, 2, 1], glow: '#ff7a3a',
      fact: 'Bones, teeth and chalk.',
      tip: 'Two loosely held outer electrons. Try oxygen, or two chlorines. Or bring in more calcium.' },
    Fe: { f: 'transition', name: 'Iron', p: 26, n: 30, r: 1.05, need: 2, val: 2, seats: 2, inn: [[0.26, 2], [0.48, 8], [0.74, 14]], col: '#e0805a', en: 1.8, more: 1, mass: 55.8, size: 2.4, ball: 0.95, gap: 2.48, free: 416.3, ions: [7.902, 16.199, 25, 30, 25], glow: '#fff0b0',
      fact: 'Nails, bridges, and the red in your blood.',
      tip: 'It gives away two electrons, and oxygen can sometimes pull a third from the shell below. Try oxygen to make rust, or bring in more iron.' },
    Li: { f: 'alkali', name: 'Lithium', p: 3, n: 4, r: 0.9, inn: [[0.3, 2]], col: '#f2695c', en: 1, mass: 6.9, size: 2.2, ball: 0.88, gap: 3.03, free: 159.3, ions: [5.392, 75.64, 2, 1, 2], glow: '#ff3f5e',
      fact: 'In the batteries of phones and electric cars. The lightest metal.',
      tip: 'One outer electron, like sodium, but much closer to the center. So it is held a little tighter. Try chlorine, or bring in more lithium.' },
    Zn: { f: 'transition', name: 'Zinc', p: 30, n: 34, r: 1.05, need: 2, val: 2, seats: 2, inn: [[0.26, 2], [0.48, 8], [0.74, 18]], col: '#8fafd6', en: 1.65, mass: 65.4, size: 2.4, ball: 0.96, gap: 2.66, free: 130.4, ions: [9.394, 17.964, 1, 2, 1], glow: '#9fdcff',
      fact: 'A coat of it keeps steel from rusting. It fizzes in acid.',
      tip: 'It always gives away two electrons, unlike most metals around it. Oxygen needs exactly two. Or bring in more zinc.' },
    I: { f: 'halogen', name: 'Iodine', p: 53, n: 74, r: 1.33, inn: [[0.26, 2], [0.5, 8], [0.78, 18], [1.04, 18]], col: '#c25be8', en: 2.66, mass: 126.9, size: 3.9, ball: 1.75, free: 106.8, ions: [10.451, 19.131, 6, 9, 4], glow: '#c9a8ff',
      fact: 'Your body needs a little, so it is added to table salt.',
      tip: 'One open seat, like chlorine. But it is much bigger, so it pulls on electrons less. Try another iodine, or potassium.' },
    Cu: { f: 'transition', name: 'Copper', p: 29, n: 34, r: 1.05, need: 2, val: 1, seats: 1, inn: [[0.26, 2], [0.48, 8], [0.74, 18]], col: '#f0955a', en: 1.9, mass: 63.5, size: 2.4, ball: 0.98, gap: 2.56, free: 337.4, ions: [7.726, 20.292, 2, 1, 10], glow: '#45e0b0',
      fact: 'Wires, pipes and old coins.',
      tip: 'One outer electron, plus one more it can give from the shell below. Try oxygen, or bring in more copper.' } };
  // ---- the rest of the periodic table, to look at but not to use yet
  // symbol | name | protons | weight of an atom ([ ] means radioactive: the longest-lasting kind) | family | at room temperature: s solid, l liquid, g gas, u nobody has made enough to see | one fact
  var REST = [
    'Be|Beryllium|4|9.01|earth|s|Light and stiff. The mirrors of the James Webb Space Telescope are made of it.',
    'B|Boron|5|10.81|metalloid|s|Helps make glass that can go in the oven without cracking.',
    'Ar|Argon|18|39.95|noble|g|About 1 out of every 100 atoms or molecules in the air is this.',
    'Sc|Scandium|21|44.96|transition|s|A little of it makes aluminum stronger, for planes and bike frames.',
    'Ti|Titanium|22|47.87|transition|s|Strong, light and safe inside the body, so artificial hips are made of it.',
    'V|Vanadium|23|50.94|transition|s|Makes steel tougher, for tools and springs.',
    'Cr|Chromium|24|52|transition|s|The mirror shine on chrome. It also keeps stainless steel from rusting.',
    'Mn|Manganese|25|54.94|transition|s|Almost all steel has some. Many household batteries do too.',
    'Co|Cobalt|27|58.93|transition|s|Turns glass deep blue.',
    'Ni|Nickel|28|58.69|transition|s|In coins, guitar strings and stainless steel.',
    'Ga|Gallium|31|69.72|metal|s|A metal that melts in your hand, at about 30 °C.',
    'Ge|Germanium|32|72.63|metalloid|s|The first transistor was made with it.',
    'As|Arsenic|33|74.92|metalloid|s|Famous as a poison. It is also used in some computer chips.',
    'Se|Selenium|34|78.97|sharer|s|You need a tiny bit to stay healthy. Brazil nuts are full of it.',
    'Br|Bromine|35|79.9|halogen|l|A dark red liquid. Only one other element, mercury, is a liquid in a cool room.',
    'Kr|Krypton|36|83.8|noble|g|Sealed between window panes to keep heat in.',
    'Rb|Rubidium|37|85.47|alkali|s|Reacts with water even more violently than potassium.',
    'Sr|Strontium|38|87.62|earth|s|Gives fireworks their bright red.',
    'Y|Yttrium|39|88.91|transition|s|In the yellow coating that makes LED bulbs glow white.',
    'Zr|Zirconium|40|91.22|transition|s|Cubic zirconia, the diamond look-alike, is made from it.',
    'Nb|Niobium|41|92.91|transition|s|In the strong magnets inside MRI machines.',
    'Mo|Molybdenum|42|95.95|transition|s|Keeps steel strong when it gets very hot.',
    'Tc|Technetium|43|[97]|transition|s|Radioactive. It was the first element made by people. Doctors use it in scans.',
    'Ru|Ruthenium|44|101.07|transition|s|Makes electrical contacts last longer.',
    'Rh|Rhodium|45|102.91|transition|s|Helps clean car exhaust. It is very rare.',
    'Pd|Palladium|46|106.42|transition|s|Helps clean car exhaust, and soaks up hydrogen like a sponge.',
    'Ag|Silver|47|107.87|transition|s|Carries electricity better than any other metal.',
    'Cd|Cadmium|48|112.41|transition|s|In some older rechargeable batteries. It is poisonous.',
    'In|Indium|49|114.82|metal|s|In the see-through layer that makes touch screens work.',
    'Sn|Tin|50|118.71|metal|s|Coats steel food cans. Mixed with copper, it makes bronze.',
    'Sb|Antimony|51|121.76|metalloid|s|Added to plastics and cloth so they are harder to burn.',
    'Te|Tellurium|52|127.6|metalloid|s|In some solar panels. It is one of the rarest solids in Earth’s crust.',
    'Xe|Xenon|54|131.29|noble|g|Pushes some spacecraft along. Fluorine pulls so hard that it can make even this one join.',
    'Cs|Cesium|55|132.91|alkali|s|Explodes in water. Atomic clocks use it to define the second.',
    'Ba|Barium|56|137.33|earth|s|Gives fireworks their green.',
    'La|Lanthanum|57|138.91|lanthanide|s|In good camera lenses and some hybrid car batteries.',
    'Ce|Cerium|58|140.12|lanthanide|s|The sparks from a lighter’s flint come mostly from this.',
    'Pr|Praseodymium|59|140.91|lanthanide|s|In the glasses that protect glassblowers’ eyes.',
    'Nd|Neodymium|60|144.24|lanthanide|s|Makes very strong magnets, like the ones in headphones.',
    'Pm|Promethium|61|[145]|lanthanide|s|Radioactive. There is almost none of it on Earth.',
    'Sm|Samarium|62|150.36|lanthanide|s|Makes magnets that still work when they are hot.',
    'Eu|Europium|63|151.96|lanthanide|s|Gave old color TVs their red.',
    'Gd|Gadolinium|64|157.25|lanthanide|s|Used in some MRI scans to make the picture clearer.',
    'Tb|Terbium|65|158.93|lanthanide|s|Makes the green in some lamps and screens.',
    'Dy|Dysprosium|66|162.5|lanthanide|s|Helps the magnets in electric car motors stand the heat.',
    'Ho|Holmium|67|164.93|lanthanide|s|In lasers that break up kidney stones.',
    'Er|Erbium|68|167.26|lanthanide|s|Boosts the light inside long internet cables.',
    'Tm|Thulium|69|168.93|lanthanide|s|In some small, portable X-ray machines.',
    'Yb|Ytterbium|70|173.05|lanthanide|s|In some of the most exact clocks ever built.',
    'Lu|Lutetium|71|174.97|lanthanide|s|One kind of it is used to treat some cancers.',
    'Hf|Hafnium|72|178.49|transition|s|In the tiny switches inside modern computer chips.',
    'Ta|Tantalum|73|180.95|transition|s|In tiny parts that store charge inside phones.',
    'W|Tungsten|74|183.84|transition|s|Melts at about 3,400 °C, higher than any other metal. It glowed in old light bulbs.',
    'Re|Rhenium|75|186.21|transition|s|In the hottest parts of jet engines.',
    'Os|Osmium|76|190.23|transition|s|The heaviest for its size. A liter of it would weigh almost 50 pounds.',
    'Ir|Iridium|77|192.22|transition|s|Rare on Earth but common in asteroids. A thin layer of it marks when the dinosaurs died out.',
    'Pt|Platinum|78|195.08|transition|s|Hardly reacts itself, but helps other things react. It is in car exhausts and jewelry.',
    'Au|Gold|79|196.97|transition|s|Holds on to its electrons so well that it never tarnishes.',
    'Hg|Mercury|80|200.59|transition|l|The only metal that is liquid in a cool room. It is poisonous.',
    'Tl|Thallium|81|204.38|metal|s|Very poisonous. It was once sold as rat poison.',
    'Pb|Lead|82|207.2|metal|s|Heavy and soft. It was in paint and gasoline until people saw how much it harms the brain.',
    'Bi|Bismuth|83|208.98|metal|s|In the pink medicine for an upset stomach.',
    'Po|Polonium|84|[209]|metal|s|Radioactive. Marie and Pierre Curie found it and named it for Poland.',
    'At|Astatine|85|[210]|halogen|s|Radioactive, and so short-lived that nobody has ever seen a piece of it.',
    'Rn|Radon|86|[222]|noble|g|A radioactive gas that can seep into basements, so homes are tested for it.',
    'Fr|Francium|87|[223]|alkali|s|Radioactive. Half of any amount is gone in about 22 minutes.',
    'Ra|Radium|88|[226]|earth|s|Radioactive. It was once painted on watches to make them glow.',
    'Ac|Actinium|89|[227]|actinide|s|So radioactive that it glows blue in the dark.',
    'Th|Thorium|90|232.04|actinide|s|Slightly radioactive. It once made camping lanterns glow brighter.',
    'Pa|Protactinium|91|231.04|actinide|s|Radioactive and very rare. It has no everyday use.',
    'U|Uranium|92|238.03|actinide|s|Splitting its center apart runs nuclear power plants.',
    'Np|Neptunium|93|[237]|actinide|s|Made in nuclear reactors. It comes right after uranium, so it was named for Neptune.',
    'Pu|Plutonium|94|[244]|actinide|s|The heat it gives off powers space probes like Voyager.',
    'Am|Americium|95|[243]|actinide|s|A speck of it is inside many home smoke detectors.',
    'Cm|Curium|96|[247]|actinide|s|Mars rovers carry some to help study rocks. It is named for Marie and Pierre Curie.',
    'Bk|Berkelium|97|[247]|actinide|s|Named for Berkeley, California, where it was first made.',
    'Cf|Californium|98|[251]|actinide|s|Used to help start up nuclear reactors.',
    'Es|Einsteinium|99|[252]|actinide|s|First found in the dust of a hydrogen bomb test. It is named for Albert Einstein.',
    'Fm|Fermium|100|[257]|actinide|u|Found in the same bomb dust as einsteinium. It is named for Enrico Fermi.',
    'Md|Mendelevium|101|[258]|actinide|u|Named for Dmitri Mendeleev, who drew one of the first periodic tables.',
    'No|Nobelium|102|[259]|actinide|u|Named for Alfred Nobel, who started the Nobel Prizes.',
    'Lr|Lawrencium|103|[262]|actinide|u|Named for Ernest Lawrence, who built early atom smashers.',
    'Rf|Rutherfordium|104|[267]|transition|u|Named for Ernest Rutherford, who discovered the nucleus.',
    'Db|Dubnium|105|[268]|transition|u|Named for Dubna, the Russian town where it was studied.',
    'Sg|Seaborgium|106|[269]|transition|u|Named for Glenn Seaborg, while he was still alive.',
    'Bh|Bohrium|107|[270]|transition|u|Named for Niels Bohr, who pictured electrons in rings.',
    'Hs|Hassium|108|[269]|transition|u|Named for the German state of Hesse.',
    'Mt|Meitnerium|109|[278]|transition|u|Named for Lise Meitner, who helped explain how atoms split.',
    'Ds|Darmstadtium|110|[281]|transition|u|Named for Darmstadt, the German city where it was made.',
    'Rg|Roentgenium|111|[282]|transition|u|Named for Wilhelm Röntgen, who discovered X-rays.',
    'Cn|Copernicium|112|[285]|transition|u|Named for Copernicus, who said Earth goes around the Sun.',
    'Nh|Nihonium|113|[286]|metal|u|Named for Japan, which is Nihon in Japanese.',
    'Fl|Flerovium|114|[289]|metal|u|Named for the Flerov lab in Russia.',
    'Mc|Moscovium|115|[290]|metal|u|Named for the Moscow region.',
    'Lv|Livermorium|116|[293]|metal|u|Named for Livermore, California, home of a lab that helped make it.',
    'Ts|Tennessine|117|[294]|halogen|u|Named for Tennessee, where part of the work was done.',
    'Og|Oganesson|118|[294]|noble|u|Named for Yuri Oganessian. Only a few atoms of it have ever been made.'];
  // ---- how strongly two atoms hold together, kJ per mole. - one shared pair, = two, # three
  var BOND = { 'H-H': 436, 'C-H': 413, 'C-C': 347, 'C=C': 614, 'C#C': 839, 'C-O': 358, 'C=O': 745, 'H-O': 463, 'O-O': 146, 'O=O': 498, 'H-N': 391, 'N-N': 163, 'N=N': 418, 'N#N': 945, 'C-N': 305, 'C=N': 615, 'C#N': 891, 'N-O': 201, 'N=O': 607, 'Cl-Cl': 243, 'Cl-H': 432, 'C-Cl': 339, 'Cl-O': 218, 'Cl-N': 200, 'F-F': 158, 'F-H': 567, 'C-F': 485, 'F-O': 190, 'F-N': 283, 'Cl-F': 253 };
  // the same for the bigger atoms and the metals. For a metal this is the pull between the + metal and the − atom that took its electrons.
  Object.assign(BOND, { 'H-S': 363, 'S-S': 226, 'S=S': 425, 'C-S': 272, 'C=S': 573, 'O-S': 265, 'O=S': 522, 'N-S': 200, 'Cl-S': 255, 'F-S': 327, 'H-P': 322, 'P-P': 200, 'P=P': 310, 'P#P': 490, 'O-P': 335, 'O=P': 544, 'C-P': 264, 'Cl-P': 326, 'F-P': 490, 'N-P': 290, 'P-S': 230, 'H-Si': 318, 'Si-Si': 222, 'O-Si': 452, 'O=Si': 640, 'C-Si': 318, 'Cl-Si': 390, 'F-Si': 595, 'N-Si': 355, 'S-Si': 293,
    'H-Na': 185, 'H-K': 175, 'H-Mg': 127, 'Ca-H': 168, 'Al-H': 285, 'Fe-H': 148, 'Cu-H': 255, 'Na-O': 256, 'K-O': 270, 'Mg-O': 350, 'Mg=O': 338, 'Ca-O': 400, 'Ca=O': 383, 'Al-O': 480, 'Al=O': 512, 'Fe-O': 320, 'Fe=O': 407, 'Cu-O': 250, 'Cu=O': 280, 'Cl-Na': 410, 'Cl-K': 425, 'Cl-Mg': 391, 'Ca-Cl': 446, 'Al-Cl': 425, 'Cl-Fe': 400, 'Cl-Cu': 300, 'F-Na': 477, 'F-K': 494, 'F-Mg': 516, 'Ca-F': 560, 'Al-F': 592, 'F-Fe': 460, 'Cu-F': 365, 'Na-S': 200, 'K-S': 200, 'Mg=S': 234, 'Ca=S': 335, 'Fe=S': 329, 'Cu=S': 274, 'Al-S': 250, 'Al=S': 370, 'Mg-S': 200, 'Ca-S': 250, 'Fe-S': 220, 'Cu-S': 200 });
  Object.assign(BOND, { 'I-I': 151, 'H-I': 299, 'C-I': 228, 'I-O': 200, 'Cl-I': 211, 'F-I': 280, 'I-N': 169, 'I-P': 184, 'I-S': 180, 'I-Si': 234, 'I-Li': 345, 'I-Na': 304, 'I-K': 325, 'I-Mg': 285, 'Ca-I': 300, 'Al-I': 370, 'Fe-I': 240, 'Cu-I': 197, 'I-Zn': 205,
    'H-Li': 238, 'Li-O': 334, 'Cl-Li': 469, 'F-Li': 577, 'Li-S': 312, 'H-Zn': 86, 'O-Zn': 230, 'O=Zn': 250, 'Cl-Zn': 320, 'F-Zn': 390, 'S-Zn': 180, 'S=Zn': 205 });
  // ---- put together
  var EL = {}, TABLE = [], k;
  for (k in WORKS) { var w = WORKS[k], F = FAMILY[w.f], e = {}, q; for (q in F) if (q !== 'kind' && q !== 'text') e[q] = F[q]; for (q in w) e[q] = w[q]; EL[k] = e; TABLE.push({ s: k, name: w.name, p: w.p, mass: w.mass, f: w.f, at: /^(H|He|N|O|F|Ne|Cl)$/.test(k) ? 'g' : 's', fact: w.fact, on: 1 }); }
  REST.forEach(function (l) { var c = l.split('|'); TABLE.push({ s: c[0], name: c[1], p: +c[2], mass: c[3], f: c[4], at: c[5], fact: c[6], on: 0 }); });
  TABLE.sort(function (a, b) { return a.p - b.p; });
  // ---- where each one sits. Lanthanides and actinides go in two rows of their own underneath, or the table would be too wide.
  // ---- how its electrons fill the shells, from the inside out. Most follow one filling order; the ones in ODD don't.
  var ORDER = ['1s', '2s', '2p', '3s', '3p', '4s', '3d', '4p', '5s', '4d', '5p', '6s', '4f', '5d', '6p', '7s', '5f', '6d', '7p'], HOLD = { s: 2, p: 6, d: 10, f: 14 }, NOBLE = [2, 10, 18, 36, 54, 86, 118];
  // electrons moved from one shell to another: [from, to, how many]
  var ODD = { Cr: [4, 3, 1], Cu: [4, 3, 1], Nb: [5, 4, 1], Mo: [5, 4, 1], Ru: [5, 4, 1], Rh: [5, 4, 1], Pd: [5, 4, 2], Ag: [5, 4, 1], La: [4, 5, 1], Ce: [4, 5, 1], Gd: [4, 5, 1], Pt: [6, 5, 1], Au: [6, 5, 1], Ac: [5, 6, 1], Th: [5, 6, 2], Pa: [5, 6, 1], U: [5, 6, 1], Np: [5, 6, 1], Cm: [5, 6, 1], Lr: [6, 7, 1] };
  TABLE.forEach(function (t) { var z = t.p, sh = [], left = z, i, o; for (i = 0; left > 0; i++) { o = ORDER[i]; var n = Math.min(left, HOLD[o[1]]), s = +o[0] - 1; while (sh.length <= s) sh.push(0); sh[s] += n; left -= n; } o = ODD[t.s]; if (o) { sh[o[0] - 1] -= o[2]; sh[o[1] - 1] += o[2]; while (!sh[sh.length - 1]) sh.pop(); } t.shells = sh;
    var per = 0; while (NOBLE[per] < z) per++; var pos = z - (per ? NOBLE[per - 1] : 0), len = NOBLE[per] - (per ? NOBLE[per - 1] : 0); t.row = per + 1;
    if (t.f === 'lanthanide' || t.f === 'actinide') { t.row = t.f === 'lanthanide' ? 9 : 10; t.col = pos; } else t.col = len === 2 ? (pos === 1 ? 1 : 18) : pos <= 2 ? pos : 18 - (len - pos); });
  root.EL = EL; root.FAMILY = FAMILY; root.KIND = KIND; root.TABLE = TABLE; root.BONDS = BOND;
})(typeof window === 'undefined' ? module.exports : window);
