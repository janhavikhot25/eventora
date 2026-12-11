// Sample event data for the EVENTRA frontend prototype.
// All listings, venues, prices, and schedules are fictional/demo data.

export const EVENT_CATEGORIES = [
  'All Events',
  'Technology',
  'Business',
  'Music',
  'Workshops',
  'Sports',
  'Art & Culture',
  'Food & Lifestyle',
];

export const HERO_BACKDROP_IMAGES = [
  {
    id: 'bg-concert-crowd',
    alt: 'Music festival crowd illuminated by warm stage lights',
    image:
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1600&q=80',
  },
  {
    id: 'bg-festival-lights',
    alt: 'Live outdoor concert lighting and arena audience',
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'bg-conference-hall',
    alt: 'Technology conference auditorium and stage screen',
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=1400&q=80',
  },
  {
    id: 'bg-stage-performance',
    alt: 'Electronic DJ stage performance and lighting',
    image:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1400&q=80',
  },
];

export const HERO_POSTERS = [
  {
    id: 'poster-music',
    title: 'Music Concert',
    subtitle: 'Midnight Echoes Live',
    tag: 'Music',
    date: 'Jan 09',
    image:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=800&q=80',
    positionClass: 'top-6 left-[2.5%] xl:left-[4.5%] w-36 xl:w-44 h-44 xl:h-52',
    rotate: -6,
    floatDelay: 0,
    floatDistance: 9,
  },
  {
    id: 'poster-tech',
    title: 'Tech Workshop',
    subtitle: 'AI Systems Summit',
    tag: 'Technology',
    date: 'Dec 22',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=800&q=80',
    positionClass: 'top-8 right-[2.5%] xl:right-[4.5%] w-36 xl:w-44 h-40 xl:h-48',
    rotate: 5,
    floatDelay: 0.6,
    floatDistance: 10,
  },
  {
    id: 'poster-food',
    title: 'Food Festival',
    subtitle: 'Bombay Night Market',
    tag: 'Food & Lifestyle',
    date: 'Feb 20',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
    positionClass: 'top-[37%] left-[1.5%] xl:left-[2.5%] w-32 xl:w-40 h-36 xl:h-44',
    rotate: 4,
    floatDelay: 1.1,
    floatDistance: 8,
  },
  {
    id: 'poster-dance',
    title: 'Dance Event',
    subtitle: 'Neon Pulse Floor',
    tag: 'Music',
    date: 'Jan 23',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
    positionClass: 'top-[37%] right-[1.5%] xl:right-[2.5%] w-32 xl:w-40 h-36 xl:h-44',
    rotate: -5,
    floatDelay: 0.3,
    floatDistance: 9,
  },
  {
    id: 'poster-business',
    title: 'Business Conf',
    subtitle: 'Founder Connect BKC',
    tag: 'Business',
    date: 'Dec 28',
    image:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=800&q=80',
    positionClass: 'bottom-10 left-[6%] xl:left-[9%] w-36 xl:w-44 h-28 xl:h-36',
    rotate: -3,
    floatDelay: 0.9,
    floatDistance: 7,
  },
  {
    id: 'poster-art',
    title: 'Art Exhibition',
    subtitle: 'Kala Ghoda Modern',
    tag: 'Art & Culture',
    date: 'Feb 14',
    image:
      'https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=800&q=80',
    positionClass: 'bottom-7 left-1/2 -translate-x-1/2 w-44 xl:w-52 h-28 xl:h-32 hidden xl:block',
    rotate: 2,
    floatDelay: 1.4,
    floatDistance: 6,
  },
  {
    id: 'poster-running',
    title: 'Running Event',
    subtitle: 'Coastal Half Marathon',
    tag: 'Sports',
    date: 'Feb 07',
    image:
      'https://images.unsplash.com/photo-1461897104016-0b3b00cc81ee?auto=format&fit=crop&w=800&q=80',
    positionClass: 'bottom-10 right-[6%] xl:right-[9%] w-36 xl:w-44 h-28 xl:h-36',
    rotate: 4,
    floatDelay: 0.5,
    floatDistance: 8,
  },
  {
    id: 'poster-workshop',
    title: 'Design Studio',
    subtitle: 'Creative Design Lab',
    tag: 'Workshops',
    date: 'Jan 16',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=800&q=80',
    positionClass: 'top-10 left-[18%] w-36 h-28 hidden 2xl:block',
    rotate: -2,
    floatDelay: 0.8,
    floatDistance: 7,
  },
  {
    id: 'poster-arena',
    title: 'Resonance Arena',
    subtitle: 'Electronic Live Set',
    tag: 'Music',
    date: 'Mar 13',
    image:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=800&q=80',
    positionClass: 'top-10 right-[18%] w-36 h-28 hidden 2xl:block',
    rotate: 3,
    floatDelay: 1.2,
    floatDistance: 7,
  },
];

