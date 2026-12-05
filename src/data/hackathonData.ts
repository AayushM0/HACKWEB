export interface Pillar {
  id: string;
  number: string;
  title: string;
  description: string;
  featured?: boolean;
}

export interface Metric {
  value: string;
  label: string;
  sublabel?: string;
}

export interface Round {
  badge: string;
  title: string;
  description: string;
}

export interface JuryMember {
  name: string;
  initials: string;
  role: string;
  highlights: string[];
}

export interface SponsorBenefit {
  number: string;
  title: string;
  description: string;
}

export interface ContactPerson {
  name: string;
  role: string;
  phone: string;
  email: string;
}

export const EVENT_INFO = {
  name: 'Hack-O-Vation',
  year: '2027',
  fullTitle: 'Hack-O-Vation 2027',
  organizer: 'GFG Campus Body, IIIT Kota',
  institute: 'Indian Institute of Information Technology, Kota',
  location: 'IIIT Kota campus, Rajasthan',
  proposedDates: 'January 2027 (tentative)',
  format: 'Offline, 30-hour hackathon (Coding & Presentation)',
  teamSize: '3 to 4 members',
  participants: 'Open to all engineering students enrolled at recognized institutions.',
  chapterEmail: 'geeksforgeeks@iiitkota.ac.in',
  aboutChapter:
    'GFG Campus Body is the student chapter of GeeksforGeeks at the Indian Institute of Information Technology, Kota. The chapter runs coding contests, workshops, technical events and hackathons for the student community, with an emphasis on practical skills, problem solving and peer learning.',
  aboutEvent:
    "Hack-O-Vation is GFG's flagship event where teams of three to four students pick a problem statement, build a working prototype in 30 hours, and present it to a panel of judges. The event is open to students of all years, with a separate recognition category for first-year teams so beginners can take part with confidence.",
  plans2027:
    'We expect a larger edition than last year, with more registrations and more participating teams as we will be allowing inter-college participants too. The format of three rounds, mentorship, a mid-event evaluation and a final presentation to a jury stays, with upgraded venue arrangements, mentoring, prizes and overall participant experience.',
};

export const PILLARS: Pillar[] = [
  {
    id: 'mentorship',
    number: '01',
    title: 'Expert Mentorship',
    description:
      'Guidance sessions with mentors to help teams refine their ideas and build better solutions.',
    featured: true,
  },
  {
    id: 'mid-eval',
    number: '02',
    title: 'Mid-Evaluation Rounds',
    description:
      'Progress reviews with feedback to track development and improve project outcomes.',
  },
  {
    id: 'twists',
    number: '03',
    title: 'Surprise Twists & Challenges',
    description:
      'Unexpected challenges and fun activities to test creativity, teamwork and problem-solving skills.',
  },
  {
    id: 'real-world',
    number: '04',
    title: 'Real-World Building',
    description:
      'Build working prototypes within 30 hours and showcase practical solutions.',
  },
  {
    id: 'inter-college',
    number: '05',
    title: 'Inter-College Participation',
    description:
      'Expanding beyond IIIT Kota to welcome students from other colleges and universities.',
  },
  {
    id: 'showcase',
    number: '06',
    title: 'Final Project Showcase',
    description:
      'Present innovative solutions before judges and compete for exciting prizes and recognition.',
    featured: true,
  },
];

