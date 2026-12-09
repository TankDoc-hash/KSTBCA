export type SelectionCategory = "Men's Senior" | 'U-17 Boys' | 'U-17 Girls';

export type PlayingPosition =
  | ''
  | 'Batsman'
  | 'Bowler'
  | 'All-Rounder'
  | 'Wicket-Keeper';

export interface EvaluationPillar {
  number: string;
  tag: string;
  title: string;
  description: string;
}

export interface ReadinessItem {
  id: string;
  title: string;
  description: string;
}

export interface DivisionCard {
  id: SelectionCategory;
  badge: string;
  title: string;
  venue: string;
  description: string;
  ctaLabel: string;
  image: string;
  requiresGuardian: boolean;
}

export interface HeritageCard {
  badge: string;
  title: string;
  description: string;
  image: string;
}

export interface MilestoneItem {
  year: string;
  title: string;
  description: string;
  highlight?: boolean;
}

export interface MissionPillar {
  number: string;
  title: string;
  description: string;
}

export interface LeadershipMember {
  name: string;
  role: string;
}

export interface TournamentVenue {
  division: string;
  venueName: string;
  location: string;
  highlight: string;
}

export interface PathwayStage {
  level: string;
  tag: string;
  title: string;
  description: string;
  stageLabel: string;
  footerLabel: string;
  isFinal?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const SELECTION_CATEGORIES: SelectionCategory[] = [
  "Men's Senior",
  'U-17 Boys',
  'U-17 Girls',
];

export const PLAYING_POSITIONS: Exclude<PlayingPosition, ''>[] = [
  'Batsman',
  'Bowler',
  'All-Rounder',
  'Wicket-Keeper',
];

export const KARNATAKA_LOCATIONS: string[] = [
  'Bengaluru Urban',
  'Bengaluru Rural',
  'Mysuru',
  'Mangaluru (Dakshina Kannada)',
  'Hubballi-Dharwad',
  'Belagavi',
  'Kalaburagi',
  'Ballari',
  'Davangere',
  'Shivamogga',
  'Tumakuru',
  'Udupi',
  'Mandya',
  'Hassan',
  'Kolar',
  'Chikkamagaluru',
  'Chitradurga',
  'Vijayapura',
  'Bagalkote',
  'Bidar',
  'Raichur',
  'Koppal',
  'Gadag',
  'Haveri',
  'Karwar (Uttara Kannada)',
  'Kodagu (Madikeri)',
  'Chamarajanagar',
  'Chikkaballapur',
  'Ramanagara',
  'Yadgir',
  'Vijayanagara (Hosapete)',
  'Other (Specify)',
];

export const EVALUATION_PILLARS: EvaluationPillar[] = [
  {
    number: '01',
    tag: 'THE POWER & SHOT SELECTION',
    title: 'BATTING & POWER-HITTING',
    description:
      'Evaluated on timing, strike rotation, boundary-hitting ability, and composure against pace and spin with the tennis ball.',
  },
  {
    number: '02',
    tag: 'LINE, LENGTH & VARIATIONS',
    title: 'BOWLING & VARIATIONS',
    description:
      'Assessed on accuracy, pace, yorker execution, cutters, and control tailored specifically for 10-over tennis ball cricket.',
  },
  {
    number: '03',
    tag: 'REFLEXES & CATCHING HANDS',
    title: 'FIELDING & AGILITY',
    description:
      'Selectors observe ground speed, safe catching hands, throwing accuracy, and sharpness inside the 30-yard circle.',
  },
  {
    number: '04',
    tag: 'MATCH AWARENESS & ATTITUDE',
    title: 'GAME SENSE & FITNESS',
    description:
      'Running between wickets, tactical awareness in short-format pressure moments, and overall team discipline.',
  },
];

export const READINESS_CHECKLIST: ReadinessItem[] = [
  {
    id: 'attire',
    title: 'ATHLETIC SPORTS ATTIRE',
    description:
      'Comfortable cricket whites or track sportswear with non-slip sports/turf shoes.',
  },
  {
    id: 'id-proof',
    title: 'VALID PHOTO & AGE PROOF',
    description:
      'Government-issued ID (Aadhaar or birth proof for U-17 Boys & U-17 Girls trials).',
  },
  {
    id: 'hydration',
    title: 'HYDRATION & ESSENTIALS',
    description:
      'Personal water bottle, cap, and sunscreen for outdoor ground sessions.',
  },
  {
    id: 'discipline',
    title: 'REPORTING DISCIPLINE',
    description:
      'Arrive ahead of your assigned trial slot for warm-up and check-in.',
  },
];

export const DIVISIONS: DivisionCard[] = [
  {
    id: "Men's Senior",
    badge: 'OPEN DIVISION',
    title: "MEN'S SENIOR",
    venue: 'Senior Federation Cup · BGS Vijayanagar Ground',
    description:
      'For competitive male Tennis Ball Cricketers ready for Bengaluru & Karnataka state-level T10 selection.',
    ctaLabel: "APPLY FOR MEN'S SENIOR",
    image: '/images/mens-senior.jpg',
    requiresGuardian: false,
  },
  {
    id: 'U-17 Boys',
    badge: 'JUNIOR PATHWAY',
    title: 'U-17 BOYS',
    venue: 'U-17 Federation Cup · Cambridge Institute of Technology',
    description:
      'For emerging under-17 boys building towards district, state, and national-level T10 competition. Parent consent required.',
    ctaLabel: 'APPLY FOR U-17 BOYS',
    image: '/images/u17-boys.jpg',
    requiresGuardian: true,
  },
  {
    id: 'U-17 Girls',
    badge: 'JUNIOR PATHWAY',
    title: 'U-17 GIRLS',
    venue: 'U-17 Federation Cup · Cambridge Institute of Technology',
    description:
      'For talented under-17 girls entering organised state and national Tennis Ball Cricket. Parent consent required.',
    ctaLabel: 'APPLY FOR U-17 GIRLS',
    image: '/images/u17-girls.jpg',
    requiresGuardian: true,
  },
];

export const TOURNAMENT_INFO = {
  eyebrow: 'FLAGSHIP NATIONAL TOURNAMENT',
  title: '3RD DR. ABDUL HAKEEM MEMORIAL',
  subtitle: 'NATIONAL TENNIS BALL CRICKET T10 FEDERATION CUP 2026',
  dates: '26–29 DECEMBER 2026',
  city: 'BENGALURU, KARNATAKA',
  description:
    'Hosted by the Karnataka State Tennis Ball Cricket Association (KSTBCA), the 3rd Federation Cup brings together top state squads from across India for four days of high-intensity T10 Tennis Ball Cricket—broadcast live on FanCode.',
  stats: [
    { value: '20+', label: 'PARTICIPATING STATES' },
    { value: '30', label: 'STATE TEAMS' },
    { value: '600', label: 'PLAYERS' },
    { value: '60', label: 'LIVE MATCHES' },
  ],
  venues: [
    {
      division: 'SENIOR FEDERATION CUP',
      venueName: 'BGS Vijayanagar Ground',
      location: 'Vijayanagar, Bengaluru, Karnataka',
      highlight: "Hosting Men's Senior national fixtures across 4 match days",
    },
    {
      division: 'U-17 FEDERATION CUP',
      venueName: 'Cambridge Institute of Technology',
      location: 'KR Puram, Bengaluru, Karnataka',
      highlight: 'Hosting U-17 Boys & U-17 Girls national competition',
    },
  ] as TournamentVenue[],
  broadcastFeatures: [
    'Live Streaming on FanCode',
    'Ball-by-Ball Live Scores',
    'Fixtures & Schedules',
    'Match Highlights & Recaps',
  ],
  participatingStates: [
    'Karnataka',
    'Goa',
    'Telangana',
    'Andhra Pradesh',
    'Punjab',
    'Haryana',
    'Uttar Pradesh',
    'Uttarakhand',
    'Madhya Pradesh',
    'Himachal Pradesh',
    'Jammu & Kashmir',
    'Bihar',
    'Jharkhand',
    'Chhattisgarh',
    'Assam',
  ],
};

export const MISSION_PILLARS: MissionPillar[] = [
  {
    number: '01',
    title: 'ACCESSIBLE PARTICIPATION',
    description:
      'Creating open, affordable opportunities for Tennis Ball Cricketers from both rural and urban communities across Karnataka.',
  },
  {
    number: '02',
    title: 'GRASSROOTS TALENT',
    description:
      'District trials and structured coaching pathways that identify and nurture emerging players across all districts.',
  },
  {
    number: '03',
    title: 'ORGANISED COMPETITION',
    description:
      'Disciplined state teams and flagship national tournaments that give Karnataka athletes a real stage to compete.',
  },
];

export const ASSOCIATION_MILESTONES: MilestoneItem[] = [
  {
    year: '2013',
    title: 'KSTBCA ESTABLISHED',
    description:
      'Founded to promote and develop organised Tennis Ball Cricket across Karnataka with a clear, player-first pathway.',
  },
  {
    year: '2014',
    title: 'INAUGURAL ILKAL PREMIER LEAGUE',
    description:
      'Launched organised district-level league cricket in Karnataka, expanding competitive grassroots participation.',
  },
  {
    year: '2016',
    title: 'NEPAL INTERNATIONAL WINNERS',
    description:
      'KSTBCA represented India’s Karnataka talent abroad and emerged as champions at an international tournament in Nepal.',
    highlight: true,
  },
  {
    year: '2022',
    title: 'INAUGURAL DR. ABDUL HAKEEM MEMORIAL CUP',
    description:
      'Organised the inaugural Dr. Abdul Hakeem Memorial Cup in Bijapur in honour of our founding member—and emerged as winners.',
    highlight: true,
  },
  {
    year: '2025',
    title: 'PCM MASTERPLAN CUP, GOA RUNNERS-UP & PURI NATIONALS',
    description:
      'Organised the PCM Masterplan Cup, finished Runners-Up at the National T10 Championship in Goa, and competed at the National T10 Tournament in Puri, Odisha.',
  },
  {
    year: '2026',
    title: '3RD NATIONAL T10 FEDERATION CUP, BENGALURU',
    description:
      'Hosting 30 state teams and 600 players from 20+ states in Bengaluru (26–29 Dec 2026) with live broadcast on FanCode.',
    highlight: true,
  },
];

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  { name: 'Aabid Husen Hakeem', role: 'President' },
  { name: 'Shaheeda Begum', role: 'General Secretary' },
  { name: 'Nithin', role: 'Vice President' },
  { name: 'Rohit Mahesh', role: 'General Secretary' },
  { name: 'Dr. Ashok Kumar Jadhav', role: 'Head of Technical Committee' },
];

