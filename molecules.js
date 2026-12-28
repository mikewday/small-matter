// Small Matter - the molecules people can discover. b: atoms, then bonds as from-to with - single, = double, # triple.
// Copyright (c) 2026 Michael Day. All rights reserved. Built with Claude (Anthropic).
(function (root) {
  'use strict';
  var near = function (a, el) { return a.b.filter(function (q) { return q.o.el === el; }); };
  var M = [
    ['Air and gases'],
    { k: 'H2', tm: -259.2, tb: -252.9, note: 'Only helium boils at a colder temperature than this.', f: 'H₂', n: 'Hydrogen gas', b: 'H H;0-1', c: 'The lightest gas there is.', t: 'Two hydrogens sharing one pair of electrons. Most of the matter in stars is hydrogen.' },
    { k: 'O2', tm: -218.8, tb: -183, f: 'O₂', n: 'Oxygen gas', b: 'O O;0=1', c: 'You breathe this in.', t: 'Two oxygens sharing two pairs of electrons, a double bond. About a fifth of the air is this.' },
    { k: 'N2', tm: -210, tb: -195.8, f: 'N₂', n: 'Nitrogen gas', b: 'N N;0#1', c: 'Most of the air is this.', t: 'Three shared pairs, a triple bond. It is so strong that even a spark leaves it alone.' },
    { k: 'CO2', tm: -78.5, tb: -78.5, note: 'At normal pressure it skips the liquid stage and goes straight from solid to gas. That is why it is called dry ice.', f: 'CO₂', n: 'Carbon dioxide', b: 'C O O;0=1,0=2', c: 'The bubbles in soda.', t: 'You breathe it out and plants take it in. The two pulls face opposite ways and cancel, so the molecule as a whole has no + or − end.' },
    { k: 'CO', tm: -205, tb: -191.5, f: 'CO', n: 'Carbon monoxide', b: 'C O;0=1', open: 1, c: 'The reason homes have alarms near the furnace.', t: 'Carbon that burned with too little oxygen. It is poisonous and has no smell, which is why homes need detectors. In the real molecule oxygen lends an extra pair to fill carbon’s gap.' },
    { k: 'NO', tm: -164, tb: -152, f: 'NO', n: 'Nitric oxide', b: 'N O;0=1', open: 1, c: 'Lightning makes this from plain air.', t: 'It has an odd number of electrons, so one seat always stays empty. Your body uses it as a signal to relax blood vessels.' },
    { k: 'Cl2', tm: -101.5, tb: -34, f: 'Cl₂', n: 'Chlorine gas', b: 'Cl Cl;0-1', c: 'Two atoms of the violet element, sharing.', t: 'A poisonous gas on its own, yet harmless once it is part of salt.' },
    ['Water and friends'],
    { k: 'H2O', f: 'H₂O', n: 'Water', b: 'O H H;0-1,0-2', c: 'You are more than half made of it.', t: 'Oxygen had two empty seats. Each hydrogen filled one by sharing its electron, so every atom now has a full outer shell.' },
    { k: 'H2O2', tm: -0.4, tb: 150, note: 'Real peroxide this pure breaks down into water and oxygen when heated, sometimes violently.', f: 'H₂O₂', n: 'Hydrogen peroxide', b: 'O O H H;0-1,0-2,1-3', c: 'Water with one extra oxygen.', t: 'The bond between the two oxygens is weak, which is why peroxide fizzes and breaks down into water and oxygen.' },
    { k: 'H3N', tm: -77.7, tb: -33.3, f: 'NH₃', n: 'Ammonia', b: 'N H H H;0-1,0-2,0-3', c: 'A sharp smell in some glass cleaners.', t: 'Nitrogen had three empty seats. Most of the world’s ammonia goes into fertilizer that grows our food.' },
    { k: 'H4N2', tm: 2, tb: 114, note: 'Real hydrazine can catch fire or explode when heated.', f: 'N₂H₄', n: 'Hydrazine', b: 'N N H H H H;0-1,0-2,0-3,1-4,1-5', c: 'Two nitrogens, single bond, four hydrogens.', t: 'A fuel that has steered many spacecraft. It is toxic, so crews handle it in full suits.' },
    ['Carbon and hydrogen'],
    { k: 'CH4', tm: -182.5, tb: -161.5, f: 'CH₄', n: 'Methane', b: 'C H H H H;0-1,0-2,0-3,0-4', c: 'The gas in a gas stove.', t: 'Carbon has four empty seats, more than anything else here, and that is why it can build so many things. In 3D the hydrogens spread into a pyramid shape.' },
    { k: 'C2H2', tm: -84, tb: -84, note: 'At normal pressure it skips the liquid stage. Real acetylene can explode under pressure, so tanks store it soaked into a spongy filling.', f: 'C₂H₂', n: 'Acetylene', b: 'C C H H;0#1,0-2,1-3', c: 'Welding torches burn it.', t: 'Two carbons sharing three pairs. It burns hot enough to cut steel.' },
    { k: 'C2H4', tm: -169.2, tb: -103.7, f: 'C₂H₄', n: 'Ethylene', b: 'C C H H H H;0=1,0-2,0-3,1-4,1-5', c: 'Bananas give it off as they ripen.', t: 'Two carbons sharing two pairs. Fruit uses it as a ripening signal, and long chains of it make plastic bags.' },
    { k: 'C2H6', tm: -182.8, tb: -88.6, f: 'C₂H₆', n: 'Ethane', b: 'C C H H H H H H;0-1,0-2,0-3,0-4,1-5,1-6,1-7', c: 'Two carbons with as many hydrogens as they can hold.', t: 'Found in natural gas. Saturn’s moon Titan has lakes of it mixed with methane.' },
    { k: 'C3H8', tm: -187.7, tb: -42.1, f: 'C₃H₈', n: 'Propane', b: 'C C C H H H H H H H H;0-1,1-2,0-3,0-4,0-5,1-6,1-7,2-8,2-9,2-10', c: 'The tank under a backyard grill.', t: 'Three carbons in a row. Keep adding carbons and you get gasoline, then wax.' },
    ['Around the house'],
    { k: 'CH4O', tm: -97.6, tb: 64.7, f: 'CH₃OH', n: 'Methanol', b: 'C O H H H H;0-1,0-2,0-3,0-4,1-5', c: 'Methane with an oxygen slipped in.', t: 'The simplest alcohol. It is used as fuel and is poisonous to drink.' },
    { k: 'C2H6O', tm: -114.1, tb: 78.2, f: 'C₂H₅OH', n: 'Ethanol', b: 'C C O H H H H H H;0-1,1-2,0-3,0-4,0-5,1-6,1-7,2-8', c: 'The germ killer in hand sanitizer.', t: 'The −OH end mixes with water while the carbon end mixes with oils. That is what makes it a good cleaner.',
      ok: function (g) { return g.some(function (a) { return a.el === 'O' && near(a, 'H').length === 1; }); } },
    { k: 'CH2O', tm: -92, tb: -19, f: 'CH₂O', n: 'Formaldehyde', b: 'C O H H;0=1,0-2,0-3', c: 'Carbon double bonded to oxygen, plus two hydrogens.', t: 'Used in glues and to preserve specimens. It has also been spotted drifting between the stars.' },
    { k: 'C2H4O2', tm: 16.6, tb: 118, f: 'CH₃COOH', n: 'Acetic acid', b: 'C C O O H H H H;0-1,1=2,1-3,0-4,0-5,0-6,3-7', c: 'It gives vinegar its bite.', t: 'One carbon holds two oxygens: one double bonded, one carrying a hydrogen. That hydrogen comes off easily in water, which is what makes it an acid.',
      ok: function (g) { return g.some(function (a) { return a.el === 'C' && near(a, 'C').length === 1 && near(a, 'O').length === 2 && near(near(a, 'C')[0].o, 'H').length === 3; }); } },
    { k: 'CH4N2O', tm: 133, tb: 9999, note: 'Real urea breaks apart soon after melting, before it can boil.', f: 'CO(NH₂)₂', n: 'Urea', b: 'C O N N H H H H;0=1,0-2,0-3,2-4,2-5,3-6,3-7', c: 'In skin cream, fertilizer and, yes, pee.', t: 'Your body packs up spare nitrogen this way. In 1828 it became famous as the first molecule of life made in a lab.',
      ok: function (g) { return g.some(function (a) { return a.el === 'C' && near(a, 'O').length === 1 && near(a, 'O')[0].n === 2 && near(a, 'N').length === 2 && near(a, 'N').every(function (q) { return near(q.o, 'H').length === 2; }); }); } },
    { k: 'CHN', tm: -13.3, tb: 25.6, f: 'HCN', n: 'Hydrogen cyanide', b: 'C N H;0#1,0-2', c: 'One each of H, C and N.', t: 'Very poisonous, yet scientists think it may have been a starting block for life on the early Earth.' },
    { k: 'CCl3H', tm: -63.5, tb: 61.2, f: 'CHCl₃', n: 'Chloroform', b: 'C Cl Cl Cl H;0-1,0-2,0-3,0-4', c: 'Methane with three chlorines swapped in.', t: 'Doctors used it to put patients to sleep in the 1800s, until safer medicines came along.' },
    ['Salts and acids'],
    { k: 'ClNa', tm: 801, tb: 1465, note: 'Molten salt is a clear liquid that glows from the heat.', f: 'NaCl', n: 'Sodium chloride', b: 'Na Cl;0-1', c: 'Shake it on fries.', t: 'Not sharing this time. Sodium handed its outer electron to chlorine, and now the + and − hold together. Table salt is this pattern repeated in a grid.' },
    { k: 'ClH', tm: -114.2, tb: -85, f: 'HCl', n: 'Hydrogen chloride', b: 'H Cl;0-1', c: 'The acid in your stomach.', t: 'Dissolved in water it becomes hydrochloric acid, which helps digest your food.' },
    { k: 'HNaO', tm: 323, tb: 1388, f: 'NaOH', n: 'Sodium hydroxide', b: 'O Na H;0-1,0-2', c: 'It helps turn fat into soap.', t: 'Also called lye. Sodium gives its electron away while hydrogen shares, so one molecule shows both kinds of bond.' },
    { k: 'ClHO', f: 'HOCl', n: 'Hypochlorous acid', b: 'O Cl H;0-1,0-2', c: 'It keeps swimming pools clean.', t: 'The germ killer in a chlorinated pool. Your white blood cells make it too.' },
    { k: 'Na2O', tm: 1132, tb: 1950, note: 'Its boiling point is an estimate, because it starts to break down first.', f: 'Na₂O', n: 'Sodium oxide', b: 'O Na Na;0-1,0-2', c: 'Two sodiums each give one electron away.', t: 'An ingredient in glass.' } ];
  root.MOLS = M.filter(function (m) { return m.k; }); root.SHELF = M; root.NAMES = {}; root.MOLS.forEach(function (m) { root.NAMES[m.k] = m; });
  root.EXTRA = { HO: ['OH', 'Hydroxyl', 'One seat is still empty, so this piece reacts with almost anything nearby. Add one more hydrogen.'], Cl2O: ['Cl₂O', 'Dichlorine monoxide', 'An unstable gas. Real, but not something to keep around.'] };
})(typeof window === 'undefined' ? module.exports : window);