export const TRACK_RECORD_2026 = {
  dates: '6 to 8 February 2026',
  venue: 'Academic Block (LTs), IIIT Kota',
  prizeSummary: 'Total prize pool worth 1.5 lakh+ (in cash, GFG premium subscriptions and merchandise)',
  perksSummary: 'Certificates, GFG Connect voucher, 50% course discount vouchers',
  specialNote: 'Prizes for the top two first-year teams',
  metrics: [
    { value: '250+', label: 'Participants at the Grand Finale', sublabel: 'Hack-O-Vation 1.0' },
    { value: '61+', label: 'Prototypes', sublabel: 'shipped' },
    { value: '24 hrs', label: 'Building', sublabel: 'sprint' },
    { value: '₹1.5L+', label: 'Prize Pool', sublabel: 'cash & perks' },
  ] as Metric[],
  rounds: [
    {
      badge: 'R1',
      title: 'Round 1 · Ideation',
      description:
        'PDF proposals covering problem, solution, tech stack and wireframes. Shortlisted teams moved to Round 2.',
    },
    {
      badge: 'R2',
      title: 'Round 2 · Build',
      description:
        'Building prototype began. Teams received mentorship, mid-event evaluations, live technical challenges and technical questioning.',
    },
    {
      badge: 'R3',
      title: 'Round 3 · Finale',
      description:
        'Selected teams pitched to the jury, followed by results and prizes.',
    },
  ] as Round[],
  jury: [
    {
      name: 'Anubhav Sethi',
      initials: 'AS',
      role: 'SWE 3 — Google',
      highlights: [
        'Ex-Amazon/AWS, HiLabs Inc',
        '2x Gold Medalist',
        'System Design & Gen AI Coach',
      ],
    },
    {
      name: 'Shivam Somani',
      initials: 'SS',
      role: 'SDE 2 @ Microsoft',
      highlights: [
        'Tech AI & Career Coach',
        'Top 1% LinkedIn',
        'Industry Mentor',
      ],
    },
  ] as JuryMember[],
};

export const SPONSORSHIP_TIERS = [
  {
    tier: 'Title Partner',
    tagline: 'Headline ownership of Hack-O-Vation 2027',
    highlights: [
      'Co-branded event title & main stage presence',
      'Dedicated keynote / opening & closing address',
      'Custom sponsor problem statement & judging seat',
      'Priority talent access & resume book',
    ],
    accent: true,
  },
  {
    tier: 'Associate Partner',
    tagline: 'High-impact brand & developer engagement',
    highlights: [
      'Prominent logo on all digital & print collateral',
      'Dedicated API / product showcase workshop',
      'Mentorship & mid-evaluation panel participation',
      'Direct campus recruiting & booth presence',
    ],
    accent: false,
  },
  {
    tier: 'Supporting Partner',
    tagline: 'Targeted community & track support',
    highlights: [
      'Logo placement on website, certificates & banners',
      'Support specific perks, kits, or fun challenges',
      'Social media & event coverage mentions',
      'Connect with top first-year & senior builders',
    ],
    accent: false,
  },
];

export const SPONSOR_BENEFITS: SponsorBenefit[] = [
  {
    number: '01',
    title: 'Visibility',
    description: 'Students, faculty and judges see your brand across a full weekend.',
  },
  {
    number: '02',
    title: 'Brand Association',
    description: 'Link your name with learning, innovation and student talent.',
  },
  {
    number: '03',
    title: 'Talent Access',
    description: 'Early access to students for internships, hiring drives and campus programmes.',
  },
  {
    number: '04',
    title: 'Product Showcase',
    description: "Put your tools, APIs or products in participants' hands while they build.",
  },
  {
    number: '05',
    title: 'Wide Reach',
    description: 'Posters, brochure, certificates, social media pages and event coverage carry your logo.',
  },
  {
    number: '06',
    title: 'Community Goodwill',
    description: 'Back a free, beginner-friendly event with a dedicated first-year track.',
  },
];

export const SUPPORT_WAYS = [
  { title: 'Cash Prizes & Rewards', detail: 'Recognizing winning teams' },
  { title: 'Food & Refreshments', detail: 'Ensuring participant hospitality' },
  { title: 'Certificates & Branding', detail: 'Providing event recognition and promotion' },
  { title: 'Platform Credits', detail: 'Providing platform credits and access to premium tools' },
  { title: 'Technical Support', detail: 'Infrastructure and necessary resources' },
  { title: 'Mentorship & Evaluation', detail: 'Offering expert guidance and conducting evaluation rounds' },
  { title: 'Fun Activities', detail: 'Organizing interactive games and exciting twists' },
  { title: 'Participant Kits', detail: 'Providing goodies and event merchandise' },
];

