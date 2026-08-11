import guard1 from "@/assets/guard-1.jpg";
import guard2 from "@/assets/guard-2.jpg";
import guard3 from "@/assets/guard-3.jpg";
import guard4 from "@/assets/guard-4.jpg";
import news1 from "@/assets/news-1.jpg";
import news2 from "@/assets/news-2.jpg";
import news3 from "@/assets/news-3.jpg";
import sectorHome from "@/assets/sector-home.jpg";
import sectorBusiness from "@/assets/sector-business.jpg";
import sectorEvents from "@/assets/sector-events.jpg";
import sectorOrg from "@/assets/sector-org.jpg";

export const photos = { guard1, guard2, guard3, guard4, news1, news2, news3 };
export const sectorImages = {
  home: sectorHome,
  business: sectorBusiness,
  events: sectorEvents,
  org: sectorOrg,
};

export type Service = {
  slug: string;
  name: string;
  short: string;
  icon: string;
  rate: number;
  overview: string;
  audience: string[];
  benefits: string[];
  expect: string[];
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "residential-security",
    name: "Residential Security",
    short: "Trained guards for homes, gated communities and private residences.",
    icon: "Home",
    rate: 45,
    overview:
      "Watchman247 residential guards protect private homes, apartment blocks and gated estates with structured patrols, visitor screening and 24-hour presence. Every guard assigned to a residence is verified, trained and monitored through the Watchman247 platform.",
    audience: ["Homeowners", "Gated communities", "Landlords & property managers", "Families travelling abroad"],
    benefits: [
      "Verified guards with police clearance",
      "Day, night or 24-hour shift cover",
      "Visitor logging and access control",
      "Direct guard contact through your dashboard",
    ],
    expect: [
      "Site briefing before the first shift",
      "Uniformed, badged and ID-carrying guard",
      "Daily duty report visible in your account",
      "Supervisor spot-checks during long deployments",
    ],
    faqs: [
      { q: "Can I request the same guard again?", a: "Yes. Save a guard to your favourites and select them directly when booking." },
      { q: "What is the minimum booking?", a: "Residential bookings start from a 4-hour shift." },
      { q: "Are guards armed?", a: "Residential guards are unarmed. Armed cover is arranged through Personal Protection." },
    ],
  },
  {
    slug: "corporate-security",
    name: "Corporate Security",
    short: "Reception, access control and premises protection for offices.",
    icon: "Building2",
    rate: 60,
    overview:
      "Corporate deployments combine front-desk professionalism with genuine security capability — access control, visitor management, incident reporting and after-hours premises protection for offices, banks and business parks.",
    audience: ["Corporate offices", "Banks & fintechs", "Business parks", "Embassies & NGOs"],
    benefits: [
      "Grade A and B guards with corporate experience",
      "Access control and visitor management",
      "Written incident and shift reporting",
      "Dedicated account supervisor",
    ],
    expect: ["Formal corporate uniform", "Shift handover documentation", "Escalation contact within 15 minutes", "Monthly performance review"],
    faqs: [
      { q: "Can we contract multiple guards?", a: "Yes, multi-guard rotations are configured during booking review." },
      { q: "Do you provide supervisors?", a: "A supervisor is included for deployments of four guards or more." },
      { q: "Is night cover available?", a: "Yes, including permanent night rotations." },
    ],
  },
  {
    slug: "event-security",
    name: "Event Security",
    short: "Crowd management and access screening for events of any size.",
    icon: "Ticket",
    rate: 55,
    overview:
      "From private functions to conferences and concerts, Watchman247 event teams handle entry screening, crowd flow, VIP escorting and emergency coordination with a calm, guest-friendly approach.",
    audience: ["Conference organisers", "Wedding & private functions", "Concerts and festivals", "Corporate launches"],
    benefits: ["Rapid team scaling", "Entry screening and ticket checks", "Crowd flow planning", "VIP escort options"],
    expect: ["Pre-event site walkthrough", "Team leader on site", "Radio-linked guard team", "Post-event incident summary"],
    faqs: [
      { q: "How early should we book?", a: "We recommend at least 7 days ahead for teams larger than 10 guards." },
      { q: "Do you supply female guards?", a: "Yes, including for guest search points." },
      { q: "Can you work with our own team?", a: "Yes, our team leader coordinates with in-house staff." },
    ],
  },
  {
    slug: "retail-security",
    name: "Retail Security",
    short: "Loss prevention and customer-safe floor presence for stores.",
    icon: "ShoppingBag",
    rate: 48,
    overview:
      "Retail guards deter theft, support staff during disputes and keep the shopping floor calm without intimidating customers. Ideal for supermarkets, malls, pharmacies and showrooms.",
    audience: ["Supermarkets", "Malls & showrooms", "Pharmacies", "Fuel stations"],
    benefits: ["Loss-prevention trained guards", "Customer-first conduct", "Cash-in-transit escort options", "Opening and closing supervision"],
    expect: ["Store-specific briefing", "Daily shrinkage observations", "Discreet uniform options", "Weekly summary report"],
    faqs: [
      { q: "Can guards handle cash escorts?", a: "Yes, cash escort is available as an add-on during booking." },
      { q: "Do you provide plain-clothes guards?", a: "Grade A guards can be deployed in plain clothes on request." },
      { q: "What are peak-season options?", a: "Short-term surge teams can be booked for festive periods." },
    ],
  },
  {
    slug: "personal-protection",
    name: "Personal Protection",
    short: "Close protection officers for individuals and families.",
    icon: "UserCheck",
    rate: 95,
    overview:
      "Close protection officers with executive protection training provide discreet personal security for executives, public figures and visiting delegations, including travel and residence cover.",
    audience: ["Executives", "Public figures", "Visiting delegations", "High-net-worth families"],
    benefits: ["Grade A officers only", "Route and venue advance checks", "Discreet, low-profile conduct", "24/7 coordination desk"],
    expect: ["Risk profile consultation", "Named officer assignment", "Daily movement plan", "Confidentiality agreement"],
    faqs: [
      { q: "Is travel cover included?", a: "Domestic travel is included; international travel is quoted separately." },
      { q: "How discreet is the service?", a: "Officers operate in business attire unless you request uniform." },
      { q: "Can I interview the officer first?", a: "Yes, an introduction call is arranged before deployment." },
    ],
  },
  {
    slug: "construction-security",
    name: "Construction Site Security",
    short: "Overnight site protection, material control and access logging.",
    icon: "HardHat",
    rate: 50,
    overview:
      "Construction guards protect plant, materials and unfinished structures, control contractor access and maintain accurate delivery logs across active and dormant sites.",
    audience: ["Contractors & developers", "Civil engineering projects", "Equipment yards", "Dormant sites"],
    benefits: ["Overnight and weekend cover", "Material movement logs", "Contractor access control", "Perimeter patrol schedule"],
    expect: ["Site risk walk before deployment", "Hourly patrol logs", "Photo evidence of incidents", "Handover to site foreman"],
    faqs: [
      { q: "Do guards need site induction?", a: "Yes, our guards complete your induction before the first shift." },
      { q: "Is PPE provided?", a: "Watchman247 provides standard PPE for all site guards." },
      { q: "Can cover be seasonal?", a: "Yes, bookings can be paused between project phases." },
    ],
  },
];

