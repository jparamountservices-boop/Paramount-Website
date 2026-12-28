/**
 * Construction services — rendered as sections on the single /construction/ page
 * (not separate pages yet; the brief gives a service its own page only once there
 * are 2–3 finished projects with photos). The Construction nav dropdown jumps to
 * each section by slug.
 */
export interface ConstructionSection {
  slug: string;
  label: string;
  body: string;
  /** Optional internal links rendered under the section. */
  links?: { label: string; href: string }[];
}

export const constructionMinimum = '$15,000';

export const constructionSections: ConstructionSection[] = [
  {
    slug: 'home-additions',
    label: 'Home Additions',
    body: 'Add the square footage your family needs — a bigger kitchen, a primary suite, a bonus room or a second story. We handle the plans and permits, the foundation, framing, and the tie-in to your existing roofline and systems, so the addition looks like it was always part of the house.',
  },
  {
    slug: 'kitchen-remodels',
    label: 'Kitchen Remodels',
    body: 'From a refresh to taking the kitchen down to the studs — layout, cabinets, counters, lighting, and the plumbing and electrical behind the walls. We manage the trades so it all comes together on one schedule and one plan.',
  },
  {
    slug: 'bathroom-remodels',
    label: 'Bathroom Remodels',
    body: 'Primary baths, guest baths and additions — tile, fixtures and vanities, plus the waterproofing and ventilation that keep a bathroom sound for the long haul. The plumbing and electrical are coordinated up front, not figured out mid-project.',
  },
  {
    slug: 'basement-finishing',
    label: 'Basement Finishing',
    body: 'Turn unfinished square footage into real living space — framing, egress, electrical, HVAC and finishes. We plan the moisture control and drainage first, because a finished basement is only as good as how it handles water.',
  },
  {
    slug: 'garages',
    label: 'Garages — Attached & Detached',
    body: 'New attached or detached garages, from the slab and footings up through framing, doors and electrical. We can match the look to your house or build a clean standalone shop.',
  },
  {
    slug: 'whole-home-remodels',
    label: 'Whole-Home Remodels',
    body: 'A top-to-bottom renovation planned as one project — layout changes, structural work, systems and finishes throughout. One plan and one point of contact, instead of juggling separate trades yourself.',
  },
  {
    slug: 'sunrooms',
    label: 'Sunrooms & Four-Season Rooms',
    body: 'Bring the outdoors in with a sunroom or an insulated four-season room — foundation, structure, glazing, and the heating and cooling that make it usable all year, not just in spring and fall.',
  },
  {
    slug: 'in-law-suites',
    label: 'In-Law Suites & Garage Apartments',
    body: 'Add a private living space for family or rental income — a suite within the home, an addition, or an apartment over the garage, with its own bath and kitchenette planned to code.',
  },
  {
    slug: 'workshops-pole-barns',
    label: 'Workshops & Pole Barns',
    body: 'Detached workshops, pole barns and outbuildings — the slab, the structure and the electrical for the space you need, whether it is storage, a shop or a hobby barn.',
    links: [
      { label: 'Pole barn foundations', href: '/concrete/pole-barn-foundations/' },
      { label: 'Garage foundations', href: '/concrete/garage-foundations/' },
    ],
  },
];