export const HERITAGE_HIGHLIGHTS: HeritageCard[] = [
  {
    badge: 'SINCE 2013 · KARNATAKA',
    title: 'GRASSROOTS TO STATE SQUAD',
    description:
      'Over a decade of organising district trials, leagues, and state representation across urban and rural Karnataka.',
    image: '/images/heritage-grassroots.jpg',
  },
  {
    badge: 'NATIONAL PODIUM · 2025 GOA',
    title: 'NATIONAL T10 RUNNERS-UP',
    description:
      'Karnataka finished as Runners-Up at the All-India T10 Tennis Ball Cricket Championship in Goa and competed at Puri, Odisha.',
    image: '/images/heritage-runners-up.jpg',
  },
  {
    badge: '26–29 DEC 2026 · BENGALURU',
    title: '3RD FEDERATION CUP STAGE',
    description:
      '3rd Dr. Abdul Hakeem Memorial National T10 Federation Cup bringing 20+ states, 30 teams, and 600 players to Bengaluru.',
    image: '/images/heritage-federation-cup.jpg',
  },
];

export const PATHWAY_STAGES: PathwayStage[] = [
  {
    level: 'LEVEL 1',
    tag: 'CITY & DISTRICT',
    title: 'CITY REPRESENTATION',
    description:
      'Earn an opportunity to represent Bengaluru or your district in organised Tennis Ball Cricket through KSTBCA trials.',
    stageLabel: 'STAGE 01',
    footerLabel: 'NEXT STAGE',
  },
  {
    level: 'LEVEL 2',
    tag: 'KARNATAKA SQUAD',
    title: 'STATE REPRESENTATION',
    description:
      "Compete for a place in the Karnataka State Tennis Ball Cricket squad across Men's Senior, U-17 Boys, and U-17 Girls.",
    stageLabel: 'STAGE 02',
    footerLabel: 'NEXT STAGE',
  },
  {
    level: 'LEVEL 3',
    tag: 'FEDERATION CUP · DEC 2026',
    title: 'NATIONAL COMPETITION',
    description:
      'Step onto the national T10 stage in Bengaluru against 30 state teams from 20+ states, streamed live on FanCode.',
    stageLabel: 'STAGE 03',
    footerLabel: 'NEXT STAGE',
  },
  {
    level: 'LEVEL 4',
    tag: 'NATIONAL PATHWAY',
    title: 'THE BIGGER DREAM',
    description:
      'Work towards higher national and international Tennis Ball Cricket pathways through consistent on-field performance.',
    stageLabel: 'STAGE 04',
    footerLabel: 'THE BIGGER DREAM',
    isFinal: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'leather-vs-tennis',
    question: '1. IS THIS FOR LEATHER-BALL CRICKET (KSCA) OR TENNIS BALL CRICKET?',
    answer:
      'These official selection trials are conducted by the Karnataka State Tennis Ball Cricket Association (KSTBCA) exclusively for Tennis Ball Cricket (T10) formats, not leather-ball KSCA selections.',
  },
  {
    id: 'who-can-register',
    question: '2. WHO CAN REGISTER FOR THE KSTBCA SELECTION TRIALS?',
    answer:
      "Players across Karnataka can register in three competitive divisions: Men's Senior, U-17 Boys, and U-17 Girls. Players applying in the U-17 Boys and U-17 Girls divisions require parent or guardian consent and valid age proof.",
  },
  {
    id: 'outside-bengaluru',
    question: '3. CAN PLAYERS FROM OUTSIDE BENGALURU PARTICIPATE?',
    answer:
      'Yes. KSTBCA selection trials welcome Tennis Ball Cricketers from every district of Karnataka. Select your district or city in the registration form so coordinators can share relevant district and Bengaluru trial updates.',
  },
  {
    id: 'federation-cup-connection',
    question: '4. WHAT IS THE 3RD DR. ABDUL HAKEEM MEMORIAL FEDERATION CUP 2026?',
    answer:
      "It is KSTBCA's flagship national T10 Tennis Ball Cricket tournament hosted in Bengaluru from 26–29 December 2026, featuring 30 state teams and 600 players from 20+ states across BGS Vijayanagar Ground (Senior) and Cambridge Institute of Technology, KR Puram (U-17), with live streaming on FanCode.",
  },
  {
    id: 'what-happens',
    question: '5. WHAT HAPPENS DURING A TENNIS BALL CRICKET TRIAL SESSION?',
    answer:
      'Official KSTBCA selectors evaluate players on-field across four pillars: batting & power-hitting, bowling accuracy & variations, fielding agility & catching, and short-format game sense & fitness tailored to T10 Tennis Ball Cricket.',
  },
  {
    id: 'updates-after-register',
    question: '6. HOW WILL I RECEIVE UPDATES AND DOES REGISTERING GUARANTEE SELECTION?',
    answer:
      'Trial dates, reporting times, and ground venues are shared directly to your registered mobile number and optional email. Registration confirms your eligibility to attend trials; squad selection is strictly merit-based on on-field performance.',
  },
];