export type Guard = {
  id: string;
  name: string;
  photo: string;
  grade: "A" | "B" | "C";
  rating: number;
  reviews: number;
  experience: number;
  location: string;
  availability: "Available" | "On Assignment" | "Unavailable";
  certifications: string[];
  specialties: string[];
  languages: string[];
  rate: number;
  about: string;
};

const gradePool = ["A", "B", "C"] as const;

export const guards: Guard[] = [
  {
    id: "W247-1024",
    name: "Daniel Mensah",
    photo: guard1,
    grade: "A",
    rating: 4.9,
    reviews: 128,
    experience: 5,
    location: "Accra, Greater Accra",
    availability: "Available",
    certifications: ["Basic Security Training", "First Aid & CPR", "Fire Safety", "Access Control Systems"],
    specialties: ["Corporate Security", "Access Control", "Incident Reporting"],
    languages: ["English", "Twi", "Ga"],
    rate: 62,
    about:
      "Daniel has five years of corporate and residential security experience across Accra, including three years at a commercial bank head office. He is known for calm visitor handling and precise shift reporting.",
  },
  {
    id: "W247-1031",
    name: "Abena Owusu",
    photo: guard2,
    grade: "A",
    rating: 4.8,
    reviews: 96,
    experience: 6,
    location: "Tema, Greater Accra",
    availability: "Available",
    certifications: ["Basic Security Training", "Crowd Management", "First Aid & CPR"],
    specialties: ["Event Security", "Guest Screening", "Retail Loss Prevention"],
    languages: ["English", "Twi"],
    rate: 58,
    about:
      "Abena leads guest screening points at large conferences and has supervised female search teams for national events. She is a certified crowd management officer.",
  },
  {
    id: "W247-1042",
    name: "Kwame Boateng",
    photo: guard3,
    grade: "B",
    rating: 4.7,
    reviews: 74,
    experience: 11,
    location: "Kumasi, Ashanti",
    availability: "On Assignment",
    certifications: ["Basic Security Training", "Fire Safety", "Construction Site Safety"],
    specialties: ["Construction Security", "Night Patrol", "Material Control"],
    languages: ["English", "Twi"],
    rate: 50,
    about:
      "With eleven years on active construction and equipment yards, Kwame runs disciplined overnight patrols and keeps meticulous material movement logs.",
  },
  {
    id: "W247-1056",
    name: "Selorm Agbeko",
    photo: guard4,
    grade: "A",
    rating: 5.0,
    reviews: 54,
    experience: 8,
    location: "Accra, Greater Accra",
    availability: "Available",
    certifications: ["Close Protection Level 3", "Defensive Driving", "First Aid & CPR", "Executive Protection"],
    specialties: ["Personal Protection", "Executive Escort", "Route Planning"],
    languages: ["English", "French", "Ewe"],
    rate: 98,
    about:
      "Selorm is a close protection officer with experience escorting visiting delegations and executives, including advance venue checks and secure route planning.",
  },
  {
    id: "W247-1063",
    name: "Yaw Darko",
    photo: guard1,
    grade: "B",
    rating: 4.6,
    reviews: 61,
    experience: 4,
    location: "Takoradi, Western",
    availability: "Available",
    certifications: ["Basic Security Training", "Fire Safety"],
    specialties: ["Residential Security", "Visitor Logging"],
    languages: ["English", "Fante"],
    rate: 45,
    about: "Yaw covers gated residential estates in Takoradi with strong visitor logging discipline and a courteous approach to residents.",
  },
  {
    id: "W247-1078",
    name: "Efua Sarpong",
    photo: guard2,
    grade: "B",
    rating: 4.7,
    reviews: 83,
    experience: 7,
    location: "Accra, Greater Accra",
    availability: "Available",
    certifications: ["Basic Security Training", "Retail Loss Prevention", "First Aid & CPR"],
    specialties: ["Retail Security", "Customer Relations"],
    languages: ["English", "Twi", "Ga"],
    rate: 52,
    about: "Efua works supermarket and pharmacy floors, balancing loss prevention with a calm, customer-friendly presence.",
  },
  {
    id: "W247-1085",
    name: "Ibrahim Alhassan",
    photo: guard3,
    grade: "C",
    rating: 4.4,
    reviews: 39,
    experience: 3,
    location: "Tamale, Northern",
    availability: "Unavailable",
    certifications: ["Basic Security Training"],
    specialties: ["Residential Security", "Gate Control"],
    languages: ["English", "Dagbani", "Hausa"],
    rate: 40,
    about: "Ibrahim provides dependable gate control and night presence for residential clients in Tamale.",
  },
  {
    id: "W247-1090",
    name: "Nana Adjei",
    photo: guard4,
    grade: "A",
    rating: 4.9,
    reviews: 112,
    experience: 9,
    location: "Accra, Greater Accra",
    availability: "On Assignment",
    certifications: ["Basic Security Training", "Access Control Systems", "Fire Safety", "Supervisor Training"],
    specialties: ["Corporate Security", "Team Supervision"],
    languages: ["English", "Twi"],
    rate: 70,
    about: "Nana supervises multi-guard corporate deployments and handles escalation coordination for banking clients.",
  },
  {
    id: "W247-1103",
    name: "Comfort Aidoo",
    photo: guard2,
    grade: "B",
    rating: 4.5,
    reviews: 47,
    experience: 5,
    location: "Cape Coast, Central",
    availability: "Available",
    certifications: ["Basic Security Training", "Crowd Management"],
    specialties: ["Event Security", "Guest Screening"],
    languages: ["English", "Fante"],
    rate: 47,
    about: "Comfort staffs entry screening for conferences and university events across the Central Region.",
  },
  {
    id: "W247-1115",
    name: "Joseph Nkrumah",
    photo: guard1,
    grade: "B",
    rating: 4.6,
    reviews: 58,
    experience: 6,
    location: "Tema, Greater Accra",
    availability: "Available",
    certifications: ["Basic Security Training", "Fire Safety", "First Aid & CPR"],
    specialties: ["Industrial Security", "Perimeter Patrol"],
    languages: ["English", "Twi", "Ga"],
    rate: 51,
    about: "Joseph covers industrial estates in Tema with structured perimeter patrols and clear shift handovers.",
  },
  {
    id: "W247-1122",
    name: "Mariam Issah",
    photo: guard2,
    grade: "C",
    rating: 4.3,
    reviews: 24,
    experience: 2,
    location: "Kumasi, Ashanti",
    availability: "Available",
    certifications: ["Basic Security Training"],
    specialties: ["Retail Security", "Reception Support"],
    languages: ["English", "Twi", "Hausa"],
    rate: 38,
    about: "Mariam supports retail floors and reception desks with attentive, courteous service.",
  },
  {
    id: "W247-1130",
    name: "Emmanuel Tetteh",
    photo: guard4,
    grade: "A",
    rating: 4.8,
    reviews: 91,
    experience: 10,
    location: "Accra, Greater Accra",
    availability: "Available",
    certifications: ["Close Protection Level 3", "Defensive Driving", "First Aid & CPR"],
    specialties: ["Personal Protection", "Residence Security"],
    languages: ["English", "Ga"],
    rate: 92,
    about: "Emmanuel provides residence and travel protection for private clients, with ten years of continuous service.",
  },
];

