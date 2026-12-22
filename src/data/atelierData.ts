export interface StyleCollection {
  id: string;
  number: string;
  name: string;
  tagline: string;
  description: string;
  image: string;
  locationNote: string;
  palette: { name: string; hex: string }[];
  elements: {
    lighting: string;
    florals: string;
    tablescape: string;
    architecture: string;
  };
  idealFor: string;
}

export interface EventCategory {
  id: string;
  code: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  guestRange: string;
  leadTime: string;
  deliverables: string[];
}

export interface PlanningTier {
  id: string;
  badge: string;
  name: string;
  investment: string;
  summary: string;
  featured?: boolean;
  includes: string[];
}

export interface PortfolioProject {
  id: string;
  title: string;
  category: 'Weddings' | 'Galas & Brand' | 'Private Soirées' | 'Installations';
  location: string;
  year: string;
  guests: string;
  styleName: string;
  image: string;
  summary: string;
  challenge: string;
  designNotes: string[];
  palette: string[];
  clientQuote: string;
}

export interface HistoryMilestone {
  year: string;
  title: string;
  description: string;
}

export interface BlogArticle {
  id: string;
  category: 'Design Notes' | 'Planning Guide' | 'Floral Couture' | 'Hospitality';
  title: string;
  excerpt: string;
  author: string;
  role: string;
  date: string;
  readTime: string;
  image: string;
  pullQuote: string;
  paragraphs: string[];
  takeaways: string[];
}

