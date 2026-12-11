// =============================================================
//  CONTENU DU SITE DE LAURA. Tout le texte est ici, le design n'y touche pas.
//  Source : CV de 2024/2025, donc ancien. Les repères « À COMPLÉTER » /
//  « À METTRE À JOUR » sont à remplacer par ses infos actuelles.
// =============================================================

export const site = {
  name: "Laura Hebrant",
  firstName: "Laura",
  lastName: "Hebrant",
  // À METTRE À JOUR : son intitulé de poste actuel.
  role: "Business Development & Communication",
  tagline:
    "International business graduate bringing warmth, curiosity and a sense of adventure to every team she joins.",
  location: "Paris, France",
  email: "hebrantlaura@gmail.com", // À CONFIRMER : adresse à afficher publiquement
  socials: [
    { label: "LinkedIn", href: "#" }, // À COMPLÉTER : URL LinkedIn
  ],
};

export const nav = [
  { label: "About", href: "#about" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

// --- Hero : grande accroche sur la photo + 3 mots-clés en bas ---
export const hero = {
  // Une ligne par élément. À VALIDER avec Laura.
  title: ["Curious.", "Adaptable.", "Always outside."],
  keywords: ["Business Development", "Communication", "Conservation"],
};

// --- Bloc présentation (carte crépuscule avec le grand nom) ---
export const intro = [
  "I'm a business development and communication profile with an international background, from Toulouse to Santander to Michigan.",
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
    { label: "Countries lived in", value: "3" }, // À VÉRIFIER
  ],
};

// --- Expériences (CV, du plus récent au plus ancien) ---
// À METTRE À JOUR : ajouter ses postes depuis 2025.
export const experience = [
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
    role: "Private Tutor",
    org: "Freelance",
    place: "Toulouse, France · Remote",
    period: "2019 – 2022",
    points: [
      "English, French, maths and biology lessons for students aged 6 to 15",
      "Students' grades up 25% on average with tailored lesson plans",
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
    note: "Thesis: how media and geopolitics shape students' career aspirations",
  },
  {
    degree: "DUT Techniques de Commercialisation",
    school: "Université Paul Sabatier · Toulouse III",
    place: "Toulouse, France",
    period: "2020 – 2022",
    note: "Accounting, statistics, negotiation, e-marketing, psychology",
  },
  {
    degree: "Applied Foreign Languages (LEA)",
    school: "Université Jean Jaurès · Toulouse II",
    place: "Toulouse, France",
    period: "2019",
    note: "Linguistics, translation, marketing & management",
  },
];

// --- Compétences ---
export const skills = [
  {
    title: "Business development",
    items: ["Prospecting", "Lead generation", "Negotiation", "CRM", "Client loyalty"],
  },
  {
    title: "Marketing & communication",
    items: ["Brand awareness", "Digital strategy", "Social media", "Canva"],
  },
  {
    title: "Languages",
    items: ["French · native", "English · C1+", "Spanish · professional"],
  },
];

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
