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
  image: string;
}

export interface PatronMember {
  name: string;
  badge: string;
  role: string;
  bio: string;
  image: string;
}

export interface TournamentVenue {
  division: string;
  venueName: string;
  location: string;
  attendance: string;
  highlight: string;
}

export interface ParticipantExperienceItem {
  number: string;
  title: string;
  description: string;
}

export interface ConfirmedPartner {
  name: string;
  role: string;
  detail: string;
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
  'Bengaluru',
  'Mysore',
  'Mangalore',
  'Hubli',
  'Shimoga',
  'Hassan',
  'Belagavi',
  'Bijapur',
  'Bagalkot',
];

export const LOCATION_TRIAL_DATES: Record<string, string[]> = {
  Bengaluru: ['Sunday, 13 December 2026', 'Sunday, 20 December 2026'],
  Bijapur: ['Wednesday, 16 December 2026'],
  Bagalkot: ['Saturday, 19 December 2026'],
  Shimoga: ['Sunday, 20 December 2026'],
};

export const BENGALURU_TRIAL_DATES: string[] = LOCATION_TRIAL_DATES.Bengaluru;

export const INFLUENCER_COUPON_CODES: string[] = [
  'KST101',
  'KST102',
  'KST103',
  'KST104',
  'KST105',
  'KST106',
  'KST107',
  'KST108',
  'KST109',
  'KST110',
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

export const OFFICIAL_TOURNAMENT_NAME =
  "DR. ABDUL HAKEEM MEMORIAL T10 TBCAI MEN'S SENIOR FEDERATION CUP CHAMPIONSHIP 2026 & UNDER-17 BOYS AND GIRLS CHAMPIONSHIPS";

export const TOURNAMENT_INFO = {
  eyebrow: 'OFFICIAL SELECTION FOR NATIONAL CHAMPIONSHIP',
  title:
    "DR. ABDUL HAKEEM MEMORIAL T10 TBCAI MEN'S SENIOR FEDERATION CUP CHAMPIONSHIP 2026",
  companionTitle: '& UNDER-17 BOYS AND GIRLS CHAMPIONSHIPS',
  fullName: OFFICIAL_TOURNAMENT_NAME,
  dates: '26–29 DECEMBER 2026',
  city: 'BENGALURU, KARNATAKA',
  selectionNotice:
    'These KSTBCA selection trials are conducted specifically to select the official Karnataka squads competing in the Dr. Abdul Hakeem Memorial T10 TBCAI Men’s Senior Federation Cup Championship 2026 & Under-17 Boys and Girls Championships.',
  description:
    'Hosted in Bengaluru by the Karnataka State Tennis Ball Cricket Association (KSTBCA), this flagship four-day national championship brings together 30 state teams and 600 players from 20+ states for 60 high-intensity T10 Tennis Ball Cricket matches—broadcast live on FanCode.',
  stats: [
    { value: '20+', label: 'PARTICIPATING STATES' },
    { value: '30', label: 'STATE TEAMS' },
    { value: '600', label: 'PLAYERS' },
    { value: '60', label: 'LIVE MATCHES · 4 DAYS' },
  ],
  reachStats: [
    { value: '75,000+', label: 'PROJECTED DIGITAL VIEWERS' },
    { value: '2,50,000+', label: 'PROJECTED VIDEO VIEWS' },
    { value: '10,000+', label: 'PROJECTED ON-GROUND VISITS' },
  ],
  competitionCategories: [
    { number: '01', title: "MEN'S SENIOR" },
    { number: '02', title: "WOMEN'S SENIOR" },
    { number: '03', title: 'U-17 BOYS AND GIRLS' },
  ],
  venues: [
    {
      division: "MEN'S SENIOR FEDERATION CUP",
      venueName: 'BGS Vijayanagar Ground',
      location: 'Vijayanagar, Bengaluru, Karnataka',
      attendance: '5,000+ projected spectator visits',
      highlight:
        "Hosting Men's Senior national fixtures across 4 match days (700–1,200 daily spectators, up to 2,000 on peak match days).",
    },
    {
      division: 'UNDER-17 BOYS & GIRLS CHAMPIONSHIPS',
      venueName: 'Cambridge Institute of Technology',
      location: 'KR Puram, Bengaluru, Karnataka',
      attendance: '4,000+ projected spectator visits',
      highlight:
        'Hosting the Under-17 Boys and Girls national competition (500–900 daily spectators, up to 1,500 on peak days).',
    },
  ] as TournamentVenue[],
  experiencePillars: [
    {
      number: '01',
      title: 'NATIONAL COMPETITION',
      description:
        'A shared platform for state teams to test their game and represent Karnataka on a national T10 stage.',
    },
    {
      number: '02',
      title: 'SPORTSMANSHIP',
      description:
        'A setting that places respect, fair play, and shared purpose at the centre of every match.',
    },
    {
      number: '03',
      title: 'NEW CONNECTIONS',
      description:
        'An opportunity for players, officials, coaches, and supporters from 20+ states to connect through the game.',
    },
  ] as ParticipantExperienceItem[],
  confirmedPartners: [
    {
      name: 'FanCode',
      role: 'Confirmed Streaming Partner',
      detail: 'Live Streaming, Ball-by-Ball Live Scores, Fixtures & Match Highlights',
    },
    {
      name: 'Cambridge Group of Institutions',
      role: 'Event & U-17 Venue Partner',
      detail: 'KR Puram, Bengaluru — Official Host Venue for U-17 Championships',
    },
    {
      name: 'ODA Digital (ODA Enterprises)',
      role: 'Event & Digital Partner',
      detail: 'Branding, Pre-Event Campaigns, Match-Day Updates & Highlights',
    },
  ] as ConfirmedPartner[],
  broadcastFeatures: [
    'Live Streaming on FanCode',
    'Ball-by-Ball Live Scores',
    'Fixtures & Schedules',
    'Match Highlights & Recaps',
  ],
  participatingStates: [
    'Karnataka',
    'Uttarakhand',
    'Uttar Pradesh',
    'Punjab',
    'Telangana',
    'Madhya Pradesh',
    'Jharkhand',
    'Himachal Pradesh',
    'Jammu & Kashmir',
    'Goa',
    'Haryana',
    'Chhattisgarh',
    'Bihar',
    'Andhra Pradesh',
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
    title:
      "DR. ABDUL HAKEEM MEMORIAL T10 TBCAI MEN'S SENIOR FEDERATION CUP & U-17 CHAMPIONSHIPS",
    description:
      'Hosting 30 state teams and 600 players from 20+ states in Bengaluru (26–29 Dec 2026) with live broadcast on FanCode.',
    highlight: true,
  },
];

export const LEADERSHIP_TEAM: LeadershipMember[] = [
  {
    name: 'Aabid Husen Hakeem',
    role: 'President',
    image: '/images/leadership/aabid-husen-hakeem.jpg',
  },
  {
    name: 'Shaheeda Begum',
    role: 'General Secretary',
    image: '/images/leadership/shaheeda-begum.jpg?v=2',
  },
  {
    name: 'Nithin',
    role: 'Vice President',
    image: '/images/leadership/nithin.jpg',
  },
  {
    name: 'Rohit Mahesh',
    role: 'General Secretary',
    image: '/images/leadership/rohit-mahesh.jpg',
  },
  {
    name: 'Dr. Ashok Kumar Jadhav',
    role: 'Head of Technical Committee',
    image: '/images/leadership/dr-ashok-kumar-jadhav.jpg',
  },
];

export const PATRON_MEMBER: PatronMember = {
  name: 'Brijesh Patel',
  badge: 'DISTINGUISHED CRICKET PATRON',
  role: 'Former Indian Cricketer · Former IPL Governing Council Chairman',
  bio: 'An iconic figure in Karnataka and Indian cricket administration, inspiring disciplined grassroots pathways and national sporting standards for emerging cricketers across Karnataka.',
  image: '/images/leadership/brijesh-patel.jpg',
};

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
    title: 'NATIONAL CHAMPIONSHIP STAGE',
    description:
      "Dr. Abdul Hakeem Memorial T10 TBCAI Men's Senior Federation Cup Championship 2026 & Under-17 Boys and Girls Championships — 20+ states, 30 teams, and 600 players.",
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
    tag: 'T10 TBCAI · DEC 2026',
    title: 'NATIONAL COMPETITION',
    description:
      "Step onto the national stage in Bengaluru at the Dr. Abdul Hakeem Memorial T10 TBCAI Men's Senior Federation Cup & Under-17 Championships against 30 state teams, streamed live on FanCode.",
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
    question:
      "4. WHICH TOURNAMENT ARE THESE SELECTION TRIALS FOR?",
    answer:
      "These official KSTBCA selection trials are conducted to select Karnataka squads for the Dr. Abdul Hakeem Memorial T10 TBCAI Men's Senior Federation Cup Championship 2026 & Under-17 Boys and Girls Championships in Bengaluru (26–29 December 2026), featuring 30 state teams and 600 players from 20+ states across BGS Vijayanagar Ground (Senior) and Cambridge Institute of Technology, KR Puram (U-17), with live streaming on FanCode.",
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

export interface GalleryImageItem {
  id: string;
  image: string;
  alt: string;
}

export const GALLERY_IMAGES: GalleryImageItem[] = [
  {
    id: 'kstbca-01',
    image: '/images/gallery/kstbca-01.jpg',
    alt: 'KSTBCA Karnataka squad at T10 All India Tennis Ball Cricket Championship 2025',
  },
  {
    id: 'kstbca-02',
    image: '/images/gallery/kstbca-02.jpg',
    alt: 'KSTBCA championship victory celebration with trophies and garlands',
  },
  {
    id: 'kstbca-03',
    image: '/images/gallery/kstbca-03.jpg',
    alt: 'Karnataka players holding XXV Federation Cup Runner-Up trophy',
  },
  {
    id: 'kstbca-04',
    image: '/images/gallery/kstbca-04.jpg',
    alt: 'KSTBCA team lined up on the ground in official jerseys',
  },
  {
    id: 'kstbca-05',
    image: '/images/gallery/kstbca-05.jpg',
    alt: 'T10 All India Tennis Ball Cricket Championship 2025 presentation ceremony',
  },
  {
    id: 'kstbca-06',
    image: '/images/gallery/kstbca-06.jpg',
    alt: 'Participating teams and KSTBCA officials group photograph on field',
  },
  {
    id: 'kstbca-07',
    image: '/images/gallery/kstbca-07.jpg',
    alt: 'Kannada Prabha coverage of Karnataka advancing to quarterfinals',
  },
  {
    id: 'kstbca-08',
    image: '/images/gallery/kstbca-08.jpg',
    alt: 'Press coverage of Karnataka strong opening wins at National T10 Championship',
  },
  {
    id: 'kstbca-09',
    image: '/images/gallery/kstbca-09.jpg',
    alt: 'Kannada Prabha coverage of Karnataka Runners-Up finish at Goa Nationals',
  },
  {
    id: 'kstbca-10',
    image: '/images/gallery/kstbca-10.jpg',
    alt: 'KSTBCA archival tournament collage',
  },
  {
    id: 'kstbca-11',
    image: '/images/gallery/kstbca-11.jpg',
    alt: 'KSTBCA Memorandum of Association and Rules archival cover',
  },
];

export const OFFICIAL_CONTACT = {
  phone: '+91 98440 41484',
  phoneHref: 'tel:+919844041484',
  email: 'kstbca@gmail.com',
  emailHref: 'mailto:kstbca@gmail.com',
  location: 'Bengaluru, Karnataka',
};