export const regions = [
  "Greater Accra",
  "Ashanti",
  "Western",
  "Central",
  "Northern",
];

export const stats = [
  { value: "500+", label: "Verified Guards" },
  { value: "1,200+", label: "Completed Assignments" },
  { value: "24/7", label: "Security Support" },
  { value: "4.8/5", label: "Client Rating" },
];

export const testimonials = [
  {
    name: "Akosua Frimpong",
    type: "Residential Client · East Legon",
    rating: 5,
    quote:
      "We booked a night guard through Watchman247 while travelling for three weeks. The daily duty reports in the dashboard meant we always knew the house was covered.",
  },
  {
    name: "Kofi Anane",
    type: "Operations Manager · Ridge Capital",
    rating: 5,
    quote:
      "Our reception cover changed completely. Guards arrive briefed, in full uniform, and incident reporting is finally documented properly.",
  },
  {
    name: "Sandra Mensimah",
    type: "Event Producer · Accra Business Forum",
    rating: 4,
    quote:
      "Twelve guards for a two-day conference, booked in one afternoon. The team leader coordinated with our staff without any friction.",
  },
];

export type Article = {
  slug: string;
  title: string;
  category: string;
  date: string;
  excerpt: string;
  image: string;
  body: string[];
};

export const articles: Article[] = [
  {
    slug: "new-training-academy-opens-in-accra",
    title: "Watchman247 Opens New Guard Training Academy in Accra",
    category: "Company News",
    date: "12 July 2026",
    excerpt:
      "Our new academy expands classroom and practical training capacity to 240 guards per intake, with dedicated modules on access control and incident reporting.",
    image: news1,
    body: [
      "Watchman247 has opened a purpose-built training academy in Accra, expanding capacity to 240 guards per intake across classroom and practical sessions.",
      "The curriculum covers access control, visitor screening, fire safety, first aid, incident documentation and customer conduct. Every guard must pass a written and practical assessment before being assigned a grade on the platform.",
      "Guards who complete the programme are graded A, B or C based on assessment results, prior experience and supervisor evaluation. Grades are reviewed every twelve months.",
    ],
  },
  {
    slug: "smart-monitoring-rollout",
    title: "Smart Shift Monitoring Now Live for All Corporate Clients",
    category: "Platform Update",
    date: "28 June 2026",
    excerpt:
      "Corporate clients can now view live shift check-ins, patrol logs and incident notes directly from the client dashboard.",
    image: news2,
    body: [
      "Shift monitoring is now available to every corporate client on the Watchman247 platform. Guards check in and out from the assignment screen, and each patrol round is logged against the site schedule.",
      "Clients see check-in times, patrol completion and incident notes without waiting for an end-of-month report.",
      "The feature is included at no additional cost for all active corporate contracts.",
    ],
  },
  {
    slug: "partnership-with-regional-business-council",
    title: "Watchman247 Partners With Regional Business Council",
    category: "Partnerships",
    date: "05 June 2026",
    excerpt:
      "A new partnership gives member businesses priority access to verified guards and standardised security assessments.",
    image: news3,
    body: [
      "Watchman247 has signed a partnership with the Regional Business Council to provide member businesses with priority access to verified guards.",
      "The agreement includes a free premises security assessment for members and standardised pricing across the council's registered businesses.",
      "Member businesses can activate the partnership rate from their client dashboard during booking review.",
    ],
  },
];

