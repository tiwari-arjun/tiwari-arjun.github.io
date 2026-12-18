// ─────────────────────────────────────────────────────────────
//  PROJECT PAGES (/projects/<slug>/), plus /projects/, /videos/ and /about/
//  Every page here is added to the sitemap automatically.
//  Only add a page when there is something real and different to say on it.
// ─────────────────────────────────────────────────────────────
import { agency } from './content.js';

const site = (name) => agency.sites.find((s) => s.client === name);

export const projects = [
  {
    slug: 'katarbari-driving-center',
    name: 'Katarbari Driving Center',
    title: 'Katarbari Driving Center Website, Waling | Arjun Tiwari',
    description: 'How the Katarbari Driving Center website in Waling, Syangja works: Nepali and English pages, WhatsApp enquiries and a free licence practice test.',
    type: 'Website & local SEO',
    place: 'Waling, Syangja, Nepal',
    lead: 'A website in Nepali and English for a driving school in Waling, Syangja, that teaches bike, scooter and car driving.',
    url: site('Katarbari Driving Center').url,
    image: '/work/site-katarbari.jpg',
    features: [
      { title: 'Nepali first', text: 'The site opens in Nepali, and visitors can switch to English from the menu.' },
      { title: 'Call or WhatsApp', text: 'Phone and WhatsApp buttons sit at the top of the page. The enquiry form also opens in WhatsApp.' },
      { title: 'Written test practice', text: 'Learners can take a free 25-question practice test in Nepali or English.' },
      { title: 'Clear services', text: 'Two-wheeler and car lessons, written and trial test preparation, and help with the licence process.' },
    ],
    story: 'People looking for driving lessons want to know what is taught, where it is and how to ask a question. The page answers those things first, then gives learners a reason to come back with the practice test.',
    service: 'website-developer-pokhara',
  },
  {
    slug: 'carwise-collision',
    name: 'Carwise Collision',
    title: 'Carwise Collision Repair Website, Texas | Arjun Tiwari',
    description: 'A business website for Carwise Collision, an auto body shop in Arlington, Texas, with estimate requests, appointments and insurance claim help.',
    type: 'Business website',
    place: 'Arlington, Texas, USA',
    lead: 'A business website for a collision repair and auto body shop in Arlington, Texas.',
    url: site('Carwise Collision').url,
    image: '/work/site-carwise.jpg',
    features: [
      { title: 'Three clear actions', text: 'Visitors can ask for a free estimate, schedule an appointment or start an insurance claim from the first screen.' },
      { title: 'Ten services explained', text: 'From bumper and dent repair to frame repair, painting and hail damage, each with a short description.' },
      { title: 'Insurance help', text: 'A full section on documentation, estimates, adjusters and the right to choose a repair shop in Texas.' },
      { title: 'Repair process', text: 'Nine stages, from the first estimate to pickup, so customers know what happens next.' },
    ],
    story: 'Most visitors to a collision shop have just had an accident. The design is bold and direct, so they can find the right next step quickly, and the longer explanations are there when they need them.',
    service: 'website-developer-pokhara',
  },
  {
    slug: 'wholesale-management-system',
    name: 'Wholesale management system',
    title: 'Wholesale Billing & Inventory System, Nepal | Arjun Tiwari',
    description: 'A wholesale management system for garment distribution in Nepal: customers, stock, billing, expenses and reports in one dashboard that works offline.',
    type: 'Ordering & invoicing system',
    place: 'Nepal',
    lead: 'A web app for garment and apparel wholesalers that keeps customers, stock, bills and expenses in one dashboard, with amounts in NPR.',
    url: site('Wholesale apparel system').url,
    image: '/work/site-wholesale.jpg',
    features: [
      { title: 'Daily dashboard', text: 'Today’s sales, expenses, active customers and low-stock alerts on one screen.' },
      { title: 'Billing', text: 'New bills, purchases and expenses can be added from quick actions on the dashboard.' },
      { title: 'Customers and credit', text: 'A customer directory with serial numbers, and buyer categories that can each have their own limits.' },
      { title: 'Works offline', text: 'Data is stored on the device, so the system keeps working when the internet does not.' },
    ],
    story: 'A wholesale shop has to track who bought what, what is left in stock and what was spent that day. This system puts those jobs in one place, so the numbers are ready at the end of the day.',
    service: 'automation-pokhara',
  },
  {
    slug: 'lume-botanical-skincare',
    name: 'LUMÉ Botanical Skincare',
    title: 'LUMÉ Skincare Online Store Design | Arjun Tiwari',
    description: 'A brand website and online store design for LUMÉ Botanical Skincare, with a calm look, soft motion, product pages and a shopping bag.',
    type: 'Brand website',
    place: 'Skincare brand',
    lead: 'A brand website and store design for a botanical skincare range, with a quiet, natural look.',
    url: site('LUMÉ Botanical Skincare').url,
    image: '/work/site-lume.jpg',
    features: [
      { title: 'Calm visual style', text: 'Warm off-white, elegant serif headings and slow-moving petals set the mood of the brand.' },
      { title: 'Shop layout', text: 'Products are shown with a short description, a price and an add-to-bag button.' },
      { title: 'Shopping bag', text: 'A bag opens over the page, so visitors can check it without losing their place.' },
      { title: 'Brand pages', text: 'Separate About and Ingredients pages give the story behind the products room to breathe.' },
    ],
    story: 'Skincare sells on feeling as much as on facts. The design uses plenty of space, few colours and gentle movement, so the products stay at the centre.',
    service: 'website-developer-pokhara',
  },
  {
    slug: 'matchday-futsal',
    name: 'MatchDay Futsal',
    title: 'MatchDay: Futsal Booking App in Nepal | Arjun Tiwari',
    description: 'MatchDay is a futsal booking app by Arjun Tiwari, being built in Pokhara, Nepal, to help teams and venue owners manage matches without phone calls.',
    type: 'My own product, in progress',
    place: 'Pokhara, Nepal',
    lead: 'A futsal booking app I am building for players and venue owners. The aim is to let teams book and get confirmed without a phone call.',
    url: 'https://letsbookplayer.vercel.app/',
    features: [
      { title: 'For players', text: 'Upcoming matches are listed on one simple page that is easy to check on a phone.' },
      { title: 'For venue owners', text: 'The goal is one dashboard for bookings and payments, instead of calls and notebooks.' },
      { title: 'Kept simple', text: 'The first version shows only what teams need, and extra features stay hidden until they are useful.' },
    ],
    story: 'Booking a futsal court often means calling around to find a free slot. MatchDay started as my attempt to fix that. A first version is working, and I am still building it.',
    service: 'website-developer-pokhara',
  },
];

