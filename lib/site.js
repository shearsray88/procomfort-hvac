// Shared facts and copy for the ProComfort HVAC site.

export const SITE = {
  name: 'ProComfort HVAC',
  url: 'https://procomfort-hvac.vercel.app',
  phone: '(303) 555-0182',
  tel: '+13035550182',
  email: 'info@procomforthvac.com',
};

export const NAV = [
  { href: '/', label: 'Home' },
  { href: '/heating', label: 'Heating' },
  { href: '/cooling', label: 'Cooling' },
  { href: '/maintenance-club', label: 'Maintenance Club' },
];

// Typical arrival windows, by hour in Denver. Shown as typical, never as a promise.
export function etaFor(date = new Date()) {
  let hour = 12;
  try {
    hour = parseInt(
      new Intl.DateTimeFormat('en-US', { hour: 'numeric', hour12: false, timeZone: 'America/Denver' }).format(date),
      10
    ) % 24;
  } catch (e) {}
  if (hour >= 7 && hour < 17) return { lo: 45, hi: 75, label: 'Daytime crews' };
  if (hour >= 17 && hour < 22) return { lo: 60, hi: 90, label: 'Evening crews' };
  return { lo: 75, hi: 120, label: 'Overnight crews' };
}

export const SERVICES_HEAT = [
  { name: 'Furnace repair', note: 'Diagnostic applied to the repair', price: '$89', time: 'Most fixed same visit' },
  { name: 'Furnace replacement', note: 'High-efficiency, sized to your home', price: '$4,900', time: '1 day' },
  { name: 'Heat pump install', note: 'Cold-climate models for the Front Range', price: '$9,800', time: '1 to 2 days' },
  { name: 'Boiler and radiant service', note: 'Annual service and repair', price: '$179', time: '2 hours' },
  { name: 'Smart thermostat setup', note: 'Wired in and tested with your system', price: '$249', time: '1 hour' },
  { name: 'Duct and airflow check', note: 'Find the cold rooms and the leaks', price: '$149', time: '90 minutes' },
];

export const SERVICES_COOL = [
  { name: 'AC repair', note: 'Diagnostic applied to the repair', price: '$89', time: 'Most fixed same visit' },
  { name: 'AC replacement', note: 'Sized for altitude, not just square feet', price: '$6,400', time: '1 day' },
  { name: 'Heat pump install', note: 'Heats and cools from one system', price: '$9,800', time: '1 to 2 days' },
  { name: 'Ductless mini-split', note: 'For additions, attics and older homes', price: '$4,200', time: '1 day per zone' },
  { name: 'Duct sealing', note: 'Stop cooling the attic instead of the house', price: '$690', time: 'Half day' },
  { name: 'Whole-home humidity control', note: 'Dry Colorado air, handled', price: '$449', time: '3 hours' },
];

export const FAQ_HOME = [
  {
    q: 'How long should a furnace or AC last in Colorado?',
    a: 'A gas furnace usually lasts 15 to 20 years and a central AC 12 to 17. Colorado is hard on equipment: big temperature swings, dry air, dust and thin air all add wear. Yearly service is the single best way to reach the long end of those ranges.',
  },
  {
    q: 'What size system does my house need?',
    a: 'Square footage is only the starting point. Windows, insulation, how many floors you have and your elevation all change the answer, and an oversized system wears out faster and keeps the house less comfortable. Try the sizing tool on this page for a quick estimate, then we confirm with a proper load calculation at your home.',
  },
  {
    q: 'My AC is freezing up. What is going on?',
    a: 'Ice on the indoor coil almost always comes from restricted airflow (a clogged filter or blocked vents) or low refrigerant. Turn the AC off and run the fan to melt the ice, replace the filter, and if it freezes again, book a visit so we can find the cause instead of the symptom.',
  },
  {
    q: 'How often should I change the filter?',
    a: 'A standard 1-inch filter every 1 to 3 months, sooner if you have pets or a dusty season. Thicker 4-inch media filters can go 6 to 12 months. The filter gauge in the ProComfort Home app can remind you.',
  },
  {
    q: 'Should I repair or replace an older system?',
    a: 'A useful rule of thumb: multiply the system age by the repair quote. If the number is above about $5,000, replacement usually makes more sense. The repair-or-replace helper on the Heating page walks through it with a few quick questions.',
  },
  {
    q: 'My furnace keeps turning on and off. Is that dangerous?',
    a: 'Short cycling is usually a dirty filter, a failing flame sensor or an oversized unit, and most causes are inexpensive to fix. If you ever smell gas or a carbon monoxide alarm sounds, leave the house and call 911 first, then call us.',
  },
  {
    q: 'Are there rebates for new equipment?',
    a: 'Utility rebates and federal tax credits can apply to heat pumps and high-efficiency equipment. The programs change often, so we check what is current for your address and put it in writing on your quote.',
  },
  {
    q: 'What happens when I book a visit?',
    a: 'You pick a window and we confirm it by text. The technician arrives, finds the problem, and gives you the price in writing before any work starts. You can follow the technician on a live map in the ProComfort Home app.',
  },
];