export const bookings = [
  {
    id: "BK-20416",
    guard: "Daniel Mensah",
    guardId: "W247-1024",
    service: "Corporate Security",
    date: "18 Aug 2026",
    time: "18:00 – 06:00",
    location: "Ridge Tower, Accra",
    amount: 744,
    status: "Upcoming" as const,
  },
  {
    id: "BK-20388",
    guard: "Abena Owusu",
    guardId: "W247-1031",
    service: "Event Security",
    date: "11 Aug 2026",
    time: "08:00 – 20:00",
    location: "Accra International Conference Centre",
    amount: 696,
    status: "Active" as const,
  },
  {
    id: "BK-20301",
    guard: "Yaw Darko",
    guardId: "W247-1063",
    service: "Residential Security",
    date: "02 Aug 2026",
    time: "19:00 – 07:00",
    location: "Airport Residential, Accra",
    amount: 540,
    status: "Completed" as const,
  },
  {
    id: "BK-20255",
    guard: "Efua Sarpong",
    guardId: "W247-1078",
    service: "Retail Security",
    date: "24 Jul 2026",
    time: "09:00 – 18:00",
    location: "Osu Retail Centre",
    amount: 468,
    status: "Completed" as const,
  },
  {
    id: "BK-20190",
    guard: "Kwame Boateng",
    guardId: "W247-1042",
    service: "Construction Site Security",
    date: "10 Jul 2026",
    time: "18:00 – 06:00",
    location: "Spintex Site B",
    amount: 600,
    status: "Cancelled" as const,
  },
];

