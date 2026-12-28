/**
 * Service-area (city) data. Each city page is genuinely differentiated with
 * local context (neighborhoods, terrain, notes) to avoid thin/duplicate content.
 * Preserves the existing indexed slug pattern: /service-area/{city}/.
 */

export interface ServiceArea {
  slug: string;
  city: string;
  county: string;
  title: string;
  metaDescription: string;
  h1: string;
  heroSubhead: string;
  primaryKeyword: string;
  intro: string[];
  localAngle: string[]; // unique local content: terrain, neighborhoods, demand
  faqs: { q: string; a: string }[];
}

export const serviceAreas: ServiceArea[] = [
  {
    slug: 'knoxville',
    city: 'Knoxville',
    county: 'Knox County',
    title: 'Concrete & Outdoor Living in Knoxville, TN | Service Area | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in Knoxville, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Serving Knoxville, TN: Driveways, Patios & Outdoor Living',
    heroSubhead:
      'Our home base. From Bearden to Halls, we build concrete and hardscapes engineered for Knoxville’s clay soil and freeze-thaw winters.',
    primaryKeyword: 'concrete contractor Knoxville TN',
    intro: [
      'Knoxville is home for Paramount, and we know exactly what our soil and weather do to a poorly-built slab or wall. The clay holds water, the winters freeze and thaw, and the hills mean drainage and grading matter on almost every project.',
      'We build driveways, patios, paver installations, retaining walls and fire features across Knoxville and all of Knox County — from established neighborhoods like Sequoyah Hills, Bearden and Fountain City to newer developments in West Knox and Hardin Valley.',
    ],
    localAngle: [
      'Knoxville’s older neighborhoods often mean tearing out and rebuilding aging concrete on lots that have settled for decades — base prep and drainage are everything.',
      'The rolling terrain across Knox County makes retaining walls and proper grading a common need, especially on hillside lots off the ridgelines.',
    ],
    faqs: [
      {
        q: 'What areas of Knoxville do you serve?',
        a: 'All of Knox County — West Knoxville, Bearden, Sequoyah Hills, Fountain City, Halls, Powell, Hardin Valley, Farragut and everywhere in between — plus surrounding counties across East Tennessee.',
      },
    ],
  },
  {
    slug: 'farragut',
    city: 'Farragut',
    county: 'Knox County',
    title: 'Outdoor Living & Concrete in Farragut, TN | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in Farragut, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in Farragut, TN',
    heroSubhead:
      'Premium patios, paver driveways and outdoor living for Farragut and West Knox homes — built to the standard the neighborhood expects.',
    primaryKeyword: 'concrete contractor Farragut TN',
    intro: [
      'Farragut homeowners tend to want outdoor spaces that match their homes — and HOAs that expect the work to be done right. We design and build premium patios, paver driveways, retaining walls and complete outdoor living spaces throughout Farragut and West Knox County.',
      'From subdivisions off Kingston Pike to lakeside properties near Fort Loudoun, we handle the design, drainage and craftsmanship that hold up and add real value.',
    ],
    localAngle: [
      'Farragut’s newer, higher-end homes are a natural fit for paver patios, fire pits and stamped-concrete work that complements the architecture.',
      'Lakeside and sloped lots near the Tennessee River often need engineered retaining walls and serious drainage planning.',
    ],
    faqs: [
      {
        q: 'Do you work within Farragut HOA and permit requirements?',
        a: 'Yes. We’re used to working within Farragut’s HOA guidelines and town permitting, and we build to code. Taller retaining walls that need an engineered design are no problem — if you don’t already have an engineer, we can connect you with a good one.',
      },
    ],
  },
  {
    slug: 'west-knoxville',
    city: 'West Knoxville',
    county: 'Knox County',
    title: 'Outdoor Living & Concrete in West Knoxville, TN | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in West Knoxville, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in West Knoxville, TN',
    heroSubhead:
      'Patios, driveways and outdoor living across West Knox — Bearden, Cedar Bluff, Hardin Valley and beyond.',
    primaryKeyword: 'concrete contractor West Knoxville TN',
    intro: [
      'West Knoxville is where a lot of our work happens — Bearden, Cedar Bluff, Hardin Valley, Rocky Hill and the growing corridors off Kingston Pike and Northshore. These are neighborhoods where a well-built patio or paver driveway is both a lifestyle upgrade and a real resale asset.',
      'We handle everything from replacing a cracked driveway to designing a full backyard with a paver patio, retaining wall and fire feature.',
    ],
    localAngle: [
      'Hardin Valley’s rapid growth means many new-construction homes with builder-grade basics ready for an upgraded patio, driveway or outdoor living space.',
      'Established West Knox neighborhoods often need concrete tear-out and replacement done cleanly around mature landscaping.',
    ],
    faqs: [
      {
        q: 'Can you upgrade a builder-grade backyard?',
        a: 'Absolutely — that’s one of our most common projects in West Knox. We turn a bare builder-grade patio and yard into a designed outdoor living space with paving, walls, fire features and more.',
      },
    ],
  },
  {
    slug: 'hardin-valley',
    city: 'Hardin Valley',
    county: 'Knox County',
    title: 'Outdoor Living & Concrete in Hardin Valley, TN | Paramount Design & Build',
    metaDescription:
      'Concrete driveways, patios, pavers and outdoor living in Hardin Valley, TN. Projects start at $5,000. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in Hardin Valley, TN',
    heroSubhead:
      'New-construction patios, driveways, retaining walls and full backyard builds across Hardin Valley and the Pellissippi corridor.',
    primaryKeyword: 'concrete contractor Hardin Valley TN',
    intro: [
      'Hardin Valley is one of the fastest-growing corners of Knox County, which means a lot of newer homes on graded lots with builder-grade basics — the perfect starting point for an upgraded driveway, a real patio, or a full outdoor living space. We work throughout Hardin Valley, from the subdivisions off Hardin Valley Road to the Pellissippi corridor.',
      'Because so many of these lots were cut and filled during construction, the grading and drainage underneath matter as much as the finish on top. We build the base right first, then the driveway, patio, walls or outdoor kitchen on top of it.',
    ],
    localAngle: [
      'New-construction Hardin Valley homes often come with a small builder patio and a sloped, graded backyard — ideal for a retaining wall and a proper outdoor living space.',
      'Fast-draining, cut-and-fill lots make compaction and drainage the make-or-break details on driveways and patios here.',
    ],
    faqs: [
      {
        q: 'Do you need to come out first?',
        a: 'No — call or text (865) 237-9770 a few photos of your space and we’ll give you a ballpark over the phone. We only schedule a site visit once a project looks like a fit.',
      },
      {
        q: 'Do you work on new-construction Hardin Valley homes?',
        a: 'Constantly. Upgrading a builder-grade patio and backyard into a real outdoor living space is one of our most common Hardin Valley projects.',
      },
    ],
  },
  {
    slug: 'maryville',
    city: 'Maryville',
    county: 'Blount County',
    title: 'Outdoor Living & Concrete in Maryville, TN | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in Maryville, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in Maryville, TN',
    heroSubhead:
      'Serving Maryville, Alcoa and Blount County with concrete and hardscapes built for the foothills.',
    primaryKeyword: 'concrete contractor Maryville TN',
    intro: [
      'Maryville and the rest of Blount County sit right at the foothills of the Smokies, and the terrain shows it — sloped lots, rock, and plenty of properties that need thoughtful grading and retaining walls. We build concrete driveways, patios, paver installations and full outdoor living spaces throughout Maryville and Alcoa.',
    ],
    localAngle: [
      'Foothills terrain around Maryville makes retaining walls, tiered patios and drainage a frequent need.',
      'Growing residential areas near Pellissippi Parkway and the Alcoa Highway corridor drive strong demand for outdoor living upgrades.',
    ],
    faqs: [
      {
        q: 'Do you serve Alcoa and the rest of Blount County?',
        a: 'Yes — Maryville, Alcoa, Louisville, Friendsville and the surrounding Blount County communities are all within our service area.',
      },
    ],
  },
  {
    slug: 'oak-ridge',
    city: 'Oak Ridge',
    county: 'Anderson County',
    title: 'Outdoor Living & Concrete in Oak Ridge, TN | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in Oak Ridge, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in Oak Ridge, TN',
    heroSubhead:
      'Concrete and hardscapes for Oak Ridge, Clinton and the Anderson County corridor.',
    primaryKeyword: 'concrete contractor Oak Ridge TN',
    intro: [
      'From Oak Ridge to Clinton, Anderson County homeowners count on us for driveways, patios, retaining walls and outdoor living spaces built to last. Many of Oak Ridge’s established mid-century homes are ready for driveway replacements and patio upgrades, and we handle the tear-out and rebuild cleanly.',
    ],
    localAngle: [
      'Oak Ridge’s original-era housing stock means a lot of aging concrete due for replacement on a properly rebuilt base.',
      'The wooded, rolling lots common in Anderson County often call for retaining walls and drainage work.',
    ],
    faqs: [
      {
        q: 'Do you serve Clinton and the rest of Anderson County?',
        a: 'Yes — Oak Ridge, Clinton, and surrounding Anderson County communities are all within our service area.',
      },
    ],
  },
  {
    slug: 'sevierville',
    city: 'Sevierville',
    county: 'Sevier County',
    title: 'Outdoor Living & Concrete in Sevierville, TN | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in Sevierville, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in Sevierville, TN',
    heroSubhead:
      'Concrete, decks and hardscapes for Sevierville, Seymour and Sevier County — homes, cabins and rental properties.',
    primaryKeyword: 'concrete contractor Sevierville TN',
    intro: [
      'Sevier County’s mix of family homes, mountain cabins and short-term rental properties makes for interesting projects — steep grades, big views, and decks and hardscapes that need to handle both the terrain and heavy guest traffic. We build driveways, patios, decks, retaining walls and outdoor living spaces across Sevierville, Seymour and Pigeon Forge.',
    ],
    localAngle: [
      'Cabin and rental properties in Sevier County often need durable decks, parking pads and retaining walls that stand up to steep mountain lots and constant use.',
      'Big elevation changes make engineered retaining walls and drainage a core part of most projects here.',
    ],
    faqs: [
      {
        q: 'Do you work on cabins and rental properties?',
        a: 'Yes. We build decks, parking areas, patios and retaining walls for primary homes, cabins and short-term rentals throughout Sevier County — durable builds designed for steep lots and heavy use.',
      },
    ],
  },
  {
    slug: 'lenoir-city',
    city: 'Lenoir City',
    county: 'Loudon County',
    title: 'Outdoor Living & Concrete in Lenoir City, TN | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in Lenoir City, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in Lenoir City, TN',
    heroSubhead:
      'Serving Lenoir City, Loudon and the Tellico & Fort Loudoun lake communities.',
    primaryKeyword: 'concrete contractor Lenoir City TN',
    intro: [
      'Lenoir City and Loudon County wrap around some of East Tennessee’s best lake living, and lakefront and Tellico Village properties come with their own demands — slopes down to the water, retaining walls, and outdoor living spaces built to take in the view. We build the full range of concrete and hardscape work throughout Loudon County.',
    ],
    localAngle: [
      'Lakefront and Tellico Village lots frequently need tiered retaining walls, steps and patios that step down toward the water.',
      'Outdoor living spaces built for entertaining and views are in high demand across the lake communities.',
    ],
    faqs: [
      {
        q: 'Do you build lakefront retaining walls and patios?',
        a: 'Yes — sloped lakefront lots are a specialty. We engineer retaining walls and terraced hardscapes with the drainage these properties require.',
      },
    ],
  },
  {
    slug: 'alcoa',
    city: 'Alcoa',
    county: 'Blount County',
    title: 'Outdoor Living & Concrete in Alcoa, TN | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in Alcoa, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in Alcoa, TN',
    heroSubhead:
      'Driveways, patios and outdoor living for Alcoa and the greater Maryville area.',
    primaryKeyword: 'concrete contractor Alcoa TN',
    intro: [
      'Alcoa sits at the heart of Blount County’s growth, and we build the full range of concrete and hardscape work throughout the area — driveways, patios, paver installations, retaining walls and complete outdoor living spaces. From the neighborhoods near Springbrook to newer developments along the Alcoa Highway corridor, we bring the same base-prep-first approach to every project.',
    ],
    localAngle: [
      'Steady residential growth around Alcoa and Pellissippi means plenty of new-construction backyards ready for an upgraded patio or outdoor living space.',
      'Foothills terrain shared with Maryville makes grading, drainage and retaining walls a frequent need.',
    ],
    faqs: [
      {
        q: 'Do you serve both Alcoa and Maryville?',
        a: 'Yes — Alcoa, Maryville and the surrounding Blount County communities are all part of our regular service area.',
      },
    ],
  },
  {
    slug: 'louisville',
    city: 'Louisville',
    county: 'Blount County',
    title: 'Outdoor Living & Concrete in Louisville, TN | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in Louisville, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in Louisville, TN',
    heroSubhead:
      'Driveways, paver patios and lakeside outdoor living for Louisville homes along Fort Loudoun Lake.',
    primaryKeyword: 'concrete contractor Louisville TN',
    intro: [
      'Tucked along Fort Loudoun Lake between Knoxville and Maryville, Louisville is lake country — and lake homes ask more of their hardscapes. We build driveways, paver patios, retaining walls and complete outdoor living spaces for Louisville properties, with special attention to the sloped, waterfront lots that run down toward the shoreline.',
    ],
    localAngle: [
      'Lakefront lots that fall away toward the water make retaining walls, terracing and drainage a common need — often the difference between a usable yard and an eroding slope.',
      'Louisville homeowners entertaining by the water tend to want paver patios, fire features and outdoor kitchens that hold up to lake living and look the part.',
    ],
    faqs: [
      {
        q: 'Do you build lakefront patios and retaining walls in Louisville?',
        a: 'Yes — sloped, waterfront lots are some of our favorite projects. We plan the drainage and terracing first so a lakeside patio or wall stays put and drains properly, then build the outdoor living space on top.',
      },
    ],
  },
  {
    slug: 'clinton',
    city: 'Clinton',
    county: 'Anderson County',
    title: 'Outdoor Living & Concrete in Clinton, TN | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in Clinton, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in Clinton, TN',
    heroSubhead:
      'Concrete and hardscapes for Clinton, Oak Ridge and the Anderson County area.',
    primaryKeyword: 'concrete contractor Clinton TN',
    intro: [
      'From Clinton to Oak Ridge, we build driveways, patios, retaining walls and outdoor living spaces across Anderson County. Clinton’s mix of established homes and riverside properties along the Clinch means everything from driveway replacements to terraced hardscapes on sloped lots.',
    ],
    localAngle: [
      'Riverside and sloped lots near the Clinch River often call for retaining walls and drainage planning.',
      'Established Clinton neighborhoods frequently need aging concrete torn out and rebuilt on a proper base.',
    ],
    faqs: [
      {
        q: 'Do you serve Clinton, Oak Ridge and the rest of Anderson County?',
        a: 'Yes — Clinton, Oak Ridge and the surrounding Anderson County communities are all within our service area.',
      },
    ],
  },
  {
    slug: 'seymour',
    city: 'Seymour',
    county: 'Sevier County',
    title: 'Outdoor Living & Concrete in Seymour, TN | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in Seymour, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in Seymour, TN',
    heroSubhead:
      'Concrete, decks and hardscapes for Seymour and the Sevierville area.',
    primaryKeyword: 'concrete contractor Seymour TN',
    intro: [
      'Seymour bridges Knox and Sevier counties, and its hilly, wooded lots make for great outdoor living projects — decks that reach out over the grade, patios carved into slopes, and retaining walls that reclaim usable yard. We build the full range across Seymour and neighboring Sevierville.',
    ],
    localAngle: [
      'Hilly, wooded lots in the Seymour area frequently need decks, retaining walls and drainage work.',
      'Growing residential demand between Knoxville and Sevierville drives strong interest in outdoor living upgrades.',
    ],
    faqs: [
      {
        q: 'Do you build decks and retaining walls on steep lots?',
        a: 'Yes — steep, wooded lots are common around Seymour, and we build engineered decks and retaining walls designed for exactly those grades.',
      },
    ],
  },
  {
    slug: 'powell',
    city: 'Powell',
    county: 'Knox County',
    title: 'Outdoor Living & Concrete in Powell, TN | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in Powell, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in Powell, TN',
    heroSubhead:
      'Driveways, patios and outdoor living for Powell and North Knox County.',
    primaryKeyword: 'concrete contractor Powell TN',
    intro: [
      'Powell and the North Knox County communities are a core part of our service area. We pour driveways, build patios and paver installations, and design complete outdoor living spaces for homes throughout Powell, Halls and the surrounding area — all built for our clay soil and freeze-thaw winters.',
    ],
    localAngle: [
      'Powell’s established family neighborhoods often need driveway replacements and patio upgrades done cleanly around existing landscaping.',
      'Newer subdivisions off Emory and Clinton Highway are prime for outdoor living build-outs.',
    ],
    faqs: [
      {
        q: 'Do you serve Powell and Halls?',
        a: 'Yes — Powell, Halls and the North Knox County communities are all within our regular service area.',
      },
    ],
  },
  {
    slug: 'karns',
    city: 'Karns',
    county: 'Knox County',
    title: 'Outdoor Living & Concrete in Karns, TN | Paramount Design & Build',
    metaDescription:
      'Covered patios, pergolas, outdoor kitchens and backyard builds in Karns, TN, plus concrete driveways, patios and pavers. Call (865) 237-9770.',
    h1: 'Outdoor Living & Concrete Contractor in Karns, TN',
    heroSubhead:
      'Concrete and hardscapes for Karns, Hardin Valley and West Knox County.',
    primaryKeyword: 'concrete contractor Karns TN',
    intro: [
      'Karns and neighboring Hardin Valley are among West Knox County’s fastest-growing communities, full of homes ready for upgraded outdoor spaces. We build driveways, patios, paver installations, retaining walls and full outdoor living projects throughout the Karns area.',
    ],
    localAngle: [
      'Rapid growth around Karns and Hardin Valley means many new-construction homes with builder-grade backyards ready for an upgrade.',
      'Sloped lots off Beaver Ridge and Oak Ridge Highway often need grading and retaining walls.',
    ],
    faqs: [
      {
        q: 'Do you serve Karns and Hardin Valley?',
        a: 'Yes — Karns, Hardin Valley and the surrounding West Knox County communities are core to our service area.',
      },
    ],
  },
];

export function getServiceArea(slug: string): ServiceArea | undefined {
  return serviceAreas.find((a) => a.slug === slug);
}