export const FAQ_CLUB = [
  {
    q: 'What is included in a Club visit?',
    a: 'A full 21-point tune-up on your heating in the fall and your cooling in the spring: combustion and safety checks, coil and drain cleaning, electrical and refrigerant checks, filter change and a written report with photos.',
  },
  {
    q: 'Can I cancel any time?',
    a: 'Yes. Monthly members can cancel with no fee before the next billing date. Annual members can cancel for a prorated refund of unused visits.',
  },
  {
    q: 'Does Priority dispatch really skip the line?',
    a: 'On a busy cold night, Priority members are scheduled ahead of non-members for the same type of call. It does not change safety calls, which always come first.',
  },
  {
    q: 'I have two systems. Can I cover both?',
    a: 'Yes. A second system is added to either plan for a flat monthly amount, and we visit both on the same trip.',
  },
];

// Service area: x/y are positions on a 1000 x 640 sketch map (not to scale).
export const CITIES = [
  { n: 'Boulder', x: 330, y: 120, z: 'outer' },
  { n: 'Broomfield', x: 450, y: 172, z: 'outer' },
  { n: 'Westminster', x: 470, y: 222, z: 'core' },
  { n: 'Thornton', x: 560, y: 200, z: 'core' },
  { n: 'Arvada', x: 405, y: 262, z: 'core' },
  { n: 'Golden', x: 320, y: 322, z: 'outer' },
  { n: 'Wheat Ridge', x: 440, y: 298, z: 'core' },
  { n: 'Lakewood', x: 410, y: 355, z: 'core' },
  { n: 'Denver', x: 530, y: 330, z: 'hq' },
  { n: 'Aurora', x: 670, y: 318, z: 'core' },
  { n: 'Englewood', x: 520, y: 395, z: 'core' },
  { n: 'Littleton', x: 450, y: 440, z: 'outer' },
  { n: 'Centennial', x: 590, y: 448, z: 'outer' },
  { n: 'Highlands Ranch', x: 500, y: 500, z: 'outer' },
  { n: 'Parker', x: 700, y: 520, z: 'outer' },
  { n: 'Castle Rock', x: 575, y: 585, z: 'outer' },
];

export const NEEDS = [
  { id: 'heating', label: 'Heating problem', hint: 'No heat, strange noises, short cycling' },
  { id: 'cooling', label: 'Cooling problem', hint: 'Warm air, ice, leaks, loud outdoor unit' },
  { id: 'tuneup', label: 'Tune-up', hint: 'Seasonal check and filter change' },
  { id: 'install', label: 'New system', hint: 'Replace or upgrade equipment' },
  { id: 'club', label: 'Join the Maintenance Club', hint: 'Two visits a year, priority dispatch' },
  { id: 'unsure', label: 'Not sure yet', hint: 'Tell us what you notice and we will sort it out' },
];

export const URGENCY = [
  { id: 'now', label: 'Right now', hint: 'No heat, no cooling, or a safety concern' },
  { id: 'today', label: 'Today', hint: 'Uncomfortable, but we can wait a few hours' },
  { id: 'week', label: 'This week', hint: 'It works, but something is off' },
  { id: 'flex', label: 'Flexible', hint: 'Pick the easiest window for me' },
];
