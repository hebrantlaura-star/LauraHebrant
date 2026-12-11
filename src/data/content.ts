// =============================================================
//  CONTENU DU SITE DE LAURA. Tout le texte est ici, le design n'y touche pas.
//  Source : CV de 2024/2025, donc ancien. Les repères « À COMPLÉTER » /
//  « À METTRE À JOUR » sont à remplacer par ses infos actuelles.
// =============================================================

export const site = {
  name: "Laura Hebrant",
  firstName: "Laura",
  lastName: "Hebrant",
  // Poste actuel (CoStar, depuis mai 2025)
  role: "Associate Research Consultant",
  tagline:
    "International business graduate bringing warmth, curiosity and a sense of adventure to every team she joins.",
  location: "Paris, France",
  email: "hebrantlaura@gmail.com", // À CONFIRMER : adresse à afficher publiquement
  // Numéro du CV (ancien) : À CONFIRMER
  phone: "+33 6 85 60 49 74",
  phoneHref: "tel:+33685604974",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/in/laura-ht/" },
  ],
};

// --- Hero : prénom en haut de la photo + 3 mots-clés en bas ---
// (provisoire : la page d'arrivée sera revue avec une nouvelle inspi)
export const hero = {
  keywords: ["Business Development", "Communication", "Sustainability"],
};

// --- Bloc présentation (carte crépuscule avec le grand nom) ---
export const intro = [
  "I'm an Associate Research Consultant at CoStar in Paris, with a business development and communication background shaped between France, Spain, London and the United States.",
  "I like building relationships, telling clear stories about the projects I believe in, and learning fast in new environments.",
];

// --- À propos ---
export const about = {
  title: "A path that never stays in one lane",
  text: [
    "After studying applied languages and business in Toulouse, I completed a degree in International Business & Management in Santander, Spain.",
    "Along the way I've sold, negotiated, tutored, managed social media and volunteered on ecological restoration in the United States. Different sectors, same drive: understanding people and making things move.",
  ],
  facts: [
    { label: "Based in", value: "Paris" },
    { label: "Languages", value: "FR · EN · ES" },
    { label: "Countries lived in", value: "4" },
  ],
};

// --- Expériences (CV, du plus récent au plus ancien) ---
// Poste actuel en tête (CoStar), puis les expériences précédentes.
export const experience = [
  {
    role: "Associate Research Consultant",
    org: "CoStar Group",
    place: "Paris, France",
    period: "May 2025 – Present",
    points: [
      "Contributed to the development and July 2026 launch of CoStar in France, and continue to support the growth of its local database",
      "Completed 6,000+ tenant profiles with 96.1% data accuracy",
      "Made 5,500+ calls, resulting in 3,000+ qualified interviews with decision-makers in the commercial real estate sector",
      "Participated in client and prospect meetings as a technical representative, presenting CoStar's data and platform alongside the Sales team",
      "Represented CoStar at industry events and conferences, engaging with potential clients and connecting interested prospects with the Sales team",
      "Contributed to an internal AI initiative by reviewing AI-generated suggestions and sharing feedback with the development team",
    ],
  },
  {
    role: "Development & Environmental Management (Volunteer)",
    org: "Pierce Cedar Creek Institute",
    place: "Hastings, MI, USA",
    period: "2024",
    points: [
      "Led awareness and engagement actions around conservation initiatives",
      "Took part in ecological restoration: native seed collection and invasive species removal",
      "Shared scientific progress and projects with very different audiences",
    ],
  },
  {
    role: "Business Development & Sales (FR/EN)",
    org: "Trekker Saddles",
    place: "Saint-Clair, France · Remote",
    period: "2022",
    points: [
      "+35% revenue in two months by identifying and targeting new markets",
      "Built prospecting and client acquisition through calls and digital campaigns",
      "Created a custom promotional site for a distributor: +48% product enquiries",
      "Managed social media to grow brand engagement and visibility",
    ],
  },
  {
    role: "Executive Assistant (FR/EN)",
    org: "Automobiles des Pachottes",
    place: "Lyon, France",
    period: "2021",
    points: [
      "Client relationship, price negotiation and support through vehicle purchases",
      "Coordinated logistics for vehicle acquisitions and deliveries",
    ],
  },
  {
    role: "Sales Advisor",
    org: "Haribo",
    place: "Nailloux, France",
    period: "2019",
    points: ["Personalised customer advice, contributing to sales and loyalty"],
  },
];

// --- Formation ---
export const education = [
  {
    degree: "Bachelor in International Business & Management",
    school: "London Metropolitan University · Cesine Business & Design School",
    place: "Santander, Spain",
    period: "2023 – 2024",
    icon: "globe",
    note: "Thesis: how media and geopolitics shape students' career aspirations",
  },
  {
    degree: "DUT Techniques de Commercialisation",
    school: "Université Paul Sabatier · Toulouse III",
    place: "Toulouse, France",
    period: "2020 – 2022",
    icon: "chart",
    note: "Accounting, statistics, negotiation, e-marketing, psychology",
  },
  {
    degree: "Applied Foreign Languages (LEA)",
    school: "Université Jean Jaurès · Toulouse II",
    place: "Toulouse, France",
    period: "2019",
    icon: "speech",
    note: "Linguistics, translation, marketing & management",
  },
];

