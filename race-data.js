const notHeld = { winner: "Not Held", team: "Not Held" };

export const races2026 = [
  {
    round: 1,
    dateRange: "06 - 08 Mar",
    name: "Australian Grand Prix",
    country: "Australia",
    location: "Melbourne",
    circuit: "Albert Park Circuit",
    inauguralYear: 1985,
    blurb: "A fast opening round around Albert Park where lakeside straights meet technical braking zones and shifting grip.",
    lat: -37.8497,
    lon: 144.968,
    theme: { primary: "#ff6b35", secondary: "#0f6cbd", accent: "#ffd166" },
    layoutPath: "M20 76 C22 33 68 18 105 28 C131 36 138 67 121 86 C104 104 70 104 49 92 C34 84 18 94 20 76 Z",
    winners: [
      { year: 2025, winner: "George Russell", team: "Mercedes" },
      { year: 2024, winner: "Carlos Sainz", team: "Ferrari" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Charles Leclerc", team: "Ferrari" },
      { year: 2021, winner: "Not Held", team: "Not Held" }
    ]
  },
  {
    round: 2,
    dateRange: "13 - 15 Mar",
    name: "Chinese Grand Prix",
    country: "China",
    location: "Shanghai",
    circuit: "Shanghai International Circuit",
    inauguralYear: 2004,
    blurb: "A wide modern venue with one of the calendar's longest straights and a technical opening sequence that punishes overcommitment.",
    lat: 31.3389,
    lon: 121.22,
    theme: { primary: "#d7263d", secondary: "#1b1f3b", accent: "#f7b32b" },
    layoutPath: "M18 34 C27 12 58 9 72 24 C84 37 75 62 98 66 C120 70 130 92 112 99 C92 107 58 101 49 80 C42 64 13 57 18 34 Z",
    winners: [
      { year: 2025, winner: "Oscar Piastri", team: "McLaren" },
      { year: 2024, winner: "Max Verstappen", team: "Red Bull Racing" },
      notHeld,
      notHeld,
      notHeld
    ]
  },
  {
    round: 3,
    dateRange: "27 - 29 Mar",
    name: "Japanese Grand Prix",
    country: "Japan",
    location: "Suzuka",
    circuit: "Suzuka International Racing Course",
    inauguralYear: 1987,
    blurb: "Suzuka's figure-eight rhythm rewards complete commitment, especially through the Esses, Degners, and 130R.",
    lat: 34.8431,
    lon: 136.541,
    theme: { primary: "#e10600", secondary: "#f5f5f5", accent: "#111827" },
    layoutPath: "M53 16 C77 12 92 28 82 44 C72 60 49 66 49 84 C49 100 70 104 86 94 C102 84 103 58 87 45 C71 32 28 36 25 68 C23 95 49 107 71 102",
    winners: [
      { year: 2025, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2024, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2021, winner: "Valtteri Bottas", team: "Mercedes" }
    ]
  },
  {
    round: 4,
    dateRange: "01 - 03 May",
    name: "Miami Grand Prix",
    country: "United States",
    location: "Miami",
    circuit: "Miami International Autodrome",
    inauguralYear: 2022,
    blurb: "A hard-braking stadium circuit with long full-throttle runs, heavy heat, and a distinctly neon event identity.",
    lat: 25.9581,
    lon: -80.2389,
    theme: { primary: "#00c2ff", secondary: "#ff4d8d", accent: "#ffe66d" },
    layoutPath: "M19 60 C22 31 49 18 86 18 C117 18 133 34 133 53 C133 79 106 88 84 88 C63 88 54 103 38 103 C24 103 15 84 19 60 Z",
    winners: [
      { year: 2025, winner: "Oscar Piastri", team: "McLaren" },
      { year: 2024, winner: "Lando Norris", team: "McLaren" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Max Verstappen", team: "Red Bull Racing" },
      notHeld
    ]
  },
  {
    round: 5,
    dateRange: "22 - 24 May",
    name: "Canadian Grand Prix",
    country: "Canada",
    location: "Montreal",
    circuit: "Circuit Gilles Villeneuve",
    inauguralYear: 1978,
    blurb: "A stop-start lap built around chicanes, traction zones, and the constant threat of the Wall of Champions.",
    lat: 45.5006,
    lon: -73.5228,
    theme: { primary: "#d90429", secondary: "#2b2d42", accent: "#edf2f4" },
    layoutPath: "M23 47 C28 23 57 18 73 31 C86 42 93 66 112 66 C129 66 135 82 126 93 C117 104 93 102 78 92 C64 83 43 86 32 77 C22 69 19 58 23 47 Z",
    winners: [
      { year: 2025, winner: "George Russell", team: "Mercedes" },
      { year: 2024, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2021, winner: "Not Held", team: "Not Held" }
    ]
  },
  {
    round: 6,
    dateRange: "05 - 07 Jun",
    name: "Monaco Grand Prix",
    country: "Monaco",
    location: "Monte Carlo",
    circuit: "Circuit de Monaco",
    inauguralYear: 1950,
    blurb: "The calendar's most famous street circuit compresses walls, elevation, and precision into one relentless qualifying lap.",
    lat: 43.7347,
    lon: 7.4206,
    theme: { primary: "#d64550", secondary: "#1c2541", accent: "#f4d35e" },
    layoutPath: "M24 71 C24 46 48 27 73 27 C91 27 104 40 96 54 C88 69 75 62 68 74 C61 86 74 99 92 96 C110 93 119 74 110 58",
    winners: [
      { year: 2025, winner: "Lando Norris", team: "McLaren" },
      { year: 2024, winner: "Charles Leclerc", team: "Ferrari" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Sergio Perez", team: "Red Bull Racing" },
      { year: 2021, winner: "Max Verstappen", team: "Red Bull Racing" }
    ]
  },
  {
    round: 7,
    dateRange: "12 - 14 Jun",
    name: "Barcelona-Catalunya Grand Prix",
    country: "Spain",
    location: "Barcelona-Catalunya",
    circuit: "Circuit de Barcelona-Catalunya",
    inauguralYear: 1991,
    blurb: "A reference circuit for high-speed balance and tire management, now framed as a standalone Barcelona-Catalunya event.",
    lat: 41.5702,
    lon: 2.2611,
    theme: { primary: "#ffb703", secondary: "#1d3557", accent: "#e63946" },
    layoutPath: "M22 61 C22 32 48 18 78 18 C107 18 126 31 126 52 C126 71 111 80 92 80 C74 80 66 92 50 92 C33 92 22 81 22 61 Z",
    winners: [
      { year: 2025, winner: "Oscar Piastri", team: "McLaren" },
      { year: 2024, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2021, winner: "Lewis Hamilton", team: "Mercedes" }
    ]
  },
  {
    round: 8,
    dateRange: "26 - 28 Jun",
    name: "Austrian Grand Prix",
    country: "Austria",
    location: "Spielberg",
    circuit: "Red Bull Ring",
    inauguralYear: 1970,
    blurb: "A short, elevation-heavy lap where traction and braking precision compress the field and reward clean exits.",
    lat: 47.2197,
    lon: 14.7647,
    theme: { primary: "#ff6f00", secondary: "#b00020", accent: "#ffffff" },
    layoutPath: "M29 81 L54 22 L104 22 L120 50 L80 90 L45 90 Z",
    winners: [
      { year: 2025, winner: "George Russell", team: "Mercedes" },
      { year: 2024, winner: "George Russell", team: "Mercedes" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Charles Leclerc", team: "Ferrari" },
      { year: 2021, winner: "Max Verstappen", team: "Red Bull Racing" }
    ]
  },
  {
    round: 9,
    dateRange: "03 - 05 Jul",
    name: "British Grand Prix",
    country: "Great Britain",
    location: "Silverstone",
    circuit: "Silverstone Circuit",
    inauguralYear: 1950,
    blurb: "Silverstone strings together some of Formula 1's quickest corners with enough wind exposure to punish imprecision.",
    lat: 52.0733,
    lon: -1.0169,
    theme: { primary: "#3366ff", secondary: "#111827", accent: "#e10600" },
    layoutPath: "M18 49 C19 26 52 17 74 25 C89 31 96 48 110 48 C123 48 132 61 126 73 C120 85 100 88 87 80 C70 69 55 83 38 84 C25 85 18 68 18 49 Z",
    winners: [
      { year: 2025, winner: "Lando Norris", team: "McLaren" },
      { year: 2024, winner: "Lewis Hamilton", team: "Mercedes" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Carlos Sainz", team: "Ferrari" },
      { year: 2021, winner: "Lewis Hamilton", team: "Mercedes" }
    ]
  },
  {
    round: 10,
    dateRange: "17 - 19 Jul",
    name: "Belgian Grand Prix",
    country: "Belgium",
    location: "Spa-Francorchamps",
    circuit: "Circuit de Spa-Francorchamps",
    inauguralYear: 1950,
    blurb: "A sprawling lap through the Ardennes where elevation swings and split weather systems can change the race inside one sector.",
    lat: 50.4372,
    lon: 5.9714,
    theme: { primary: "#2d3142", secondary: "#bfc0c0", accent: "#ef8354" },
    layoutPath: "M46 92 C33 73 31 43 48 28 C67 11 97 15 105 36 C113 56 93 67 88 82 C82 100 59 110 46 92 Z",
    winners: [
      { year: 2025, winner: "Oscar Piastri", team: "McLaren" },
      { year: 2024, winner: "Lewis Hamilton", team: "Mercedes" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2021, winner: "Max Verstappen", team: "Red Bull Racing" }
    ]
  },
  {
    round: 11,
    dateRange: "24 - 26 Jul",
    name: "Hungarian Grand Prix",
    country: "Hungary",
    location: "Budapest",
    circuit: "Hungaroring",
    inauguralYear: 1986,
    blurb: "A technical ribbon outside Budapest where long corners and hot conditions place a premium on patience and balance.",
    lat: 47.5789,
    lon: 19.2486,
    theme: { primary: "#2a9d8f", secondary: "#e76f51", accent: "#f4a261" },
    layoutPath: "M22 66 C22 33 52 18 86 21 C116 24 131 48 120 69 C110 89 80 95 59 90 C37 85 22 84 22 66 Z",
    winners: [
      { year: 2025, winner: "Lando Norris", team: "McLaren" },
      { year: 2024, winner: "Oscar Piastri", team: "McLaren" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2021, winner: "Esteban Ocon", team: "Alpine" }
    ]
  },
  {
    round: 12,
    dateRange: "21 - 23 Aug",
    name: "Dutch Grand Prix",
    country: "Netherlands",
    location: "Zandvoort",
    circuit: "Circuit Zandvoort",
    inauguralYear: 1952,
    blurb: "Set in the dunes by the North Sea, Zandvoort mixes banking, compression, and narrow sight lines into a demanding lap.",
    lat: 52.3888,
    lon: 4.5409,
    theme: { primary: "#ff7b00", secondary: "#14213d", accent: "#ffffff" },
    layoutPath: "M23 53 C23 27 48 18 78 21 C106 24 124 42 119 63 C114 83 93 90 75 87 C60 84 53 98 40 96 C28 94 23 74 23 53 Z",
    winners: [
      { year: 2025, winner: "Oscar Piastri", team: "McLaren" },
      { year: 2024, winner: "Lando Norris", team: "McLaren" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2021, winner: "Max Verstappen", team: "Red Bull Racing" }
    ]
  },
  {
    round: 13,
    dateRange: "04 - 06 Sep",
    name: "Italian Grand Prix",
    country: "Italy",
    location: "Monza",
    circuit: "Autodromo Nazionale Monza",
    inauguralYear: 1950,
    blurb: "The Temple of Speed is still the low-drag benchmark, built around slipstreaming battles and brutal first-chicane commitments.",
    lat: 45.6205,
    lon: 9.2893,
    theme: { primary: "#008c45", secondary: "#cd212a", accent: "#f5f5f5" },
    layoutPath: "M24 78 L38 27 L104 27 L118 53 L96 84 L41 88 Z",
    winners: [
      { year: 2025, winner: "Charles Leclerc", team: "Ferrari" },
      { year: 2024, winner: "Charles Leclerc", team: "Ferrari" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2021, winner: "Daniel Ricciardo", team: "McLaren" }
    ]
  },
  {
    round: 14,
    dateRange: "11 - 13 Sep",
    name: "Spanish Grand Prix",
    country: "Spain",
    location: "Madrid",
    circuit: "Madring",
    inauguralYear: 2026,
    blurb: "Madrid's new hybrid venue brings an inaugural chapter to the schedule with a tighter urban rhythm and a fresh race identity.",
    lat: 40.4727,
    lon: -3.6167,
    theme: { primary: "#c1121f", secondary: "#f77f00", accent: "#fcbf49" },
    layoutPath: "M18 48 C18 25 42 16 72 18 C101 20 126 37 128 56 C131 80 109 94 83 92 C61 90 54 104 39 101 C24 98 18 76 18 48 Z",
    winners: [
      { year: 2025, winner: "Not Held", team: "Not Held" },
      { year: 2024, winner: "Not Held", team: "Not Held" },
      { year: 2023, winner: "Not Held", team: "Not Held" },
      { year: 2022, winner: "Not Held", team: "Not Held" },
      { year: 2021, winner: "Not Held", team: "Not Held" }
    ]
  },
  {
    round: 15,
    dateRange: "24 - 26 Sep",
    name: "Azerbaijan Grand Prix",
    country: "Azerbaijan",
    location: "Baku",
    circuit: "Baku City Circuit",
    inauguralYear: 2016,
    blurb: "A street circuit split between castle-wall precision and one of the longest flat-out sections in the championship.",
    lat: 40.3725,
    lon: 49.8533,
    theme: { primary: "#00a896", secondary: "#05668d", accent: "#f0f3bd" },
    layoutPath: "M31 88 C22 65 28 35 50 25 C75 13 109 27 109 50 C109 67 93 74 79 82 C64 90 38 105 31 88 Z",
    winners: [
      { year: 2025, winner: "Oscar Piastri", team: "McLaren" },
      { year: 2024, winner: "Oscar Piastri", team: "McLaren" },
      { year: 2023, winner: "Sergio Perez", team: "Red Bull Racing" },
      { year: 2022, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2021, winner: "Sergio Perez", team: "Red Bull Racing" }
    ]
  },
  {
    round: 16,
    dateRange: "09 - 11 Oct",
    name: "Singapore Grand Prix",
    country: "Singapore",
    location: "Marina Bay",
    circuit: "Marina Bay Street Circuit",
    inauguralYear: 2008,
    blurb: "A humid night race built on relentless corner sequences, safety-car jeopardy, and no margin for mistakes under the lights.",
    lat: 1.2914,
    lon: 103.8637,
    theme: { primary: "#6f2dbd", secondary: "#00b4d8", accent: "#f72585" },
    layoutPath: "M20 61 C20 26 46 17 80 20 C111 23 129 42 126 66 C123 87 96 93 75 88 C58 84 46 101 31 97 C20 94 20 74 20 61 Z",
    winners: [
      { year: 2025, winner: "Lando Norris", team: "McLaren" },
      { year: 2024, winner: "Lando Norris", team: "McLaren" },
      { year: 2023, winner: "Carlos Sainz", team: "Ferrari" },
      { year: 2022, winner: "Sergio Perez", team: "Red Bull Racing" },
      { year: 2021, winner: "Not Held", team: "Not Held" }
    ]
  },
  {
    round: 17,
    dateRange: "23 - 25 Oct",
    name: "United States Grand Prix",
    country: "United States",
    location: "Austin",
    circuit: "Circuit of The Americas",
    inauguralYear: 2012,
    blurb: "Austin mixes elevation change with a sequence of inspired corners that range from Silverstone-style sweepers to stadium hairpins.",
    lat: 30.1328,
    lon: -97.6411,
    theme: { primary: "#1d4ed8", secondary: "#b91c1c", accent: "#f8fafc" },
    layoutPath: "M24 75 C24 39 55 16 91 21 C118 24 131 45 122 64 C113 83 95 77 78 83 C62 90 59 103 43 101 C29 99 24 88 24 75 Z",
    winners: [
      { year: 2025, winner: "Charles Leclerc", team: "Ferrari" },
      { year: 2024, winner: "Charles Leclerc", team: "Ferrari" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2021, winner: "Max Verstappen", team: "Red Bull Racing" }
    ]
  },
  {
    round: 18,
    dateRange: "30 Oct - 01 Nov",
    name: "Mexico City Grand Prix",
    country: "Mexico",
    location: "Mexico City",
    circuit: "Autodromo Hermanos Rodriguez",
    inauguralYear: 1963,
    blurb: "At altitude the cars shed drag but fight for cooling, turning Mexico City into one of the calendar's most unusual engineering tests.",
    lat: 19.4042,
    lon: -99.0907,
    theme: { primary: "#006847", secondary: "#ce1126", accent: "#f2f2f2" },
    layoutPath: "M18 58 C18 29 43 18 80 22 C111 25 126 43 126 62 C126 82 108 96 83 94 C54 92 44 84 30 81 C21 79 18 69 18 58 Z",
    winners: [
      { year: 2025, winner: "Carlos Sainz", team: "Williams" },
      { year: 2024, winner: "Carlos Sainz", team: "Ferrari" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2021, winner: "Max Verstappen", team: "Red Bull Racing" }
    ]
  },
  {
    round: 19,
    dateRange: "06 - 08 Nov",
    name: "Sao Paulo Grand Prix",
    country: "Brazil",
    location: "Interlagos",
    circuit: "Autodromo Jose Carlos Pace",
    inauguralYear: 1973,
    blurb: "Interlagos remains a short anti-clockwise classic where weather, elevation, and overtaking all show up in the same afternoon.",
    lat: -23.7036,
    lon: -46.6997,
    theme: { primary: "#009739", secondary: "#ffdf00", accent: "#002776" },
    layoutPath: "M21 61 C21 34 47 21 79 21 C104 21 120 33 120 50 C120 67 107 76 92 76 C74 76 62 92 45 92 C29 92 21 78 21 61 Z",
    winners: [
      { year: 2025, winner: "George Russell", team: "Mercedes" },
      { year: 2024, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "George Russell", team: "Mercedes" },
      { year: 2021, winner: "Lewis Hamilton", team: "Mercedes" }
    ]
  },
  {
    round: 20,
    dateRange: "19 - 21 Nov",
    name: "Las Vegas Grand Prix",
    country: "United States",
    location: "Las Vegas",
    circuit: "Las Vegas Strip Circuit",
    inauguralYear: 2023,
    blurb: "A high-speed night race through the Strip corridor where long straights meet heavy stops in cool desert air.",
    lat: 36.1162,
    lon: -115.1745,
    theme: { primary: "#ff006e", secondary: "#3a86ff", accent: "#fb5607" },
    layoutPath: "M16 48 L31 27 L113 27 L132 49 L111 87 L31 87 Z",
    winners: [
      { year: 2025, winner: "George Russell", team: "Mercedes" },
      { year: 2024, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      notHeld,
      notHeld
    ]
  },
  {
    round: 21,
    dateRange: "27 - 29 Nov",
    name: "Qatar Grand Prix",
    country: "Qatar",
    location: "Lusail",
    circuit: "Lusail International Circuit",
    inauguralYear: 2021,
    blurb: "Lusail's floodlit medium-speed corners put front-end confidence and tire management at the center of the weekend.",
    lat: 25.49,
    lon: 51.4542,
    theme: { primary: "#8d1b3d", secondary: "#d4a373", accent: "#fefae0" },
    layoutPath: "M25 71 C25 38 53 18 84 21 C111 24 127 41 127 61 C127 82 109 92 90 89 C69 86 62 99 46 99 C31 99 25 87 25 71 Z",
    winners: [
      { year: 2025, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2024, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      notHeld,
      { year: 2021, winner: "Lewis Hamilton", team: "Mercedes" }
    ]
  },
  {
    round: 22,
    dateRange: "04 - 06 Dec",
    name: "Abu Dhabi Grand Prix",
    country: "United Arab Emirates",
    location: "Yas Island",
    circuit: "Yas Marina Circuit",
    inauguralYear: 2009,
    blurb: "A twilight finale on Yas Island where smooth tarmac, long traction zones, and strategic timing frame the season closer.",
    lat: 24.4672,
    lon: 54.6031,
    theme: { primary: "#00b4d8", secondary: "#1d3557", accent: "#ffd166" },
    layoutPath: "M20 70 C20 37 45 18 82 21 C112 24 127 40 127 61 C127 83 110 95 85 92 C61 89 53 101 38 98 C26 96 20 84 20 70 Z",
    winners: [
      { year: 2025, winner: "Lando Norris", team: "McLaren" },
      { year: 2024, winner: "Lando Norris", team: "McLaren" },
      { year: 2023, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2022, winner: "Max Verstappen", team: "Red Bull Racing" },
      { year: 2021, winner: "Max Verstappen", team: "Red Bull Racing" }
    ]
  }
];
