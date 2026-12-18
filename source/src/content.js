// ─────────────────────────────────────────────────────────────
//  ALL WEBSITE TEXT LIVES HERE. Edit this file to change the site.
//  Lines marked  // CONFIRM  are guesses: check them before launch.
// ─────────────────────────────────────────────────────────────

export const profile = {
  name: 'Arjun Tiwari',
  headline: 'Data Analyst · Automation · Sales · Digital Agency',
  rotating: ['decisions', 'sales', 'automation', 'growth'], // "I turn data into ___"
  location: 'Pokhara, Nepal',
  hometown: 'Waling, Syangja',
  email: 'tiwariarjun581@gmail.com',
  intro:
    'I help businesses read their numbers, automate the boring work and sell more. Founder of a digital agency in Pokhara, Talent Specialist at SpaceOne Technology, and builder of MatchDay.',
  about: [
    "I'm Arjun Tiwari, from Waling, Syangja, now based in Pokhara. I work where data, automation and marketing meet: I find what the numbers are saying, build systems that do the repetitive work, and run campaigns that bring in customers.",
    'Most businesses already have the data they need to grow. They just can’t see it, or they’re too busy doing tasks a machine could do. That gap is where I like to work.',
  ],
  socials: [
    { label: 'LinkedIn', href: 'https://www.linkedin.com/in/arjun-tiwari-00108536b/' },
    { label: 'GitHub', href: 'https://github.com/tiwari-arjun' },
    { label: 'Instagram', href: 'https://www.instagram.com/arjun_tiwari.7/' },
  ],
};

export const stats = [
  { value: 6, suffix: '+', label: 'Websites & apps shipped' },
  { value: 10, suffix: '+', label: 'Video campaigns produced' }, // CONFIRM
  { value: 2, suffix: '', label: 'Countries with clients' }, // Nepal + USA (Carwise)
  { value: 1, suffix: '', label: 'Agency founded' },
];

// Preview film under the skills row. Files live in public/work/. Chapter times are in seconds.
export const showreel = {
  title: 'What I do, in under a minute.',
  label: 'Preview film: Arjun Tiwari automates work, answers customers, analyses data, builds websites and designs social media content',
  src: '/work/preview.mp4',
  poster: '/work/preview.jpg',
  chapters: [
    { title: 'Automation', at: 4.6, end: 9.9 },
    { title: 'Customers', at: 9.9, end: 15.2 },
    { title: 'Data', at: 15.2, end: 19.4 },
    { title: 'Websites', at: 19.4, end: 25.2 },
    { title: 'Social', at: 25.2, end: 31.3 },
  ],
};

// Skills marquee: two rows that scroll in opposite directions. Add or remove freely.
export const skills = {
  row1: ['SQL', 'Python', 'JavaScript', 'C', 'C++', 'Data Analysis', 'Data Visualization', 'Dashboards', 'React'],
  row2: ['Automation', 'n8n', 'AI Workflows', 'Digital Marketing', 'Sales', 'Lead Generation', 'Social Media Ads', 'Video Editing', 'Git & GitHub'],
};

export const pillars = [
  { key: 'data', title: 'Data Analysis', text: 'Clean, query and visualise data with SQL and Python, and turn it into dashboards people actually use to decide.' },
  { key: 'auto', title: 'Automation', text: 'Connect forms, sheets, email and AI with n8n and code, so follow-ups, reports and replies run on their own.' },
  { key: 'sales', title: 'Sales', text: 'Find leads, build the funnel and track every step, so a business knows exactly where its next customer comes from.' },
  { key: 'agency', title: 'Digital Agency', text: 'Websites, short-form video and social campaigns for brands that want to be seen, trusted and chosen.' },
];

export const process = [
  { step: 'Collect', text: 'Gather the data a business already has.' },
  { step: 'Analyse', text: 'Find what is working and what is leaking.' },
  { step: 'Automate', text: 'Let systems handle the repetitive work.' },
  { step: 'Grow', text: 'Turn the saved time into more sales.' },
];

export const experience = [
  {
    company: 'SpaceOne Technology',
    role: 'Talent Specialist',
    period: '2026 — Present', // CONFIRM: start month/year
    type: 'Remote',
    points: [
      'Produce recruitment, talent and brand videos for SpaceOne’s social channels, from script and storyboard to voice-over and final edit.',
      'Create animated motion-graphics reels with code-based video tools and AI voice-over, cutting production time for each campaign.',
      'Turn hiring and career topics into short, useful content, such as “What a recruiter sees in 6 seconds” and “3 job-search mistakes”.',
    ],
  },
];