export const payments = [
  { id: "TXN-88214", booking: "BK-20416", date: "14 Aug 2026", method: "Mobile Money · MTN", amount: 744, status: "Paid" as const },
  { id: "TXN-88190", booking: "BK-20388", date: "09 Aug 2026", method: "Visa •••• 4192", amount: 696, status: "Paid" as const },
  { id: "TXN-88104", booking: "BK-20301", date: "01 Aug 2026", method: "Mobile Money · Telecel", amount: 540, status: "Paid" as const },
  { id: "TXN-88041", booking: "BK-20255", date: "23 Jul 2026", method: "Bank Transfer", amount: 468, status: "Refunded" as const },
  { id: "TXN-87977", booking: "BK-20190", date: "09 Jul 2026", method: "Visa •••• 4192", amount: 600, status: "Failed" as const },
];

export const complaints = [
  { id: "CMP-3021", subject: "Guard arrived 25 minutes late", date: "05 Aug 2026", status: "Under Review" as const, booking: "BK-20388" },
  { id: "CMP-2984", subject: "Duty report not submitted", date: "26 Jul 2026", status: "Resolved" as const, booking: "BK-20301" },
];

export const refunds = [
  { id: "RFD-1187", booking: "BK-20190", amount: 600, date: "10 Jul 2026", status: "Processed" as const },
  { id: "RFD-1201", booking: "BK-20255", amount: 234, date: "27 Jul 2026", status: "Pending" as const },
];

export const notifications = [
  { id: 1, title: "Guard assigned to BK-20416", body: "Daniel Mensah accepted your booking for 18 August.", time: "2 hours ago" },
  { id: 2, title: "Payment received", body: "GHS 744.00 payment for BK-20416 confirmed.", time: "1 day ago" },
  { id: 3, title: "Rate your guard", body: "Booking BK-20301 is complete. Leave a rating for Yaw Darko.", time: "3 days ago" },
  { id: 4, title: "Complaint update", body: "CMP-3021 moved to Under Review.", time: "5 days ago" },
];