export interface CurrentSponsor {
  id: string;
  name: string;
  logo: string;
  website: string;
  role: string;
  highlight?: string;
  description: string;
}

export const CURRENT_SPONSORS_INTRO =
  'Hack-O-Vation 2027 is the second edition of the 30-hour offline hackathon hosted by the GeeksforGeeks Campus Body at IIIT Kota, scheduled for January 2027. Our first edition drew a footfall of 250+ participants, with 61+ teams in the grand finale.';

const SPONSOR_DESCRIPTION =
  'Partnered with us for this edition of Hack-O-Vation through their generous in-kind sponsorship and support. We appreciate their contribution towards making the event a success.';

export const CURRENT_SPONSORS: CurrentSponsor[] = [
  {
    id: 'elevenlabs',
    name: 'ElevenLabs',
    logo: '/sponsors/elevenlabs.svg',
    website: 'https://elevenlabs.io',
    role: 'Prizes & Participant Benefits Partner',
    description: SPONSOR_DESCRIPTION,
  },
  {
    id: 'give-my-certificate',
    name: 'Give My Certificate',
    logo: '/sponsors/give-my-certificate.png',
    website: 'https://givemycertificate.com',
    role: 'Certificate Partner',
    highlight: 'Rs 1.5 Lakh (USD 2,000) Platform Credits',
    description: SPONSOR_DESCRIPTION,
  },
  {
    id: 'eventopia',
    name: 'Eventopia',
    logo: '/sponsors/eventopia.png',
    website: 'https://eventopia.in',
    role: 'Official Media Partner',
    description: SPONSOR_DESCRIPTION,
  },
  {
    id: 'fueler',
    name: 'Fueler',
    logo: '/sponsors/fueler.png',
    website: 'https://fueler.io',
    role: 'Prizes & Participant Benefits Partner',
    highlight: 'Fueler Premium + USD 800 Digital Bundle',
    description: SPONSOR_DESCRIPTION,
  },
  {
    id: 'codecrafters',
    name: 'CodeCrafters',
    logo: '/sponsors/codecrafters.svg',
    website: 'https://codecrafters.io',
    role: 'Prizes & Participant Benefits Partner',
    description: SPONSOR_DESCRIPTION,
  },
  {
    id: 'sublime-text',
    name: 'Sublime Text',
    logo: '/sponsors/sublime-text.svg',
    website: 'https://www.sublimetext.com',
    role: 'Prizes & Participant Benefits Partner',
    description: SPONSOR_DESCRIPTION,
  },
];

export const CAMPUS_MANTRIS: ContactPerson[] = [
  {
    name: 'Aayush Mittal',
    role: 'Campus Mantri',
    phone: '+918607664409',
    email: 'aayushmittal620@gmail.com',
  },
  {
    name: 'Jinansh Jain',
    role: 'Campus Mantri',
    phone: '+917851061041',
    email: 'jinansh2807@gmail.com',
  },
];

export const PR_LEAD = {
  name: 'Anshika Bisht',
  role: 'PR Lead',
  phone: '+91 8882146731',
  email: '2024kucp1133@iiitkota.ac.in',
};

export const PR_TEAM: ContactPerson[] = [
  {
    name: 'Vinayak',
    role: 'PR Team',
    phone: '+917976866911',
    email: '2025kucp1099@iiitkota.ac.in',
  },
  {
    name: 'Nutan Chaudhary',
    role: 'PR Team',
    phone: '+917276747725',
    email: '2025kucp1099@iiitkota.ac.in',
  },
  {
    name: 'Akarsh Lal',
    role: 'PR Team',
    phone: '+919431265981',
    email: '2025kuad3009@iiitkota.ac.in',
  },
];