// Illustrative prototype statistics (editable demo data, not verified platform metrics)
export const PROTOTYPE_STATS = [
  {
    id: 'stat-events',
    value: 500,
    suffix: '+',
    label: 'Events Listed',
    description: 'Curated sample listings across genres',
  },
  {
    id: 'stat-categories',
    value: 50,
    suffix: '+',
    label: 'Event Categories',
    description: 'From live music to developer summits',
  },
  {
    id: 'stat-cities',
    value: 20,
    suffix: '+',
    label: 'Cities Covered',
    description: 'Discovering moments near you',
  },
  {
    id: 'stat-attendees',
    value: 10,
    suffix: 'K+',
    label: 'Happy Attendees',
    description: 'Prototype community benchmark',
  },
];

export const CATEGORY_TILES = [
  {
    id: 'cat-music',
    title: 'Music & Concerts',
    filterValue: 'Music',
    tagline: 'Arena tours, indie nights & DJ sets',
    image:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1000&q=80',
    spanClass: 'h-56 sm:h-60',
  },
  {
    id: 'cat-tech',
    title: 'Technology',
    filterValue: 'Technology',
    tagline: 'AI summits, cloud labs & keynotes',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
    spanClass: 'h-56 sm:h-60',
  },
  {
    id: 'cat-business',
    title: 'Business & Networking',
    filterValue: 'Business',
    tagline: 'Founder mixers & investor panels',
    image:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=900&q=80',
    spanClass: 'h-56 sm:h-60',
  },
  {
    id: 'cat-workshops',
    title: 'Workshops',
    filterValue: 'Workshops',
    tagline: 'Hands-on design & culinary labs',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
    spanClass: 'h-56 sm:h-60',
  },
  {
    id: 'cat-sports',
    title: 'Sports & Fitness',
    filterValue: 'Sports',
    tagline: 'City marathons & sunrise runs',
    image:
      'https://images.unsplash.com/photo-1461897104016-0b3b00cc81ee?auto=format&fit=crop&w=900&q=80',
    spanClass: 'h-56 sm:h-60',
  },
  {
    id: 'cat-art',
    title: 'Art & Culture',
    filterValue: 'Art & Culture',
    tagline: 'Contemporary galleries & cultural expos',
    image:
      'https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1000&q=80',
    spanClass: 'h-56 sm:h-60',
  },
];

export const SHOWCASE_GALLERY_ROW_1 = [
  {
    id: 'sg-1',
    title: 'Live Music Concerts',
    tag: 'Music',
    image:
      'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sg-2',
    title: 'Street Food Festivals',
    tag: 'Food & Lifestyle',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sg-3',
    title: 'Technology Conferences',
    tag: 'Technology',
    image:
      'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sg-4',
    title: 'Art Exhibitions',
    tag: 'Art & Culture',
    image:
      'https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=800&q=80',
  },
];