export const assignments = [
  {
    id: "JOB-5521",
    service: "Corporate Security",
    client: "Ridge Capital Ltd",
    date: "18 Aug 2026",
    time: "18:00 – 06:00",
    location: "Ridge Tower, Accra",
    duration: "12 hours",
    payment: 620,
    status: "New" as const,
  },
  {
    id: "JOB-5508",
    service: "Residential Security",
    client: "Mrs. A. Frimpong",
    date: "16 Aug 2026",
    time: "19:00 – 07:00",
    location: "East Legon, Accra",
    duration: "12 hours",
    payment: 540,
    status: "New" as const,
  },
  {
    id: "JOB-5487",
    service: "Event Security",
    client: "Accra Business Forum",
    date: "12 Aug 2026",
    time: "08:00 – 20:00",
    location: "AICC, Accra",
    duration: "12 hours",
    payment: 580,
    status: "Accepted" as const,
  },
  {
    id: "JOB-5470",
    service: "Retail Security",
    client: "Osu Retail Centre",
    date: "10 Aug 2026",
    time: "09:00 – 18:00",
    location: "Osu, Accra",
    duration: "9 hours",
    payment: 430,
    status: "Active" as const,
  },
  {
    id: "JOB-5412",
    service: "Corporate Security",
    client: "Meridian Bank",
    date: "28 Jul 2026",
    time: "07:00 – 19:00",
    location: "Airport City, Accra",
    duration: "12 hours",
    payment: 610,
    status: "Completed" as const,
  },
  {
    id: "JOB-5390",
    service: "Construction Site Security",
    client: "Delta Builders",
    date: "20 Jul 2026",
    time: "18:00 – 06:00",
    location: "Spintex, Accra",
    duration: "12 hours",
    payment: 500,
    status: "Rejected" as const,
  },
];

export const guardEarnings = [
  { month: "Mar", amount: 2150 },
  { month: "Apr", amount: 2480 },
  { month: "May", amount: 2310 },
  { month: "Jun", amount: 2890 },
  { month: "Jul", amount: 3120 },
  { month: "Aug", amount: 1740 },
];

export const guardPayments = [
  { id: "PAY-7712", job: "JOB-5412", date: "30 Jul 2026", amount: 610, status: "Paid" as const },
  { id: "PAY-7698", job: "JOB-5390", date: "22 Jul 2026", amount: 500, status: "Paid" as const },
  { id: "PAY-7733", job: "JOB-5470", date: "11 Aug 2026", amount: 430, status: "Pending" as const },
];

export const reviews = [
  { name: "Kofi Anane", type: "Corporate Client", rating: 5, date: "02 Aug 2026", text: "Punctual, well presented and thorough with the visitor log. Exactly what we needed at reception." },
  { name: "Akosua Frimpong", type: "Residential Client", rating: 5, date: "22 Jul 2026", text: "Very reassuring presence at night. Reported a faulty gate light before we noticed it ourselves." },
  { name: "Sandra Mensimah", type: "Event Client", rating: 4, date: "14 Jul 2026", text: "Handled a difficult guest calmly. Would request the same guard again." },
  { name: "Delta Builders", type: "Construction Client", rating: 5, date: "01 Jul 2026", text: "Material logs were accurate every single morning. No losses during the deployment." },
];

export const certifications = [
  { name: "Basic Security Training", authority: "Watchman247 Academy", status: "Verified" as const, expiry: "12 Mar 2028" },
  { name: "First Aid & CPR", authority: "Ghana Red Cross Society", status: "Verified" as const, expiry: "04 Nov 2027" },
  { name: "Fire Safety Level 2", authority: "Ghana National Fire Service", status: "Verified" as const, expiry: "19 Jan 2027" },
  { name: "Access Control Systems", authority: "Watchman247 Academy", status: "Pending" as const, expiry: "—" },
];

export const workHistory = [
  { role: "Senior Security Officer", org: "Ridge Capital Ltd (via Watchman247)", period: "2024 — Present", detail: "Reception access control and after-hours premises protection for a 14-floor corporate tower." },
  { role: "Security Officer", org: "Meridian Bank, Airport City", period: "2022 — 2024", detail: "Branch security, queue management and cash escort support." },
  { role: "Site Guard", org: "Delta Builders", period: "2021 — 2022", detail: "Overnight construction site patrols and material movement logging." },
];

export const gradeLabel: Record<string, string> = {
  A: "Grade A · Senior",
  B: "Grade B · Experienced",
  C: "Grade C · Entry",
};

export { gradePool };
