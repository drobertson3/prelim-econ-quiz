// Preliminary Economics diagram labelling
// Each diagram is an SVG drawn on a 640x400 canvas with the labels stripped out.
// `zones` are the empty boxes a student drops labels into (viewBox coordinates).
// px/py, where present, is the point on the artwork the label refers to — the game
// draws a leader line from the box to that point, so boxes can sit in clear margins.
// Artwork uses CSS variables so it themes with the rest of the app.
const DIAGRAMS = [

{id:"dg-ppf", title:"The production possibility frontier",
 topic:"Introduction to Economics", sub:"The economic problem & the PPF",
 note:"Points on the frontier are efficient, points inside indicate unemployed resources, and points beyond it are unattainable with current resources and technology.",
 art:`
  <line x1="100" y1="350" x2="600" y2="350" stroke="var(--line)" stroke-width="2"/>
  <line x1="100" y1="350" x2="100" y2="40" stroke="var(--line)" stroke-width="2"/>
  <path d="M120 70 Q 430 108, 500 348" fill="none" stroke="var(--accent2)" stroke-width="3"/>
  <circle cx="355" cy="163" r="6" fill="var(--good)"/>
  <circle cx="210" cy="266" r="6" fill="var(--bad)"/>
  <circle cx="470" cy="98" r="6" fill="var(--gold)"/>
  <text x="366" y="158" class="dgnote">A</text>
  <text x="221" y="261" class="dgnote">B</text>
  <text x="481" y="93" class="dgnote">C</text>`,
 zones:[
   {label:"Capital goods",        x:110, y:40,  w:162, h:34, px:100, py:130},
   {label:"Consumer goods",       x:398, y:358, w:172, h:34, px:400, py:350},
   {label:"Efficient production", x:146, y:148, w:192, h:34, px:355, py:163},
   {label:"Unemployed resources", x:106, y:300, w:212, h:34, px:210, py:266},
   {label:"Unattainable",         x:466, y:44,  w:142, h:34, px:470, py:92}
 ]},

{id:"dg-circular-flow", title:"The five-sector circular flow of income",
 topic:"Introduction to Economics", sub:"The operation of an economy",
 note:"Leakages are savings, taxation and imports. Injections are investment, government spending and exports. The economy is in equilibrium when total leakages equal total injections.",
 art:`
  <path d="M182 158 C 248 84, 392 84, 456 156" fill="none" stroke="var(--accent2)" stroke-width="2.5" marker-end="url(#dgArrow)"/>
  <text x="320" y="80" class="dgnote" text-anchor="middle">factors of production</text>
  <path d="M456 206 C 392 280, 248 280, 182 204" fill="none" stroke="var(--accent2)" stroke-width="2.5" marker-end="url(#dgArrow)"/>
  <text x="320" y="240" class="dgnote" text-anchor="middle">wages, rent, interest, profit</text>
  <line x1="104" y1="200" x2="104" y2="324" stroke="var(--bad)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#dgArrowBad)"/>
  <line x1="136" y1="324" x2="136" y2="200" stroke="var(--good)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#dgArrowGood)"/>
  <line x1="306" y1="252" x2="306" y2="324" stroke="var(--bad)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#dgArrowBad)"/>
  <line x1="338" y1="324" x2="338" y2="252" stroke="var(--good)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#dgArrowGood)"/>
  <line x1="504" y1="200" x2="504" y2="324" stroke="var(--bad)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#dgArrowBad)"/>
  <line x1="536" y1="324" x2="536" y2="200" stroke="var(--good)" stroke-width="2" stroke-dasharray="5 3" marker-end="url(#dgArrowGood)"/>
  <text x="98"  y="272" class="dgnote" text-anchor="end">S</text>
  <text x="144" y="272" class="dgnote">I</text>
  <text x="300" y="296" class="dgnote" text-anchor="end">T</text>
  <text x="346" y="296" class="dgnote">G</text>
  <text x="498" y="272" class="dgnote" text-anchor="end">M</text>
  <text x="544" y="272" class="dgnote">X</text>`,
 zones:[
   {label:"Individuals (households)", x:20,  y:154, w:172, h:48},
   {label:"Businesses (firms)",       x:452, y:154, w:160, h:48},
   {label:"Financial institutions",   x:22,  y:328, w:166, h:44},
   {label:"Government",               x:248, y:328, w:146, h:44},
   {label:"International sector",     x:452, y:328, w:160, h:44}
 ]},

{id:"dg-business-cycle", title:"The business cycle",
 topic:"Introduction to Economics", sub:"Economic systems & the business cycle",
 note:"The cycle traces fluctuations in the level of economic activity around the long-term growth trend. Booms bring inflationary pressure; troughs bring unemployment.",
 art:`
  <line x1="70" y1="330" x2="610" y2="330" stroke="var(--line)" stroke-width="2"/>
  <line x1="70" y1="330" x2="70" y2="40" stroke="var(--line)" stroke-width="2"/>
  <text x="606" y="352" class="dgaxis" text-anchor="end">Time</text>
  <text x="30" y="185" class="dgaxis" text-anchor="middle" transform="rotate(-90 30 185)">Economic activity</text>
  <line x1="80" y1="300" x2="600" y2="120" stroke="var(--ink2)" stroke-width="2" stroke-dasharray="7 5"/>
  <path d="M80 294 C 128 232, 162 212, 196 218 C 240 226, 268 282, 302 294 C 346 306, 388 222, 428 200 C 470 178, 528 172, 600 126"
        fill="none" stroke="var(--accent2)" stroke-width="3"/>
  <circle cx="198" cy="218" r="5" fill="var(--gold)"/>
  <circle cx="302" cy="294" r="5" fill="var(--bad)"/>
  <circle cx="520" cy="166" r="4" fill="var(--ink2)"/>`,
 zones:[
   {label:"Peak (boom)",     x:96,  y:80,  w:130, h:34, px:198, py:218},
   {label:"Trough",          x:286, y:344, w:120, h:34, px:302, py:294},
   {label:"Contraction",     x:244, y:52,  w:130, h:34, px:252, py:262},
   {label:"Expansion",       x:398, y:290, w:130, h:34, px:366, py:250},
   {label:"Long-term trend", x:440, y:52,  w:158, h:34, px:520, py:166}
 ]},

{id:"dg-equilibrium", title:"Market equilibrium",
 topic:"Markets", sub:"Demand, supply & market equilibrium",
 note:"Equilibrium occurs where quantity demanded equals quantity supplied. Above it there is a surplus that pushes price down; below it a shortage that pushes price up.",
 art:`
  <line x1="100" y1="340" x2="600" y2="340" stroke="var(--line)" stroke-width="2"/>
  <line x1="100" y1="340" x2="100" y2="40" stroke="var(--line)" stroke-width="2"/>
  <line x1="130" y1="70" x2="540" y2="320" stroke="var(--bad)" stroke-width="3"/>
  <line x1="130" y1="320" x2="540" y2="70" stroke="var(--good)" stroke-width="3"/>
  <circle cx="335" cy="195" r="6" fill="var(--accent2)"/>
  <line x1="100" y1="195" x2="335" y2="195" stroke="var(--ink2)" stroke-width="1.5" stroke-dasharray="5 3"/>
  <line x1="335" y1="195" x2="335" y2="340" stroke="var(--ink2)" stroke-width="1.5" stroke-dasharray="5 3"/>
  <line x1="100" y1="120" x2="600" y2="120" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="3 3"/>
  <line x1="100" y1="280" x2="600" y2="280" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="3 3"/>
  <text x="556" y="66"  class="dgnote">S</text>
  <text x="556" y="324" class="dgnote">D</text>`,
 zones:[
   {label:"Price",             x:106, y:40,  w:110, h:32, px:100, py:120},
   {label:"Quantity",          x:492, y:348, w:118, h:32, px:520, py:340},
   {label:"Equilibrium point", x:346, y:170, w:178, h:32, px:335, py:195},
   {label:"Surplus",           x:212, y:88,  w:110, h:32, px:250, py:120},
   {label:"Shortage",          x:212, y:288, w:118, h:32, px:250, py:280}
 ]},

{id:"dg-demand-shift", title:"An increase in demand",
 topic:"Markets", sub:"Demand, supply & market equilibrium",
 note:"A non-price factor such as higher income shifts the whole demand curve right, raising both equilibrium price and equilibrium quantity.",
 art:`
  <line x1="100" y1="340" x2="600" y2="340" stroke="var(--line)" stroke-width="2"/>
  <line x1="100" y1="340" x2="100" y2="40" stroke="var(--line)" stroke-width="2"/>
  <line x1="130" y1="320" x2="540" y2="70" stroke="var(--good)" stroke-width="3"/>
  <line x1="130" y1="70"  x2="470" y2="320" stroke="var(--bad)" stroke-width="3"/>
  <line x1="230" y1="70"  x2="570" y2="320" stroke="var(--bad)" stroke-width="3" stroke-dasharray="8 4"/>
  <circle cx="300" cy="215" r="6" fill="var(--accent2)"/>
  <circle cx="371" cy="172" r="6" fill="var(--gold)"/>
  <line x1="100" y1="215" x2="300" y2="215" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="100" y1="172" x2="371" y2="172" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="300" y1="215" x2="300" y2="340" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="371" y1="172" x2="371" y2="340" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="552" y="66" class="dgnote">S</text>`,
 zones:[
   {label:"Original demand (D1)", x:118, y:96,  w:190, h:32, px:200, py:154},
   {label:"New demand (D2)",      x:400, y:290, w:170, h:32, px:490, py:266},
   {label:"Original equilibrium", x:120, y:230, w:186, h:32, px:300, py:215},
   {label:"New equilibrium",      x:392, y:130, w:160, h:32, px:371, py:172},
   {label:"Higher price",         x:24,  y:156, w:130, h:32, px:100, py:172}
 ]},

{id:"dg-price-ceiling", title:"A price ceiling",
 topic:"Markets", sub:"Demand, supply & market equilibrium",
 note:"A maximum price set below equilibrium creates a shortage: quantity demanded exceeds quantity supplied and the good must be rationed some other way.",
 art:`
  <line x1="100" y1="340" x2="600" y2="340" stroke="var(--line)" stroke-width="2"/>
  <line x1="100" y1="340" x2="100" y2="40" stroke="var(--line)" stroke-width="2"/>
  <line x1="130" y1="320" x2="540" y2="70" stroke="var(--good)" stroke-width="3"/>
  <line x1="130" y1="70"  x2="540" y2="320" stroke="var(--bad)" stroke-width="3"/>
  <circle cx="335" cy="195" r="6" fill="var(--accent2)"/>
  <line x1="100" y1="265" x2="600" y2="265" stroke="var(--gold)" stroke-width="3"/>
  <line x1="220" y1="265" x2="220" y2="340" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="450" y1="265" x2="450" y2="340" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="228" y1="278" x2="442" y2="278" stroke="var(--bad)" stroke-width="2"/>
  <text x="556" y="66"  class="dgnote">S</text>
  <text x="556" y="324" class="dgnote">D</text>`,
 zones:[
   {label:"Equilibrium price",  x:120, y:150, w:174, h:32, px:335, py:195},
   {label:"Price ceiling",      x:36,  y:248, w:140, h:32, px:120, py:265},
   {label:"Quantity supplied",  x:112, y:348, w:180, h:32, px:220, py:340},
   {label:"Quantity demanded",  x:410, y:348, w:194, h:32, px:450, py:340},
   {label:"Shortage",           x:290, y:292, w:114, h:32, px:335, py:278}
 ]},

{id:"dg-price-floor", title:"A price floor",
 topic:"Markets", sub:"Demand, supply & market equilibrium",
 note:"A minimum price set above equilibrium creates a surplus: quantity supplied exceeds quantity demanded. In the labour market this surplus is unemployment.",
 art:`
  <line x1="100" y1="340" x2="600" y2="340" stroke="var(--line)" stroke-width="2"/>
  <line x1="100" y1="340" x2="100" y2="40" stroke="var(--line)" stroke-width="2"/>
  <line x1="130" y1="320" x2="540" y2="70" stroke="var(--good)" stroke-width="3"/>
  <line x1="130" y1="70"  x2="540" y2="320" stroke="var(--bad)" stroke-width="3"/>
  <circle cx="335" cy="195" r="6" fill="var(--accent2)"/>
  <line x1="100" y1="130" x2="600" y2="130" stroke="var(--gold)" stroke-width="3"/>
  <line x1="228" y1="130" x2="228" y2="340" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="442" y1="130" x2="442" y2="340" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="236" y1="116" x2="434" y2="116" stroke="var(--bad)" stroke-width="2"/>
  <text x="556" y="66"  class="dgnote">S</text>
  <text x="556" y="324" class="dgnote">D</text>`,
 zones:[
   {label:"Price floor",        x:36,  y:114, w:132, h:32, px:120, py:130},
   {label:"Equilibrium price",  x:118, y:200, w:174, h:32, px:335, py:195},
   {label:"Quantity demanded",  x:120, y:348, w:194, h:32, px:228, py:340},
   {label:"Quantity supplied",  x:404, y:348, w:186, h:32, px:442, py:340},
   {label:"Surplus",            x:300, y:60,  w:110, h:32, px:335, py:116}
 ]},

{id:"dg-elasticity", title:"Elastic and inelastic demand",
 topic:"Markets", sub:"Price elasticity of demand & supply",
 note:"The same rise in price causes a large fall in quantity when demand is elastic and only a small fall when demand is inelastic.",
 art:`
  <line x1="70" y1="330" x2="330" y2="330" stroke="var(--line)" stroke-width="2"/>
  <line x1="70" y1="330" x2="70" y2="50" stroke="var(--line)" stroke-width="2"/>
  <line x1="86" y1="110" x2="316" y2="300" stroke="var(--bad)" stroke-width="3"/>
  <line x1="70" y1="150" x2="330" y2="150" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="70" y1="230" x2="330" y2="230" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="134" y1="150" x2="134" y2="330" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="231" y1="230" x2="231" y2="330" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="340" y1="330" x2="600" y2="330" stroke="var(--line)" stroke-width="2"/>
  <line x1="340" y1="330" x2="340" y2="50" stroke="var(--line)" stroke-width="2"/>
  <line x1="446" y1="70" x2="506" y2="316" stroke="var(--accent2)" stroke-width="3"/>
  <line x1="340" y1="150" x2="600" y2="150" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="340" y1="230" x2="600" y2="230" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="466" y1="150" x2="466" y2="330" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="486" y1="230" x2="486" y2="330" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>`,
 zones:[
   {label:"Elastic demand",       x:150, y:56,  w:170, h:32, px:200, py:206},
   {label:"Inelastic demand",     x:352, y:56,  w:184, h:32, px:476, py:194},
   {label:"Large fall in quantity", x:104, y:344, w:216, h:32, px:182, py:330},
   {label:"Small fall in quantity", x:390, y:344, w:212, h:32, px:476, py:330},
   {label:"Same price rise",      x:6,   y:174, w:150, h:32, px:70, py:190}
 ]},

{id:"dg-labour-market", title:"The labour market",
 topic:"Labour Markets", sub:"Demand & supply of labour",
 note:"Demand for labour is derived from demand for output. Equilibrium sets the market wage rate and the level of employment.",
 art:`
  <line x1="100" y1="340" x2="600" y2="340" stroke="var(--line)" stroke-width="2"/>
  <line x1="100" y1="340" x2="100" y2="40" stroke="var(--line)" stroke-width="2"/>
  <line x1="130" y1="70"  x2="540" y2="320" stroke="var(--bad)" stroke-width="3"/>
  <line x1="130" y1="320" x2="540" y2="70" stroke="var(--good)" stroke-width="3"/>
  <circle cx="335" cy="195" r="6" fill="var(--accent2)"/>
  <line x1="100" y1="195" x2="335" y2="195" stroke="var(--ink2)" stroke-width="1.5" stroke-dasharray="5 3"/>
  <line x1="335" y1="195" x2="335" y2="340" stroke="var(--ink2)" stroke-width="1.5" stroke-dasharray="5 3"/>
  <text x="556" y="324" class="dgnote">DL</text>
  <text x="556" y="66"  class="dgnote">SL</text>`,
 zones:[
   {label:"Wage rate",           x:106, y:44,  w:142, h:32, px:100, py:120},
   {label:"Quantity of labour",  x:436, y:348, w:176, h:32, px:500, py:340},
   {label:"Demand for labour",   x:352, y:290, w:184, h:32, px:460, py:271},
   {label:"Supply of labour",    x:344, y:70,  w:170, h:32, px:460, py:145},
   {label:"Equilibrium wage",    x:110, y:150, w:172, h:32, px:100, py:195},
   {label:"Level of employment", x:150, y:290, w:196, h:32, px:335, py:340}
 ]},

{id:"dg-externality", title:"A negative externality in production",
 topic:"Government and the Economy", sub:"Role of government & market failure",
 note:"Where production imposes costs on third parties, marginal social cost exceeds marginal private cost. The market over-produces at Qm rather than the socially optimal Qs.",
 art:`
  <line x1="100" y1="340" x2="600" y2="340" stroke="var(--line)" stroke-width="2"/>
  <line x1="100" y1="340" x2="100" y2="40" stroke="var(--line)" stroke-width="2"/>
  <line x1="130" y1="70"  x2="540" y2="320" stroke="var(--bad)" stroke-width="3"/>
  <line x1="130" y1="320" x2="540" y2="70" stroke="var(--good)" stroke-width="3"/>
  <line x1="130" y1="250" x2="470" y2="40" stroke="var(--gold)" stroke-width="3" stroke-dasharray="8 4"/>
  <circle cx="335" cy="195" r="6" fill="var(--accent2)"/>
  <circle cx="272" cy="156" r="6" fill="var(--gold)"/>
  <line x1="335" y1="195" x2="335" y2="340" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="272" y1="156" x2="272" y2="340" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <text x="556" y="324" class="dgnote">D</text>`,
 zones:[
   {label:"Marginal private cost",  x:344, y:80,  w:210, h:32, px:470, py:120},
   {label:"Marginal social cost",   x:150, y:52,  w:196, h:32, px:400, py:83},
   {label:"Market quantity (Qm)",   x:330, y:348, w:200, h:32, px:335, py:340},
   {label:"Socially optimal (Qs)",  x:112, y:348, w:196, h:32, px:272, py:340},
   {label:"Over-production",        x:150, y:220, w:170, h:32, px:300, py:250}
 ]},

{id:"dg-lorenz", title:"The Lorenz curve",
 topic:"Government and the Economy", sub:"Taxation, the budget & redistribution",
 note:"The Gini coefficient equals area A divided by (area A + area B). The further the curve sags from the diagonal, the greater the inequality.",
 art:`
  <line x1="110" y1="340" x2="560" y2="340" stroke="var(--line)" stroke-width="2"/>
  <line x1="110" y1="340" x2="110" y2="50" stroke="var(--line)" stroke-width="2"/>
  <path d="M110 340 L 520 60 Q 360 322, 110 340 Z" fill="rgba(255,206,84,.20)"/>
  <path d="M110 340 Q 360 322, 520 60" fill="none" stroke="var(--accent2)" stroke-width="3"/>
  <path d="M110 340 L 520 60" fill="none" stroke="var(--good)" stroke-width="2.5" stroke-dasharray="6 4"/>
  <text x="356" y="196" class="dgbig" text-anchor="middle">A</text>
  <text x="300" y="304" class="dgbig" text-anchor="middle">B</text>`,
 zones:[
   {label:"Line of equality",           x:392, y:44,  w:172, h:34, px:430, py:122},
   {label:"Lorenz curve",               x:166, y:140, w:152, h:34, px:358, py:246},
   {label:"Cumulative % of income",     x:126, y:60,  w:222, h:34, px:110, py:200},
   {label:"Cumulative % of population", x:296, y:352, w:252, h:34, px:330, py:340},
   {label:"Area A",                     x:150, y:198, w:112, h:34, px:302, py:238}
 ]},

{id:"dg-loanable-funds", title:"The market for loanable funds",
 topic:"Financial Markets", sub:"Interest rates & the Reserve Bank",
 note:"The interest rate is the price of money. Demand for funds comes from borrowers, supply from savers and lenders, and equilibrium sets the market interest rate.",
 art:`
  <line x1="100" y1="340" x2="600" y2="340" stroke="var(--line)" stroke-width="2"/>
  <line x1="100" y1="340" x2="100" y2="40" stroke="var(--line)" stroke-width="2"/>
  <line x1="130" y1="70"  x2="540" y2="320" stroke="var(--bad)" stroke-width="3"/>
  <line x1="130" y1="320" x2="540" y2="70" stroke="var(--good)" stroke-width="3"/>
  <line x1="230" y1="70"  x2="600" y2="296" stroke="var(--bad)" stroke-width="3" stroke-dasharray="8 4"/>
  <circle cx="335" cy="195" r="6" fill="var(--accent2)"/>
  <circle cx="392" cy="160" r="6" fill="var(--gold)"/>
  <line x1="100" y1="195" x2="335" y2="195" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>
  <line x1="100" y1="160" x2="392" y2="160" stroke="var(--ink2)" stroke-width="1.2" stroke-dasharray="4 3"/>`,
 zones:[
   {label:"Interest rate",         x:106, y:44,  w:158, h:32, px:100, py:110},
   {label:"Quantity of funds",     x:440, y:348, w:180, h:32, px:520, py:340},
   {label:"Demand for funds",      x:342, y:288, w:180, h:32, px:470, py:277},
   {label:"Supply of funds",       x:346, y:66,  w:166, h:32, px:470, py:152},
   {label:"Higher interest rate",  x:110, y:112, w:200, h:32, px:100, py:160}
 ]},
];