export const agency = {
  name: 'Digital Agency', // change to the real agency name when it's ready
  since: '2026', // CONFIRM
  tagline: 'A digital agency in Pokhara helping businesses get found, trusted and chosen online, and backed by data.',
  services: [
    { title: 'Websites', text: 'Fast, mobile-first websites and landing pages built to bring in enquiries.' },
    { title: 'Video & Reels', text: 'Short-form video, motion graphics and ads for Instagram, TikTok and Facebook.' },
    { title: 'Social & Ads', text: 'Content plans, paid campaigns and reporting that shows what each rupee returned.' },
    { title: 'Automation', text: 'AI and n8n workflows that answer enquiries, update sheets and send reports.' },
  ],
  // Websites shown in the scrolling stack. Images live in public/work/.
  sites: [
    { client: 'Katarbari Driving Center', what: 'Website & local SEO', place: 'Waling, Nepal', text: 'A Nepali and English site where learners can call or message in one tap.', url: 'https://katarbaridrivingcenter.vercel.app/', image: '/work/site-katarbari.jpg' },
    { client: 'Carwise Collision', what: 'Business website', place: 'Texas, USA', text: 'A bold site for a collision repair shop, built around free estimates.', url: 'https://arjuntiwari.info.np/autoparts-website/', image: '/work/site-carwise.jpg' },
    { client: 'Wholesale apparel system', what: 'Ordering & invoicing', place: 'Nepal', text: 'One dashboard for customers, stock, bills and daily sales.', url: 'https://customwebsite-pearl.vercel.app/', image: '/work/site-wholesale.jpg' },
    { client: 'LUMÉ Botanical Skincare', what: 'Brand website', place: 'Skincare brand', text: 'A calm, minimal site for a natural skincare range.', url: 'https://arjuntiwari.info.np/Lume_Natural_Product/', image: '/work/site-lume.jpg' },
  ],
  // Reels: .mp4 and poster .jpg live in public/work/. Add silent: true if a video has no audio.
  videos: [
    { title: 'Box Cricket launch', text: 'Launch reel · Pokhara', src: '/work/box-cricket.mp4', poster: '/work/box-cricket.jpg' },
    { title: '3 job-search mistakes', text: 'Animated explainer · SpaceOne', src: '/work/job-mistakes.mp4', poster: '/work/job-mistakes.jpg' },
    { title: 'Recharge your energy', text: 'Short social reel · Cricket', src: '/work/recharge.mp4', poster: '/work/recharge.jpg', silent: true },
    { title: 'Right talent, right role', text: 'Recruitment video · SpaceOne', src: '/work/recruitment.mp4', poster: '/work/recruitment.jpg' },
    { title: 'SpaceOne brand film', text: 'Motion graphics · SpaceOne', src: '/work/brand-film.mp4', poster: '/work/brand-film.jpg' },
  ],
};

export const startups = [
  {
    name: 'MatchDay',
    status: 'Building', // CONFIRM: "Live", "Beta" or "Building"
    text: 'A futsal booking app for players and venue owners. Teams book a slot, pay and get confirmed without a phone call, and owners see every booking and payment in one dashboard.',
    tags: ['Sports tech', 'Bookings', 'Payments'],
  },
  {
    name: 'AI Automation for small business',
    status: 'Exploring',
    text: 'Ready-made automations for Nepali businesses: instant replies to enquiries, automatic sales reports and follow-ups, so owners spend time on customers instead of admin.',
    tags: ['AI', 'n8n', 'SaaS'],
  },
];

export const achievements = [
  { year: '2026', title: 'Started my own digital agency', text: 'Founded an agency in Pokhara and signed our first monthly retainer client.' },
  { year: '2026', title: 'Joined SpaceOne Technology', text: 'Working as a Talent Specialist and producing recruitment and brand video campaigns.' },
  { year: '2026', title: 'Built MatchDay', text: 'Took a futsal booking product from idea to a working first version.' },
  { year: '2025', title: 'Clients in two countries', text: 'Delivered websites for businesses in Nepal and the United States.' }, // CONFIRM year
];

export const goals = [
  { when: 'Next 6 months', title: 'Grow the agency', text: 'Build a steady base of monthly clients in Pokhara and across Nepal, with data-backed reporting for every one.' },
  { when: 'Next 2 years', title: 'Data & automation lead', text: 'Become the go-to person for data analysis and automation for growing businesses in Nepal, and launch MatchDay.' },
  { when: 'Long term', title: 'Build products from Nepal', text: 'Run a company that builds data- and AI-powered software used well beyond Nepal.' },
];
