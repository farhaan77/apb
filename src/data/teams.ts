export type Team = { id: string; name: string; short: string; color: string; company: string; motto: string; shape: number };
export const teams: Team[] = [
  { id: 'ss', name: 'Studio Smashers', short: 'SS', color: '#4285FF', company: 'Studio North Collective', motto: 'Built to create. Born to smash.', shape: 0 },
  { id: 'dt', name: 'Design Titans', short: 'DT', color: '#FF914D', company: 'Titan Design House', motto: 'Think bigger. Play bolder.', shape: 1 },
  { id: 'ua', name: 'Urban Aces', short: 'UA', color: '#B598FF', company: 'Urban Form Studio', motto: 'Our city. Our court.', shape: 2 },
  { id: 'bw', name: 'Blueprint Warriors', short: 'BW', color: '#42D4E8', company: 'Blueprint Atelier', motto: 'Every great win starts with a plan.', shape: 3 },
  { id: 'sp', name: 'Space Strikers', short: 'SP', color: '#FF727B', company: 'Space & Story Interiors', motto: 'Make space for greatness.', shape: 4 },
  { id: 'ff', name: 'Form & Force', short: 'FF', color: '#EFC75E', company: 'Formworks Design Co.', motto: 'Precision in form. Power in play.', shape: 5 },
  { id: 'ar', name: 'Arch Rivals', short: 'AR', color: '#48D6A2', company: 'Arc & Axis Architects', motto: 'A new angle on winning.', shape: 6 },
  { id: 'gk', name: 'Grid Kings', short: 'GK', color: '#BAC7D8', company: 'Gridline Spaces', motto: 'Own every inch.', shape: 7 },
];
export const teamById = (id: string) => teams.find(team => team.id === id)!;
