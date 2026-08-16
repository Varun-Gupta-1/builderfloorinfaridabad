export type Locality = {
  slug: string;
  name: string;
  description: string;
  /** Distinct long-form copy per locality — these pages must not read as templates. */
  overview: string;
  bestFor: string;
  priceFrom: string;
  connectivity: string;
  highlights: string[];
  nearby: string[];
  seoTitle: string;
  seoDescription: string;
};

export const localities: Locality[] = [
  {
    slug: 'sector-15',
    name: 'Sector 15',
    description: 'High-demand builder floors near schools, shopping and premium amenities in Sector 15 Faridabad.',
    overview:
      'Sector 15 is the address most Faridabad buyers name first. It is fully built out, so what you see is what you get: tree-lined streets, the Sector 15 market for daily needs, and a set of long-established schools within walking distance of most plots. Builder floors here are typically 3BHK and 4BHK units in low-rise buildings with a lift and covered parking, and because supply is fixed, resale is quicker here than anywhere else in the city. The trade-off is price — Sector 15 carries the highest per-square-foot rate in Faridabad, and ground floors with a lawn command a clear premium over the units above them.',
    bestFor: 'Families who want mature infrastructure and the strongest resale liquidity in Faridabad.',
    priceFrom: '₹1.6 Cr',
    connectivity: 'Close to Mathura Road and the Old Faridabad metro station on the Violet Line, with a short run to the Delhi border.',
    highlights: ['Established schools within walking distance', 'Sector 15 market for daily needs', 'Fastest resale in the city'],
    nearby: ['sector-14', 'sector-21', 'sector-37'],
    seoTitle: 'Builder Floors in Sector 15 Faridabad | Prices & Listings',
    seoDescription:
      'Builder floors in Sector 15 Faridabad from ₹1.6 Cr — 3BHK and 4BHK independent floors near the Sector 15 market and top schools, with verified titles and quick resale demand.'
  },
  {
    slug: 'sector-14',
    name: 'Sector 14',
    description: 'Well-connected builder floors in Sector 14 Faridabad with strong schools and steady growth.',
    overview:
      'Sector 14 sits immediately next to Sector 15 and shares much of its character, at a slightly softer price. It is a school-heavy sector, which is exactly why families gravitate here — several of the city’s better-known institutions are inside the sector or a few minutes away. Plot sizes tend to be generous, so floors here often come with wider frontages and better cross-ventilation than newer construction elsewhere. The proximity to the Delhi border and Mathura Road makes it one of the more practical sectors for anyone commuting north each morning.',
    bestFor: 'Buyers with school-age children who want an established sector without Sector 15 pricing.',
    priceFrom: '₹1.5 Cr',
    connectivity: 'Direct access to Mathura Road and the metro corridor; the Delhi border is roughly twenty minutes off-peak.',
    highlights: ['Dense cluster of reputed schools', 'Wide plots and generous frontages', 'Short commute towards Delhi'],
    nearby: ['sector-15', 'sector-21', 'sector-37'],
    seoTitle: 'Builder Floors in Sector 14 Faridabad | 3BHK & 4BHK Floors',
    seoDescription:
      'Builder floors in Sector 14 Faridabad from ₹1.5 Cr — spacious 3BHK and 4BHK independent floors in a school-heavy, established sector close to Mathura Road and the Delhi border.'
  },
  {
    slug: 'sector-21',
    name: 'Sector 21',
    description: 'Quiet, landscaped builder floor pockets and local services in Sector 21 Faridabad.',
    overview:
      'Sector 21 is the calmest of the established sectors. Through traffic largely bypasses it, so the internal streets stay quiet, and the sector’s sub-blocks are laid out around green pockets rather than main roads. Builder floors here are usually newer than in Sector 14 and 15 — many are rebuilds on older plots — which means modern layouts, better fittings and lifts as standard. Buyers who find Sector 15 too busy and Greater Faridabad too far out tend to end up here.',
    bestFor: 'Buyers who want established-sector convenience with newer construction and quieter streets.',
    priceFrom: '₹1.4 Cr',
    connectivity: 'Well linked to Mathura Road and the Bata Chowk metro area, with easy movement across old Faridabad.',
    highlights: ['Quiet internal streets, little through traffic', 'Newer rebuilds with modern layouts', 'Green pockets between sub-blocks'],
    nearby: ['sector-15', 'sector-14', 'sector-37'],
    seoTitle: 'Builder Floors in Sector 21 Faridabad | Quiet Residential Sector',
    seoDescription:
      'Builder floors in Sector 21 Faridabad from ₹1.4 Cr — newer 3BHK independent floors on quiet, landscaped streets with lift and covered parking in an established sector.'
  },
  {
    slug: 'sector-37',
    name: 'Sector 37',
    description: 'Central Faridabad sector with parks, schools and well-planned builder floor streets.',
    overview:
      'Sector 37 occupies the middle ground between old Faridabad and the newer 80s sectors, which is its main appeal — you can reach either end of the city without a long drive. It is a planned, well-serviced sector with good parks and a solid mix of schools, and the builder floor stock ranges from older three-storey buildings to recent construction with lift and stilt parking. Pricing sits meaningfully below Sector 15 while keeping most of the everyday convenience.',
    bestFor: 'Buyers balancing budget against location who do not want to commit to either end of the city.',
    priceFrom: '₹1.2 Cr',
    connectivity: 'Central position with quick access to both the Mathura Road corridor and the roads heading to Greater Faridabad.',
    highlights: ['Central to both halves of the city', 'Good parks and school options', 'Mid-range pricing with full amenities'],
    nearby: ['sector-21', 'sector-15', 'neharpar'],
    seoTitle: 'Builder Floors in Sector 37 Faridabad | Central & Family-Friendly',
    seoDescription:
      'Builder floors in Sector 37 Faridabad from ₹1.2 Cr — centrally located 3BHK independent floors near parks and schools, with easy access to both old and Greater Faridabad.'
  },
  {
    slug: 'neharpar',
    name: 'Neharpar',
    description: 'The value entry point for independent floors in Faridabad, with growing infrastructure.',
    overview:
      'Neharpar — the belt running across the newer sectors on the far side of the Agra Canal — is where Faridabad’s builder floor prices start. It is the obvious choice for first-time buyers and investors who want an independent floor rather than a flat, and who are willing to accept infrastructure that is still filling in. Roads are wide, plots are regular, and the newer buildings come with lift, stilt parking and gated access as standard. Retail and schools have expanded steadily over the last few years, and proximity to the expressway keeps demand rising.',
    bestFor: 'First-time buyers and investors looking for the lowest entry price on an independent floor.',
    priceFrom: '₹85 Lakh',
    connectivity: 'Good road links across the canal into old Faridabad, and a short run to the Delhi–Mumbai Expressway.',
    highlights: ['Lowest entry price in the city', 'Wide roads and regular plot sizes', 'Retail and schools expanding steadily'],
    nearby: ['greater-faridabad', 'sector-37', 'sector-21'],
    seoTitle: 'Builder Floors in Neharpar Faridabad | Affordable Independent Floors',
    seoDescription:
      'Builder floors in Neharpar Faridabad from ₹85 lakh — the most affordable 3BHK independent floors in the city, with lift, stilt parking and gated access on wide planned roads.'
  },
  {
    slug: 'greater-faridabad',
    name: 'Greater Faridabad',
    description: 'Newer builder floor stock across Sectors 75–89 with modern layouts and expressway access.',
    overview:
      'Greater Faridabad covers the newer sectors, roughly 75 through 89, and it is where most of the city’s current construction is happening. The appeal is straightforward: newer buildings, planned sector layouts, wider roads and noticeably more square footage per rupee than old Faridabad. Projects here are typically gated, with lift, covered parking and a shared green area, and 4BHK configurations are more common than they are in the older sectors. The Delhi–Mumbai Expressway on one side and the Faridabad–Noida–Ghaziabad road on the other make it practical for buyers working across NCR rather than only towards Delhi.',
    bestFor: 'Buyers who want new construction, larger layouts and the best price per square foot.',
    priceFrom: '₹95 Lakh',
    connectivity: 'Direct access to the Delhi–Mumbai Expressway and the FNG corridor towards Noida and Greater Noida.',
    highlights: ['Newest construction in the city', 'More space per rupee than old Faridabad', 'Expressway and FNG connectivity'],
    nearby: ['neharpar', 'sector-37', 'sector-15'],
    seoTitle: 'Builder Floors in Greater Faridabad | Sectors 75–89 Prices',
    seoDescription:
      'Builder floors in Greater Faridabad from ₹95 lakh — new-construction 3BHK and 4BHK independent floors across Sectors 79 to 89 with expressway access, lift and covered parking.'
  }
];

export function getLocality(slug: string) {
  return localities.find((locality) => locality.slug === slug);
}