export const SHOWCASE_GALLERY_ROW_2 = [
  {
    id: 'sg-5',
    title: 'Dance Performances',
    tag: 'Music & Nightlife',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sg-6',
    title: 'City Marathons & Sports',
    tag: 'Sports',
    image:
      'https://images.unsplash.com/photo-1461897104016-0b3b00cc81ee?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sg-7',
    title: 'Hands-On Workshops',
    tag: 'Workshops',
    image:
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=800&q=80',
  },
  {
    id: 'sg-8',
    title: 'Founder Meetups',
    tag: 'Business',
    image:
      'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=800&q=80',
  },
];

export const SOCIAL_MOMENTS = [
  {
    id: 'mom-1',
    caption: 'Friends at live concerts',
    image:
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mom-2',
    caption: 'Founders networking',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mom-3',
    caption: 'Workshop participants',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'mom-4',
    caption: 'Festival audiences',
    image:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=900&q=80',
  },
];

// Sample fictional testimonials for prototype demonstration
export const SAMPLE_TESTIMONIALS = [
  {
    id: 'test-1',
    name: 'Riya Deshmukh',
    initials: 'RD',
    role: 'Product Designer, Mumbai',
    event: 'Creative Design Workshop',
    quote:
      'Finding a hands-on weekend workshop used to take ten tabs. On EVENTRA I filtered by Navi Mumbai, picked a seat, and had my pass ready in under a minute.',
  },
  {
    id: 'test-2',
    name: 'Kabir Malhotra',
    initials: 'KM',
    role: 'Software Engineer, Pune',
    event: 'Music Festival Live',
    quote:
      'The category tiles and clean card previews make browsing weekend concerts effortless. Saving events and tracking my passes in one place feels genuinely thoughtful.',
  },
  {
    id: 'test-3',
    name: 'Ananya Nair',
    initials: 'AN',
    role: 'Startup Operator, Bengaluru',
    event: 'Startup Connect Mumbai',
    quote:
      'No clutter, no visual noise—just crisp event details, transparent ticket tiers, and instant confirmation references for every meetup I attend.',
  },
  {
    id: 'test-4',
    name: 'Vikram Joshi',
    initials: 'VJ',
    role: 'Marathon Runner, Mumbai',
    event: 'Mumbai Coastal Half Marathon',
    quote:
      'From sunrise coastal runs to evening art exhibitions, EVENTRA surfaces events I would have otherwise missed across the city.',
  },
];

export const ABOUT_COLLAGE_PHOTOS = [
  {
    id: 'collage-concert',
    label: 'Live Music Concert',
    tag: 'Music',
    image:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'collage-tech',
    label: 'Technology Conference',
    tag: 'Technology',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'collage-workshop',
    label: 'Creative Workshop',
    tag: 'Workshops',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=900&q=80',
  },
  {
    id: 'collage-food',
    label: 'Food Festival',
    tag: 'Food & Lifestyle',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=900&q=80',
  },
];

export const FEATURED_EXPERIENCE_IMAGE =
  'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1600&q=80';

export const AUTH_COVER_IMAGE =
  'https://images.unsplash.com/photo-1459749411175-04bf5292ceea?auto=format&fit=crop&w=1400&q=80';