// Extra details for each reel on /videos/ (title, file and poster come from content.js).
export const videoInfo = {
  '/work/box-cricket.mp4': { seconds: 19, about: 'A launch reel for a new box cricket ground in Pokhara. It mixes a presenter, real gameplay and the booking app, with captions for people watching without sound.' },
  '/work/job-mistakes.mp4': { seconds: 31, about: 'A fully animated explainer about three common job-search mistakes, made for SpaceOne Technology with an illustrated character and voice-over.' },
  '/work/recharge.mp4': { seconds: 9, about: 'A short idea for social media: walking onto the turf slowly charges a battery to 100%. It has no sound, so music can be added when posting.' },
  '/work/recruitment.mp4': { seconds: 30, about: 'A 30-second recruitment video for SpaceOne Technology that walks through its hiring steps using animated phone screens.' },
  '/work/brand-film.mp4': { seconds: 50, about: 'A motion graphics brand film for SpaceOne Technology, built around its logo and the story of a job seeker asking for help.' },
};

export const pageMeta = {
  projects: {
    title: 'Projects: Websites & Apps by Arjun Tiwari, Pokhara',
    description: 'Websites and apps by Arjun Tiwari in Pokhara, Nepal: a driving school, a Texas collision shop, a wholesale system, a skincare store and MatchDay.',
  },
  videos: {
    title: 'Videos & Reels by Arjun Tiwari | Pokhara, Nepal',
    description: 'Watch reels, recruitment videos and motion graphics made by Arjun Tiwari in Pokhara, Nepal, for sports and recruitment brands.',
  },
  about: {
    title: 'About Arjun Tiwari | Pokhara, Nepal',
    description: 'Arjun Tiwari is from Waling, Syangja, and lives in Pokhara, Nepal. Read about his agency, his work at SpaceOne Technology and what he is building.',
  },
};