export interface TestimonialItem {
  id: string;
  quote: string;
  author: string;
  event: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const STYLE_COLLECTIONS: StyleCollection[] = [
  {
    id: 'tuscan-courtyard',
    number: '01 / Lookbook',
    name: 'Sunlit Courtyard Heritage',
    tagline: 'Organic linen, olive boughs, and warm golden-hour candlelight.',
    description:
      'Inspired by historic limestone villas and sun-drenched harvests. We layer raw-edged Belgian linens over reclaimed oak tables, anchoring the horizon with sculpted ivory garden roses and hand-dipped beeswax tapers.',
    image: '/images/hero-garden-reception.jpg',
    locationNote: 'Villa Courtyard · Golden Hour Reception',
    palette: [
      { name: 'Limestone Chalk', hex: '#EDE6DA' },
      { name: 'Olive Leaf', hex: '#636A53' },
      { name: 'Antique Brass', hex: '#A68246' },
      { name: 'Harvest Oak', hex: '#7A5B40' },
    ],
    elements: {
      lighting: 'Beeswax taper clusters & warm architectural courtyard washes',
      florals: 'Garden roses, olive branches, sweet pea & trailing clematis',
      tablescape: 'Crossback oak chairs, cut-crystal stemware & stone-glazed plates',
      architecture: 'Historic masonry backdrops & woven timber pergolas',
    },
    idealFor: 'Outdoor estate weddings, harvest dinners & multi-day retreats',
  },
  {
    id: 'limestone-minimal',
    number: '02 / Lookbook',
    name: 'Architectural Minimalism',
    tagline: 'Gallery restraint, travertine plinths, and sculptural ikebana.',
    description:
      'Designed for contemporary museums, architectural pavilions, and discerning hosts who value negative space. Crisp monochrome seating meets asymmetrical botanical branches rising from bespoke stone pedestals.',
    image: '/images/style-modern-minimalist.jpg',
    locationNote: 'Travertine Gallery · Daylight Pavilion',
    palette: [
      { name: 'Warm Travertine', hex: '#DFD4C4' },
      { name: 'Gallery Ivory', hex: '#F7F4EE' },
      { name: 'Obsidian Wood', hex: '#1E1B18' },
      { name: 'Blossom White', hex: '#F0ECE3' },
    ],
    elements: {
      lighting: 'Diffused skylight filtration & precision museum pin-spotting',
      florals: 'Single-varietal ikebana stems, flowering quince & white orchids',
      tablescape: 'Floor-length ivory wool-linen, matte black cutlery & ceramic vessels',
      architecture: 'Monolithic stone plinths & clean geometric dining rows',
    },
    idealFor: 'Modern art-space weddings, luxury product launches & design summits',
  },
  {
    id: 'blacktie-ballroom',
    number: '03 / Lookbook',
    name: 'Candlelit Black-Tie Gala',
    tagline: 'Velvet depth, towering brass candelabras, and operatic drama.',
    description:
      'An homage to European salons after dusk. Rich espresso velvet drapery absorbs ambient glare so crystal chandeliers, gilded chargers, and claret-toned botanicals glow like an oil painting.',
    image: '/images/style-blacktie-gala.jpg',
    locationNote: 'Historic Grand Salon · Candlelit Gala',
    palette: [
      { name: 'Espresso Velvet', hex: '#382721' },
      { name: 'Claret Dahlia', hex: '#63202A' },
      { name: 'Burnished Gold', hex: '#B88C4A' },
      { name: 'Champagne Ivory', hex: '#EFE4D2' },
    ],
    elements: {
      lighting: 'Dimmed crystal chandeliers paired with 36-inch brass candelabras',
      florals: 'Deep burgundy dahlias, blush garden roses & cascading amaranthus',
      tablescape: 'Velvet table linens, etched champagne coupes & gold-rimmed porcelain',
      architecture: 'Arched mahogany windows & bespoke draped salon alcoves',
    },
    idealFor: 'Philanthropic galas, winter black-tie weddings & milestone banquets',
  },
  {
    id: 'coastal-editorial',
    number: '04 / Lookbook',
    name: 'Coastal Cliffside Editorial',
    tagline: 'Wind-swept florals, weathered stone, and horizon-framed vows.',
    description:
      'Built to harmonize with ocean air rather than compete with it. Grounded stone aisles, billowing linen-draped seating, and airy white delphinium meadow borders frame panoramic sea vistas.',
    image: '/images/style-coastal-ceremony.jpg',
    locationNote: 'Pacific Cliffside · Late Afternoon Ceremony',
    palette: [
      { name: 'Sea Mist Linen', hex: '#EAE5DC' },
      { name: 'Coastal Sage', hex: '#7A8372' },
      { name: 'Cliffside Slate', hex: '#676E73' },
      { name: 'Sunlit Sand', hex: '#CBB89D' },
    ],
    elements: {
      lighting: 'Natural late-afternoon marine sun & concealed evening uplights',
      florals: 'Delphinium meadows, coastal pampas, white spray roses & eucalyptus',
      tablescape: 'Draped linen chairs, textured stoneware & wind-shielded hurricane glass',
      architecture: 'Curved organic stone pathways honoring coastal topography',
    },
    idealFor: 'Destination cliffside vows, seaside anniversaries & coastal estates',
  },
];

export const EVENT_CATEGORIES: EventCategory[] = [
  {
    id: 'weddings',
    code: '01 · Celebrations',
    title: 'Bespoke Weddings & Weekends',
    subtitle: 'Multi-day hospitality & ceremony architecture',
    description:
      'From welcome aperitivos and rehearsal suppers to the ceremony and farewell brunch, we compose every spatial transition, acoustic cue, and guest touchpoint across your entire wedding weekend.',
    image: '/images/hero-garden-reception.jpg',
    guestRange: '40 – 350 Guests',
    leadTime: '9 – 18 Months Lead',
    deliverables: [
      'Full spatial floorplans & 3D custom fabrication drawings',
      'Curated vendor sourcing, contracting & budget stewardship',
      'Multi-day guest concierge & timeline choreography',
    ],
  },
  {
    id: 'corporate',
    code: '02 · Brand & Executive',
    title: 'Corporate Galas & Brand Activations',
    subtitle: 'Experiential hospitality for visionary houses',
    description:
      'We partner with luxury fashion houses, architectural firms, and executive leadership teams to produce press dinners, summit soirées, and cultural installations that carry unmistakable brand authority.',
    image: '/images/event-corporate-summit.jpg',
    guestRange: '30 – 500 Guests',
    leadTime: '2 – 6 Months Lead',
    deliverables: [
      'Brand-aligned spatial scenography & custom fabrication',
      'Executive VIP hospitality, AV direction & run-of-show',
      'Turnkey culinary, sommelier & live entertainment curation',
    ],
  },
  {
    id: 'soirees',
    code: '03 · Private Life',
    title: 'Milestone Soirées & Salon Dinners',
    subtitle: 'Intimate residential & estate gatherings',
    description:
      'Whether celebrating a 50th birthday beneath olive trees or hosting a private collector salon at home, we transform residences and secret gardens into warm, effortlessly hosted dining rooms.',
    image: '/images/event-private-soiree.jpg',
    guestRange: '16 – 120 Guests',
    leadTime: '6 Weeks – 4 Months',
    deliverables: [
      'Bespoke menu calligraphy, ceramics & heirloom linen styling',
      'Private chef pairing, cellar curation & ambient lighting',
      'Discreet residential protection & overnight teardown',
    ],
  },
  {
    id: 'destination',
    code: '04 · Worldwide',
    title: 'Destination & Cultural Ceremonies',
    subtitle: 'Cross-border logistics with local artisanal craft',
    description:
      'Our bilingual production directors travel with a core design team to Lake Como, Kyoto, Napa Valley, and coastal estates—combining local botanicals and heritage craft with atelier precision.',
    image: '/images/style-coastal-ceremony.jpg',
    guestRange: '30 – 220 Guests',
    leadTime: '10 – 16 Months Lead',
    deliverables: [
      'Venue scouting, international customs & freight logistics',
      'Cultural ritual integration & multi-lingual guest care',
      'On-site technical production & weather contingency plans',
    ],
  },
];

export const PLANNING_TIERS: PlanningTier[] = [
  {
    id: 'full-atelier',
    badge: 'Signature Experience',
    name: 'Full-Service Atelier & Production',
    investment: 'Typically 15% of total production · Minimum fee applies',
    summary: 'Complete creative direction, vendor curation, budgeting, and multi-day execution from day one.',
    featured: true,
    includes: [
      'Dedicated Principal Planner & Senior Spatial Designer',
      'Custom 3D moodboards, fabric swatches & tablescape mockups',
      'Unlimited vendor consultations & contract negotiation',
      'Full production schedule & 6+ on-site coordination directors',
      'Guest concierge, travel logistics & VIP hospitality desk',
    ],
  },
  {
    id: 'design-direction',
    badge: 'Creative Focus',
    name: 'Spatial Design & Floral Couture',
    investment: 'Custom project scope · Ideal with an existing venue team',
    summary: 'Aesthetic architecture, custom decor fabrication, lighting plots, and botanical installations.',
    includes: [
      'Comprehensive aesthetic lookbook & color-material dossier',
      'Architectural floorplan, drapery & lighting design direction',
      'Bespoke stationery suite, tabletop rentals & floral artistry',
      'On-site installation styling & pre-door photography check',
    ],
  },
  {
    id: 'event-direction',
    badge: 'Final 90 Days',
    name: 'Event-Month Direction & Choreography',
    investment: 'Fixed studio retainer · Begins 8–10 weeks prior',
    summary: 'Precision logistics handover for hosts who have booked core vendors and need calm command.',
    includes: [
      'Master production timeline & technical cue-sheet authoring',
      'Venue walkthrough, vendor confirmations & load-in scheduling',
      'Ceremony rehearsal leadership & emergency kit readiness',
      'Full event-day command from first vendor arrival to strike',
    ],
  },
];

export const PORTFOLIO_PROJECTS: PortfolioProject[] = [
  {
    id: 'villa-aurelia',
    title: 'Villa Aurelia Harvest Courtyard',
    category: 'Weddings',
    location: 'Lake Como, Italy',
    year: '2026',
    guests: '140 Guests',
    styleName: 'Sunlit Courtyard Heritage',
    image: '/images/hero-garden-reception.jpg',
    summary:
      'A three-day lakeside celebration culminating in a 90-foot single wooden banquet table framed by 17th-century sandstone arches.',
    challenge:
      'Balancing an intimate family-style supper feel for 140 international guests across an expansive historic stone courtyard without losing acoustic warmth.',
    designNotes: [
      'Custom-milled reclaimed oak tables dressed in raw Belgian linen runners',
      'Concealed warm 2200K pin-spots highlighting olive boughs and crystal glassware',
      'Zero-foam floral runners crafted from locally foraged Italian garden roses',
    ],
    palette: ['#EDE6DA', '#636A53', '#A68246', '#7A5B40'],
    clientQuote:
      '“Walking through the archway at dusk felt like stepping inside a painting of everyone we love most.” — Claire & Matteo',
  },
  {
    id: 'maison-solstice',
    title: 'Maison Solstice Conservatory Gala',
    category: 'Galas & Brand',
    location: 'New York Botanical Conservatory',
    year: '2026',
    guests: '180 Guests',
    styleName: 'Candlelit Black-Tie Gala',
    image: '/images/event-corporate-summit.jpg',
    summary:
      'An autumn executive gala and watchmaking preview hosted beneath a soaring iron-and-glass conservatory ceiling at twilight.',
    challenge:
      'Controlling reflections across 40-foot glass panels while creating dramatic dining focus and discreet security perimeters for haute horology vitrines.',
    designNotes: [
      'Warm amber architectural uplighting calibrated to twilight color temperature',
      'Hand-thrown stoneware place settings paired with cascading amaranthus',
      'Acoustic string quartet woven seamlessly between cocktail and dinner courses',
    ],
    palette: ['#24201D', '#5F664D', '#B68A4C', '#DFD6C7'],
    clientQuote:
      '“Divine Occasion understood our brand codes instinctively—every tactile detail felt effortless.” — VP Global Events, Maison Solstice',
  },
  {
    id: 'travertine-pavilion',
    title: 'The Travertine Gallery Union',
    category: 'Weddings',
    location: 'San Francisco, California',
    year: '2025',
    guests: '110 Guests',
    styleName: 'Architectural Minimalism',
    image: '/images/style-modern-minimalist.jpg',
    summary:
      'An architectural celebration set inside a quiet limestone gallery where sculptural ikebana floral pedestals replaced traditional centerpieces.',
    challenge:
      'Honoring strict museum conservation guidelines—no open flames near limestone walls and zero ceiling rigging—while delivering unforgettable warmth.',
    designNotes: [
      'Custom travertine plinths echoing the gallery’s monumental stone proportions',
      'Asymmetrical flowering quince & phalaenopsis installations in matte ceramic bowls',
      'Sleek matte-black bentwood seating contrasting floor-sweeping ivory wool-linen',
    ],
    palette: ['#DFD4C4', '#F7F4EE', '#1E1B18', '#8C8479'],
    clientQuote:
      '“Restrained, architectural, and somehow deeply emotional. Our guests are still talking about the quiet beauty of that room.” — Hannah & Kenji',
  },
  {
    id: 'palazzo-vespers',
    title: 'Palazzo Nocturne Philanthropy Ball',
    category: 'Galas & Brand',
    location: 'Vienna, Austria',
    year: '2025',
    guests: '240 Guests',
    styleName: 'Candlelit Black-Tie Gala',
    image: '/images/style-blacktie-gala.jpg',
    summary:
      'An annual arts patronage black-tie banquet raising $1.4M amidst antique gilded frescoes, velvet drapery, and towering brass candelabras.',
    challenge:
      'Staging live auction moments and three-course plated service for 240 patrons inside a heritage palace with 18th-century parquet flooring.',
    designNotes: [
      'Deep espresso velvet floor-length linens anchored by bespoke brass candelabras',
      'Claret dahlias and ivory garden roses arranged below sightlines for effortless conversation',
      'Concealed wireless sound arrays preserving crystal-clear speech acoustics',
    ],
    palette: ['#382721', '#63202A', '#B88C4A', '#EFE4D2'],
    clientQuote:
      '“Our highest-grossing gala in fifteen years, orchestrated with extraordinary grace.” — Arts Patronage Committee',
  },
  {
    id: 'olive-grove-50th',
    title: 'Under the Ancient Olive — 50th Supper',
    category: 'Private Soirées',
    location: 'Napa Valley, California',
    year: '2026',
    guests: '36 Guests',
    styleName: 'Sunlit Courtyard Heritage',
    image: '/images/event-private-soiree.jpg',
    summary:
      'An intimate milestone birthday dinner staged beneath a canopy of olive branches and warm bistro lights with seasonal harvest abundance.',
    challenge:
      'Transforming a private family orchard terrace with steep gravel access into a five-star open-air dining room within a single afternoon.',
    designNotes: [
      'Hand-torn linen runners layered with whole figs, pomegranates, and sourdough loaves',
      'Cut-crystal vintage champagne coupes sourced across three estate collections',
      'Acoustic guitar duet transitioning into fireside digestifs under wool throws',
    ],
    palette: ['#EAE2D3', '#5E664F', '#8F3437', '#B28446'],
    clientQuote:
      '“It felt like we had simply invited our favorite people to dinner—zero stress, pure magic.” — Sofia & Arthur Mercer',
  },
  {
    id: 'orchid-cloud-salon',
    title: 'Suspended Orchid Cloud Lounge',
    category: 'Installations',
    location: 'Manila, Philippines',
    year: '2026',
    guests: '160 Guests',
    styleName: 'Architectural Minimalism',
    image: '/images/blog-floral-atelier.jpg',
    summary:
      'A gravity-defying 38-foot botanical cloud of 1,400 white phalaenopsis orchids, dried lunaria, and wild jasmine suspended above curved velvet salons.',
    challenge:
      'Engineering a lightweight, completely foam-free overhead rigging matrix inside a sunlit heritage atrium in under six hours.',
    designNotes: [
      'Reusable chicken-wire & concealed hydration vials eliminating all floral foam',
      'Curved bouclé and terracotta-velvet conversation lounges promoting organic mingling',
      'Custom jasmine-and-cedar room scent subtly diffused at guest arrival',
    ],
    palette: ['#F2ECE1', '#B77D63', '#6E745E', '#D7CBB8'],
    clientQuote:
      '“Walking beneath that floral canopy stopped every single guest in their tracks.” — Atelier Private Commission',
  },
];

export const HISTORY_MILESTONES: HistoryMilestone[] = [
  {
    year: '2014',
    title: 'The First Studio Table',
    description:
      'Founded by Elena Navarro in a 400-square-foot sunlit loft, Divine Occasion began with six bespoke weddings built around heirloom paper craft and seasonal botanicals.',
  },
  {
    year: '2017',
    title: 'Architectural Spatial Design Division',
    description:
      'Expanded in-house to include spatial drafting, custom timber and linen fabrication, and architectural lighting design—bridging interior design with live event production.',
  },
  {
    year: '2020',
    title: 'Private Estate & Salon Collectives',
    description:
      'Pioneered intimate residential transformations and bespoke culinary salons, establishing long-standing partnerships with Michelin-pedigree private chefs and sommeliers.',
  },
  {
    year: '2023',
    title: 'Global Destination Atelier',
    description:
      'Opened seasonal production desks supporting destination weddings and luxury brand activations across Lake Como, Napa Valley, Kyoto, and Manila.',
  },
  {
    year: '2026',
    title: '320+ Celebrations & Zero-Foam Pledge',
    description:
      'Surpassed 320 curated productions while achieving 100% floral-foam-free botanical installations and full local composting across every studio event.',
  },
];

export const BLOG_ARTICLES: BlogArticle[] = [
  {
    id: 'anatomy-of-tablescape',
    category: 'Design Notes',
    title: 'The Anatomy of an Unhurried Tablescape: Texture Over Excess',
    excerpt:
      'Why deckle-edge cotton paper, hand-blown amber glass, and unironed Belgian linen create deeper intimacy than towering floral centerpieces.',
    author: 'Elena Navarro',
    role: 'Creative Director',
    date: 'December 2026',
    readTime: '5 min read',
    image: '/images/blog-tablescape.jpg',
    pullQuote:
      'A great table never shouts for attention; it invites your guests to lean in, linger an hour longer, and remember the warmth of the light.',
    paragraphs: [
      'When guests sit down for a celebratory meal, their experience is governed by what sits within arm’s reach. Before the first course arrives, hands brush against the weave of the napkin, eyes trace the weight of the flatware, and conversation rises around the height of the blooms.',
      'For years, formal event design equated grandeur with scale—tall vessels blocking sightlines across the table. At Divine Occasion, we design from the guest’s seated eye level outward. Keeping floral compositions low, airy, and asymmetrically spaced allows eye contact to flow naturally from one end of the banquet table to the other.',
      'Material honesty does the rest of the storytelling. Pairing hand-thrown speckled stoneware with antique brushed brass flatware and hand-blown amber goblets introduces subtle tactile contrast. Even when the palette stays strictly neutral, variations in glaze, linen slub, and candlelight refraction create visual richness that photographs effortlessly from morning sun through midnight.',
    ],
    takeaways: [
      'Keep seated floral height below 12 inches—or elevate slender stems cleanly above 28 inches—to protect sightlines.',
      'Mix at least three contrasting textures on every place setting: raw linen, glazed ceramic, and warm metal or tinted glass.',
      'Use unscented beeswax tapers so fragrance never competes with the chef’s tasting menu.',
    ],
  },
  {
    id: 'lighting-dusk-to-midnight',
    category: 'Planning Guide',
    title: 'Choreographing Light: How Dusk Transitions Shape Event Energy',
    excerpt:
      'The single most overlooked investment in event coordination—and how calibrated color temperatures guide guests from aperitivo to dancing.',
    author: 'Julian Vance',
    role: 'Head of Technical Production',
    date: 'November 2026',
    readTime: '6 min read',
    image: '/images/event-corporate-summit.jpg',
    pullQuote:
      'Lighting is the invisible music of an event space; shift the warmth by 400 Kelvin and the entire room exhales.',
    paragraphs: [
      'Every venue undergoes three distinct emotional chapters over a six-hour evening: golden-hour arrival, candlelit dining, and late-night celebration. Leaving architectural house lights on a static setting flattens all three.',
      'During cocktail hour, we mirror late-afternoon daylight with gentle 3000K uplighting on foliage and masonry textures. As guests transition to dinner, overhead house fixtures dim down to 10% while narrow-beam pin-spots illuminate each floral centerpiece and menu card—turning the dining room into an intimate stage.',
      'Once speeches conclude, ambient washes shift subtly warmer toward 2200K amber candlelight, signaling the band or DJ cue without jarring strobe effects. Careful dimming curves ensure photography stays luminous while guests feel relaxed and present.',
    ],
    takeaways: [
      'Always request a dusk lighting walkthrough at your venue during the exact month of your celebration.',
      'Pin-spot dining tables separately from perimeter architectural uplights for depth in photographs.',
      'Ensure all LED candles and sconces match real flame color temperature (2000K–2200K).',
    ],
  },
  {
    id: 'foam-free-floral-architecture',
    category: 'Floral Couture',
    title: 'Suspended & Sustainable: Crafting Large-Scale Florals Without Foam',
    excerpt:
      'Inside our studio’s transition to zero-foam botanical engineering—from overhead orchid clouds to meadow aisle borders.',
    author: 'Clara Mendoza',
    role: 'Principal Botanical Designer',
    date: 'October 2026',
    readTime: '4 min read',
    image: '/images/blog-floral-atelier.jpg',
    pullQuote:
      'Sustainable mechanics don’t limit sculptural ambition—they force flowers to behave with natural movement and grace.',
    paragraphs: [
      'Traditional floral foam hides behind lush petals while leaving behind non-biodegradable microplastics. Three years ago, our atelier committed to retiring single-use synthetic foam entirely—even on 40-foot suspended installations.',
      'By engineering modular poultry-wire armatures, reusable brass frog pin-holders, and concealed water tubes wrapped in natural moss, our botanical structures not only hydrate stems longer in warm climates—they also allow branches and trailing vines to arch naturally rather than looking rigidly stuffed.',
      'After the final toast, stems are separated for local hospice bouquet donations and green-waste composting, closing the loop on luxury floristry without compromising a single visual flourish.',
    ],
    takeaways: [
      'Ask your floral studio how overhead installations are hydrated in warm weather without floral foam.',
      'Choose hardy architectural stems like phalaenopsis orchids, dried lunaria, and olive branches for multi-day longevity.',
      'Plan post-event floral repurposing with a local charity partner before event week.',
    ],
  },
  {
    id: 'pacing-multi-day-hospitality',
    category: 'Hospitality',
    title: 'The Art of Pacing a Three-Day Destination Celebration',
    excerpt:
      'How to prevent guest fatigue while creating distinct culinary, wardrobe, and spatial memories across an entire weekend.',
    author: 'Elena Navarro',
    role: 'Creative Director',
    date: 'September 2026',
    readTime: '7 min read',
    image: '/images/style-coastal-ceremony.jpg',
    pullQuote:
      'The secret to a memorable wedding weekend is leaving intentional white space on the itinerary for serendipity.',
    paragraphs: [
      'When loved ones travel across oceans to celebrate with you, the instinct is to schedule every waking hour. Yet the most beloved destination weekends balance curated gatherings with generous pockets of unscheduled leisure.',
      'We structure three-day itineraries around rising and falling energy: an effortless standing welcome aperitivo on Friday afternoon, unhurried Saturday mornings before a crescendo ceremony and late-night celebration, and a breezy linen-clad recovery brunch by midday Sunday.',
      'Changing both the venue micro-setting and sensory palette for each chapter—seaside terrace to stone courtyard to shaded olive pergola—ensures every gathering feels fresh and thoughtfully paced.',
    ],
    takeaways: [
      'Provide guests with a single illustrated weekend pocket guide containing dress notes, shuttle times, and local cafés.',
      'Keep Friday welcome cocktails under 2.5 hours so guests are rested for the main celebration.',
      'Vary seating formats across the weekend: standing mingling, formal plated dinner, and relaxed family-style brunch.',
    ],
  },
];

export const TESTIMONIALS: TestimonialItem[] = [
  {
    id: 't1',
    quote:
      '“Elena and her team held a thousand invisible threads with absolute serenity. We didn’t check the time once all weekend—every transition felt like magic.”',
    author: 'Camille & Henrik Lindqvist',
    event: 'Three-Day Villa Wedding · Lake Como',
  },
  {
    id: 't2',
    quote:
      '“From architectural CAD floorplans to custom ceramic place settings, Divine Occasion delivered the most cohesive executive gala our house has ever hosted.”',
    author: 'Marcus Vance, Director of Brand',
    event: 'Autumn Conservatory Gala · New York',
  },
  {
    id: 't3',
    quote:
      '“They turned our family garden into an enchanted candlelit dining room under the olive trees. Guests still write to us about that evening.”',
    author: 'Sofia & Arthur Mercer',
    event: '50th Milestone Supper · Napa Valley',
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq1',
    question: 'How far in advance should we reserve Divine Occasion?',
    answer:
      'For full-service weddings and multi-day destination weekends, we recommend inquiring 9 to 18 months ahead. Corporate galas and intimate milestone soirées are typically planned within 2 to 6 months. Because we accept a maximum of 18 full-production commissions per year, early date holds ensure dedicated senior leadership.',
  },
  {
    id: 'faq2',
    question: 'Do you travel for destination weddings and international events?',
    answer:
      'Yes. Roughly half of our studio calendar takes place on location across Europe, North America, and Asia-Pacific. We handle site scouting, local artisan sourcing, bilingual vendor management, and travel logistics with transparent travel retainers.',
  },
  {
    id: 'faq3',
    question: 'Can we customize a style lookbook or blend two aesthetics?',
    answer:
      'Always. Our four signature lookbooks serve as visual starting points—not rigid templates. During our Discovery Atelier, we craft a bespoke Mood & Material Dossier tailored specifically to your venue architecture, season, and personal story.',
  },
  {
    id: 'faq4',
    question: 'Do you provide in-house florals, linens, and custom fabrication?',
    answer:
      'We direct all spatial design, custom stationery, specialty linen curation, and botanical installations either through our in-house atelier or in collaboration with vetted master florists and fabricators worldwide—ensuring one unified creative vision.',
  },
];