export const SAMPLE_EVENTS = [
  {
    id: 'evt-mumbai-tech-summit',
    title: 'Mumbai Tech Summit 2026',
    category: 'Technology',
    dateISO: '2026-12-22',
    dateLabel: '22 December 2026',
    timeLabel: '09:30 AM – 06:30 PM',
    venue: 'Jio World Convention Centre',
    city: 'Mumbai',
    address: 'G Block, Bandra Kurla Complex, Mumbai 400098',
    price: 699,
    featured: true,
    ticketsLeft: 42,
    organizer: 'IndiaTech Collective',
    image:
      'https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1200&q=80',
    description:
      'Flagship engineering and AI leadership conference featuring 30+ keynote speakers, live system architecture teardowns, and hands-on cloud product showcases across three auditoriums.',
    ticketTiers: [
      { id: 'standard', name: 'Conference Pass', price: 699, perk: 'All keynotes & expo floor' },
      { id: 'pro', name: 'Builder Pro Pass', price: 1299, perk: 'Workshops + lounge access' },
      { id: 'vip', name: 'Executive VIP', price: 2499, perk: 'Front-row seating & speaker dinner' },
    ],
  },
  {
    id: 'evt-startup-connect-mumbai',
    title: 'Startup Connect Mumbai',
    category: 'Business',
    dateISO: '2026-12-28',
    dateLabel: '28 December 2026',
    timeLabel: '05:00 PM – 09:30 PM',
    venue: 'One BKC Sky Lounge',
    city: 'Mumbai',
    address: 'C-66, G Block, Bandra Kurla Complex, Mumbai 400051',
    price: 799,
    featured: false,
    ticketsLeft: 28,
    organizer: 'WestCoast Founders Guild',
    image:
      'https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&w=1200&q=80',
    description:
      'An evening of curated founder-investor roundtables, live seed pitch spotlights, and high-signal networking for early-stage operators and product builders in Mumbai.',
    ticketTiers: [
      { id: 'founder', name: 'Founder Entry', price: 799, perk: 'Panels + evening mixer' },
      { id: 'pitch', name: 'Pitch Table Pass', price: 1499, perk: '1-on-1 investor office hours' },
    ],
  },
  {
    id: 'evt-music-festival-live',
    title: 'Music Festival Live',
    category: 'Music',
    dateISO: '2027-01-09',
    dateLabel: '9 January 2027',
    timeLabel: '04:30 PM – 11:30 PM',
    venue: 'Mahalaxmi Lawns',
    city: 'Pune',
    address: 'Nagar Road, Koregaon Park Annexe, Pune 411001',
    price: 1299,
    featured: true,
    ticketsLeft: 65,
    organizer: 'Soundwave Live',
    image:
      'https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?auto=format&fit=crop&w=1200&q=80',
    description:
      'An open-air multi-stage concert experience uniting indie bands, live electronic headliners, immersive stage lighting, and artisan food stalls under the Pune night sky.',
    ticketTiers: [
      { id: 'ga', name: 'General Lawn', price: 1299, perk: 'Access to all 3 stages' },
      { id: 'fanpit', name: 'Front Fan Pit', price: 2199, perk: 'Stage-front enclosure & fast lane' },
      { id: 'backstage', name: 'VIP Deck', price: 3499, perk: 'Elevated deck & artist lounge' },
    ],
  },
  {
    id: 'evt-creative-design-workshop',
    title: 'Creative Design Workshop',
    category: 'Workshops',
    dateISO: '2027-01-16',
    dateLabel: '16 January 2027',
    timeLabel: '10:00 AM – 04:00 PM',
    venue: 'CIDCO Exhibition Studio',
    city: 'Navi Mumbai',
    address: 'Sector 30A, Vashi, Navi Mumbai 400703',
    price: 499,
    featured: false,
    ticketsLeft: 19,
    organizer: 'PixelCraft Studio',
    image:
      'https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&w=1200&q=80',
    description:
      'Hands-on UI/UX typography, motion systems, and spatial prototyping studio led by senior product designers. Bring your laptop and leave with a complete interactive case study.',
    ticketTiers: [
      { id: 'seat', name: 'Workshop Seat', price: 499, perk: 'Full 6-hour lab + kit' },
      { id: 'mentor', name: 'Portfolio Review', price: 899, perk: 'Workshop + 30m 1:1 critique' },
    ],
  },
  {
    id: 'evt-dance-beats-night',
    title: 'Dance & Beats Night',
    category: 'Music',
    dateISO: '2027-01-23',
    dateLabel: '23 January 2027',
    timeLabel: '07:30 PM – 12:30 AM',
    venue: 'Famous Studios Arena',
    city: 'Mumbai',
    address: 'Dr. E Moses Road, Mahalaxmi, Mumbai 400011',
    price: 599,
    featured: false,
    ticketsLeft: 54,
    organizer: 'Pulse Collective',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=1200&q=80',
    description:
      'High-energy choreography showcase followed by an interactive Afro-house, hip-hop, and melodic techno dance floor powered by spatial audio and live percussionists.',
    ticketTiers: [
      { id: 'floor', name: 'Dance Floor Pass', price: 599, perk: 'Entry + welcome beverage' },
      { id: 'vip', name: 'Stage Table Entry', price: 1199, perk: 'Reserved zone & express check-in' },
    ],
  },
  {
    id: 'evt-startup-innovation-meetup',
    title: 'Startup Innovation Meetup',
    category: 'Business',
    dateISO: '2027-01-30',
    dateLabel: '30 January 2027',
    timeLabel: '11:00 AM – 03:30 PM',
    venue: 'Hiranandani Business Hub',
    city: 'Thane',
    address: 'Ghodbunder Road, Hiranandani Estate, Thane 400607',
    price: 399,
    featured: false,
    ticketsLeft: 33,
    organizer: 'Thane Builders Forum',
    image:
      'https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=80',
    description:
      'A focused Saturday afternoon meetup for indie hackers, SaaS builders, and growth teams featuring live product demos, GTM breakdowns, and coffee networking.',
    ticketTiers: [
      { id: 'general', name: 'Community Pass', price: 399, perk: 'Talks + networking lunch' },
      { id: 'demo', name: 'Demo Pod Pass', price: 899, perk: '5-min product spotlight slot' },
    ],
  },
  {
    id: 'evt-coastal-half-marathon',
    title: 'Mumbai Coastal Half Marathon',
    category: 'Sports',
    dateISO: '2027-02-07',
    dateLabel: '7 February 2027',
    timeLabel: '05:30 AM – 10:00 AM',
    venue: 'Marine Drive Promenade',
    city: 'Mumbai',
    address: 'Nariman Point Start Line, Marine Drive, Mumbai 400021',
    price: 899,
    featured: false,
    ticketsLeft: 110,
    organizer: 'RunBay Athletics',
    image:
      'https://images.unsplash.com/photo-1461897104016-0b3b00cc81ee?auto=format&fit=crop&w=1200&q=80',
    description:
      'Sunrise 10K and 21.1K timed coastal run along Marine Drive with hydration stations, pacer squads, finisher medals, and post-race recovery breakfast.',
    ticketTiers: [
      { id: '10k', name: '10K Timed Run', price: 899, perk: 'Bib, timing chip & medal' },
      { id: '21k', name: '21.1K Half Marathon', price: 1399, perk: 'Race tee, kit & breakfast' },
    ],
  },
  {
    id: 'evt-kala-ghoda-art-expo',
    title: 'Kala Ghoda Contemporary Art Expo',
    category: 'Art & Culture',
    dateISO: '2027-02-14',
    dateLabel: '14 February 2027',
    timeLabel: '11:00 AM – 08:00 PM',
    venue: 'Jehangir Art Precinct',
    city: 'Mumbai',
    address: '161B Mahatma Gandhi Road, Kala Ghoda, Fort, Mumbai 400001',
    price: 349,
    featured: false,
    ticketsLeft: 47,
    organizer: 'South Bombay Arts Trust',
    image:
      'https://images.unsplash.com/photo-1561214115-f2f134cc4912?auto=format&fit=crop&w=1200&q=80',
    description:
      'Curated exhibition showcasing contemporary Indian painters, kinetic light installations, and live evening artist walkthroughs inside heritage gallery rooms.',
    ticketTiers: [
      { id: 'day', name: 'Gallery Day Pass', price: 349, perk: 'All exhibitions + audio guide' },
      { id: 'curator', name: 'Curator Walkthrough', price: 699, perk: 'Guided tour + print catalog' },
    ],
  },
  {
    id: 'evt-bombay-food-night-market',
    title: 'Bombay Street Food & Night Market',
    category: 'Food & Lifestyle',
    dateISO: '2027-02-20',
    dateLabel: '20 February 2027',
    timeLabel: '04:00 PM – 11:00 PM',
    venue: 'Jio World Drive Courtyard',
    city: 'Mumbai',
    address: 'Maker Maxity, Bandra Kurla Complex, Mumbai 400051',
    price: 299,
    featured: false,
    ticketsLeft: 85,
    organizer: 'FlavourTown Popups',
    image:
      'https://images.unsplash.com/photo-1555939594-58d7cb561ad1?auto=format&fit=crop&w=1200&q=80',
    description:
      'Over 45 regional street-food popups, wood-fired artisanal kitchens, craft coffee bars, and acoustic sunset sets across an open-air evening market.',
    ticketTiers: [
      { id: 'entry', name: 'Market Entry', price: 299, perk: 'Entry + ₹150 tasting credit' },
      { id: 'tasting', name: 'Chef Tasting Trail', price: 899, perk: '6 curated dish tokens' },
    ],
  },
  {
    id: 'evt-ai-cloud-bootcamp',
    title: 'AI & Cloud Architecture Bootcamp',
    category: 'Technology',
    dateISO: '2027-02-27',
    dateLabel: '27 February 2027',
    timeLabel: '10:00 AM – 05:00 PM',
    venue: 'T-Hub Innovation Campus',
    city: 'Hyderabad',
    address: 'Plot 1/C, Madhapur, Hitec City, Hyderabad 500081',
    price: 1199,
    featured: false,
    ticketsLeft: 24,
    organizer: 'CloudNative Devs India',
    image:
      'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&w=1200&q=80',
    description:
      'Deep-dive technical workshop on distributed inference pipelines, observability, and zero-downtime cloud deployments with senior principal engineers.',
    ticketTiers: [
      { id: 'lab', name: 'Full-Day Lab Pass', price: 1199, perk: 'Cloud credits + lunch' },
      { id: 'team', name: 'Architect VIP', price: 1899, perk: 'Architecture review session' },
    ],
  },
  {
    id: 'evt-culinary-plating-masterclass',
    title: 'Artisan Culinary & Plating Masterclass',
    category: 'Workshops',
    dateISO: '2027-03-06',
    dateLabel: '6 March 2027',
    timeLabel: '02:00 PM – 06:00 PM',
    venue: 'Indiranagar Studio Kitchen',
    city: 'Bengaluru',
    address: '100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038',
    price: 949,
    featured: false,
    ticketsLeft: 14,
    organizer: 'Atelier Gastronomy',
    image:
      'https://images.unsplash.com/photo-1544197150-b99a580bb7a8?auto=format&fit=crop&w=1200&q=80',
    description:
      'Intimate small-batch culinary workshop covering modern plating geometry, seasonal spice infusions, and live tasting paired with artisanal zero-proof infusions.',
    ticketTiers: [
      { id: 'station', name: 'Cooking Station', price: 949, perk: 'Ingredients, apron & tasting' },
    ],
  },
  {
    id: 'evt-electronic-resonance-arena',
    title: 'Electronic Resonance Arena',
    category: 'Music',
    dateISO: '2027-03-13',
    dateLabel: '13 March 2027',
    timeLabel: '06:00 PM – 11:59 PM',
    venue: 'Phoenix Courtyard Arena',
    city: 'Pune',
    address: 'Viman Nagar Road, Clover Park, Pune 411014',
    price: 1499,
    featured: false,
    ticketsLeft: 39,
    organizer: 'SubBass Audio',
    image:
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1200&q=80',
    description:
      'An audiovisual electronic showcase combining synchronized laser arrays, bespoke 360° sound rigs, and back-to-back sets from top international and Indian DJs.',
    ticketTiers: [
      { id: 'ga', name: 'Arena General', price: 1499, perk: 'Main floor standing access' },
      { id: 'vip', name: 'Elevated Lounge', price: 2799, perk: 'Private bar & viewing terrace' },
    ],
  },
];