export interface GalleryPhoto {
  id: string;
  title: string;
  caption: string;
  category: 'Tournaments & Trophies' | 'Trials & Matches' | 'Team & Heritage';
  year: string;
  location: string;
  image: string;
}

export const GALLERY_CATEGORIES: Array<'All' | GalleryPhoto['category']> = [
  'All',
  'Tournaments & Trophies',
  'Trials & Matches',
  'Team & Heritage',
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'goa-national-runners-up',
    title: 'All-India National T10 Championship — Runners-Up',
    caption:
      'Karnataka State Tennis Ball Cricket squad celebrating a podium finish as Runners-Up at the National T10 Championship in Goa.',
    category: 'Tournaments & Trophies',
    year: '2025',
    location: 'Goa',
    image: '/images/heritage-runners-up.jpg',
  },
  {
    id: 'karnataka-trophy-squad',
    title: 'Karnataka State Squad on the National Stage',
    caption:
      'Players, coaches, and KSTBCA officials representing Karnataka with medals and championship honours at the All-India Tennis Ball Cricket Championship.',
    category: 'Team & Heritage',
    year: '2025',
    location: 'All-India Championship',
    image: '/images/karnataka-trophy-team.jpg',
  },
  {
    id: 'federation-cup-bengaluru',
    title: 'Federation Cup — Floodlit National Stage',
    caption:
      'Teams from across India coming together under lights in Bengaluru for the flagship Dr. Abdul Hakeem Memorial National T10 Federation Cup.',
    category: 'Tournaments & Trophies',
    year: '2026',
    location: 'Bengaluru, Karnataka',
    image: '/images/heritage-federation-cup.jpg',
  },
  {
    id: 'grassroots-district-trials',
    title: 'District Grassroots Trials & Community Cricket',
    caption:
      'Discovering Tennis Ball Cricket talent from rural and urban communities across Karnataka since 2013.',
    category: 'Team & Heritage',
    year: '2024',
    location: 'Karnataka Districts',
    image: '/images/heritage-grassroots.jpg',
  },
  {
    id: 'mens-senior-trials-action',
    title: "Men's Senior T10 Selection Trial Action",
    caption:
      'Power-hitting and high-tempo T10 match simulation during official KSTBCA Senior selection trials.',
    category: 'Trials & Matches',
    year: '2025',
    location: 'Bengaluru, Karnataka',
    image: '/images/mens-senior.jpg',
  },
  {
    id: 'u17-boys-pathway',
    title: 'U-17 Boys Junior Pathway Showcase',
    caption:
      'Emerging under-17 Karnataka batters displaying composure and strokeplay at KSTBCA youth selection camps.',
    category: 'Trials & Matches',
    year: '2025',
    location: 'Bengaluru, Karnataka',
    image: '/images/u17-boys.jpg',
  },
  {
    id: 'u17-girls-pathway',
    title: 'U-17 Girls Selection Camp',
    caption:
      'Talented under-17 girls from across Karnataka competing for state squad spots in organised T10 Tennis Ball Cricket.',
    category: 'Trials & Matches',
    year: '2025',
    location: 'Bengaluru, Karnataka',
    image: '/images/u17-girls.jpg',
  },
];

export const OFFICIAL_CONTACT = {
  phone: '+91 98440 41484',
  phoneHref: 'tel:+919844041484',
  email: 'kstbca@gmail.com',
  emailHref: 'mailto:kstbca@gmail.com',
  location: 'Bengaluru, Karnataka',
};