// --- Toolkit : ses compétences, rangées par « poche » ---
// Une poche = une catégorie. À COMPLÉTER avec ses outils actuels (CoStar…).
export const toolkit = {
  title: "Packed for any terrain",
  intro: "From cold calls to conservation fieldwork, from a car dealership in Lyon to CoStar's launch in France: everything I've picked up across four countries, sorted by pocket.",
  pockets: [
    {
      title: "Research & data",
      items: ["Market research", "Data quality", "Database growth", "Decision-maker interviews", "Commercial real estate", "AI feedback loops"],
    },
    {
      title: "Business development",
      items: ["Prospecting", "Lead generation", "Negotiation", "Client meetings", "CRM", "Client loyalty"],
    },
    {
      title: "Marketing & communication",
      items: ["Brand awareness", "Digital strategy", "Social media", "Events & conferences", "Public speaking"],
    },
    {
      title: "Tools",
      items: ["CoStar", "Excel", "PowerPoint", "Google Workspace", "Canva", "Social ads"],
    },
    {
      title: "Languages",
      items: ["French · native", "English · C1+", "Spanish · professional"],
    },
  ],
};

// --- Work ethic (mêmes valeurs et textes que le site d'Alizée) ---
export const workEthic = {
  title: "My work ethic",
  subtitle: "I believe the best work is built on trust, curiosity and shared purpose.",
  paras: [
    "I enjoy building environments where ideas can be questioned, improved and transformed into meaningful and efficient solutions.",
    "Every conversation, every challenge and every project is an opportunity to learn.",
  ],
  cards: [
    { key: "integrity", title: "Integrity", text: "I value honesty, transparency and respect in every collaboration. Great work starts with trust." },
    { key: "collaboration", title: "Collaboration", text: "The strongest solutions emerge when different perspectives meet. I believe in listening, constructive debate and shared ownership." },
    { key: "continuous", title: "Continuous Improvement", text: "Every project is an opportunity to improve a product, refine a process and work more effectively together." },
    { key: "quality", title: "Quality", text: "If something is worth doing, it's worth doing well. I strive to create work that is thoughtful, useful and built to last." },
  ],
};

// --- Centres d'intérêt ---
export const interests = [
  "Freediving",
  "Spearfishing",
  "Climbing",
  "Yoga",
  "Conservation",
  "Animal care",
  "Travel",
  "Cultural exchange",
];

export const contact = {
  title: "Let's talk.",
  text: "Open to new opportunities in business development and communication.", // À METTRE À JOUR
};

// =============================================================
//  PAGE ABOUT ME
// =============================================================
export const aboutPage = {
  title: "About me",
  lead: "Ocean lover, climber and curious traveller. Here's a little more about who I am outside of work.", // À VALIDER
  // Paragraphes de présentation. À COMPLÉTER par Laura.
  story: [
    "I grew up in the south of France and have never really stopped moving since: Toulouse, Lyon, Santander, London, Michigan and now Paris.",
    "Each move taught me to listen first, adapt fast and feel at home in new places, languages and teams.",
  ],
  // Bloc passion plongée. À COMPLÉTER : spots, anecdotes, profondeur…
  diving: {
    title: "Under the surface",
    text: [
      "Freediving is where I feel most at peace. One breath, total focus, and a completely different world below.",
      "It taught me patience, calm under pressure and a deep respect for the ocean, which is also why conservation matters so much to me.",
    ],
  },
  passions: [
    { title: "Freediving & spearfishing", text: "One breath, the ocean, and nothing else." },
    { title: "Climbing", text: "Problem solving, but vertical." },
    { title: "Yoga", text: "Balance on the mat and off it." },
    { title: "Animals & nature", text: "From horses to native seed collection in Michigan." },
  ],
};

// --- Carte : pays où Laura a vécu, étudié ou travaillé ---
// lon/lat = coordonnées de la ville. Ordre = ordre chronologique du trajet.
export const places = [
  { city: "Toulouse", country: "France", lon: 1.44, lat: 43.6, what: "Studies & first jobs" },
  { city: "Santander", country: "Spain", lon: -3.8, lat: 43.46, what: "Bachelor in International Business" },
  { city: "London", country: "United Kingdom", lon: -0.13, lat: 51.51, what: "Lived & worked" }, // À PRÉCISER
  { city: "Hastings, MI", country: "United States", lon: -85.29, lat: 42.65, what: "Conservation volunteering" },
  { city: "Paris", country: "France", lon: 2.35, lat: 48.86, what: "CoStar · today" },
];
