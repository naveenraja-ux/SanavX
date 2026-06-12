import { Metric, ServiceDetail, Project, ProcessStep, Testimonial } from "../types";

export const AGENCY_METRICS: Metric[] = [
  { value: "50+", number: 50, suffix: "+", label: "Reels Created" },
  { value: "250K+", number: 250, suffix: "K+", label: "Content Views" },
  { value: "90+", number: 90, suffix: "+", label: "Creative Assets Delivered" },
  { value: "8+", number: 8, suffix: "+", label: "Websites Launched" },
  { value: "100%", number: 100, suffix: "%", label: "Client Satisfaction" }
];

export const SERVICES_DATA: ServiceDetail[] = [
  {
    id: "01",
    title: "Social Media Management",
    description: "Build an organic growth engine with bespoke visual feeds and community-first assets.",
    longDescription: "Our comprehensive social strategy establishes a bold voice for your brand. We handle every touchpoint of your channels, aligning brand communication with customer needs.",
    capabilities: [
      "Content Strategy",
      "Content Planning",
      "Instagram Management",
      "Campaign Support",
      "Audience Analytics"
    ],
    visualHighlight: "from-blue-600 to-indigo-800"
  },
  {
    id: "02",
    title: "Video Editing",
    description: "Capture attention in under 3 seconds with high-retention cinematic storytelling.",
    longDescription: "We craft short-form content that captures maximum attention, utilizing fast-paced narrative pacing, customized motion graphics, and premium audio templates.",
    capabilities: [
      "Reels Editing",
      "Short-form Videos",
      "Promotional Videos",
      "Motion Graphics",
      "Sound Design & SFX"
    ],
    visualHighlight: "from-cyan-500 to-blue-600"
  },
  {
    id: "03",
    title: "Creative Design",
    description: "Translate complex brand concepts into pure visual assets that demand engagement.",
    longDescription: "We provide bespoke visual identity sets, high-end promotional material, and consistent digital collateral that align perfectly with premium brand guidelines.",
    capabilities: [
      "Poster Design",
      "Brand Assets",
      "Business Materials",
      "Marketing Creatives",
      "Visual Brand Manuals"
    ],
    visualHighlight: "from-blue-700 to-zinc-800"
  },
  {
    id: "04",
    title: "Website Design",
    description: "Dynamic responsive web frameworks that merge aesthetic flow with conversions.",
    longDescription: "We architect ultra-fast, user-centric web designs with clean layout hierarchies. Every pixel is customized to elevate the visual brand while securing consumer loyalty.",
    capabilities: [
      "UI/UX Design",
      "Responsive Websites",
      "Landing Pages",
      "Business Websites",
      "Interactive Prototyping"
    ],
    visualHighlight: "from-neutral-900 via-blue-900 to-black"
  }
];

export const PROJECTS_DATA: Project[] = [
  {
    id: "apollo-dental-clinic",
    title: "Apollo Dental Clinic",
    client: "Apollo Dental Group",
    category: "Healthcare Branding",
    tags: ["Healthcare Branding", "Social Media", "Creative Design", "Video Editing"],
    description: "Redefining dentistry with empathetic content and dynamic healthcare awareness campaigns.",
    challenge: "Traditional dental branding often feels cold, sterile, and anxiety-inducing. Apollo Dental Clinic needed to establish active community trust, make treatments feel highly accessible, and attract high-value aesthetic implant clients through visual networks.",
    solution: "We implemented a friendly, premium editorial strategy on Instagram, introduced micro-video stories of authentic dental transformations, and designed a custom typographic identity with warm accents. We engineered real-patient journey videos that gained immediate organic traction.",
    results: [
      "85% increase in aesthetic dentistry consultation bookings",
      "4.8x growth in organic reach on Instagram within 90 days",
      "30+ custom reels focusing on genuine patient connection"
    ],
    deliverables: ["Visual Feed Curation", "Interactive Patient Story Series", "Clinic Presentation Graphics", "Creative Ad Templates"],
    bannerColor: "linear-gradient(135deg, #051429 0%, #004B87 100%)",
    stat: "+140% Bookings"
  },
  {
    id: "rk-homes-developers",
    title: "RK Homes & Developers",
    client: "RK Group Ltd",
    category: "Real Estate Marketing",
    tags: ["Real Estate Marketing", "Branding", "Content Creation"],
    description: "Premium property launches brought to life through elegant modern visual assets.",
    challenge: "RK Homes was launching their signature flagship residential villas, demanding a sophisticated marketing pipeline that stood apart from generic broker templates. High-net-worth buyers needed to experience luxury and dependability at first glance.",
    solution: "We developed a beautiful, ultra-premium editorial real estate brand scheme using custom lifestyle layout boards, architectural video features, and structural graphic posters designed to capture high-tier attention. We mapped out premium real estate guides and localized campaigns.",
    results: [
      "Over 60% of inventory booked within the initial 4 weeks of campaign launch",
      "120k+ targeted local video impressions on Instagram",
      "Premium brand kit used cohesively across offline print layout brochures"
    ],
    deliverables: ["Villa Launch Catalogues", "Cinematic Walkthrough Art Direction", "Local Social Campaigns", "Branding Guidelines"],
    bannerColor: "linear-gradient(135deg, #121212 0%, #2D1A04 100%)",
    stat: "60% Sold Out"
  },
  {
    id: "apollo-dental-academy",
    title: "Apollo Dental Academy",
    client: "Academy of Clinical Dentistry",
    category: "Educational Marketing",
    tags: ["Educational Marketing", "Creative Campaigns"],
    description: "Elevating professional dental coaching with interactive graphics and academy campaigns.",
    challenge: "Apollo Dental Academy required a stream of high-level registrations for their postgraduate practical dental workshops. The target group consisted of qualified global clinicians seeking trusted, expert academic mentoring.",
    solution: "We structured an academic-authoritative launch campaign. We designed academic infographics that simplified clinical procedures, developed video modules explaining core study syllabi, and produced cohesive course layouts to streamline conversion.",
    results: [
      "100% cohort enrollment achieved for 4 consecutive cycles",
      "8.5% click-through rate on professional marketing creative ads",
      "Cohesive campaign guidelines distributed for future academic launches"
    ],
    deliverables: ["In-Depth Course Posters", "Syllabus Motion Graphic Guides", "Dynamic Ads Campaign Layouts", "Speaker Profiles Deck"],
    bannerColor: "linear-gradient(135deg, #091E2A 0%, #006064 100%)",
    stat: "100% Enrolled"
  },
  {
    id: "healthcare-awareness",
    title: "Healthcare Awareness Campaigns",
    client: "Community Care Network",
    category: "Digital Awareness",
    tags: ["Digital Awareness", "Social Content", "Visual Design"],
    description: "Translating medical parameters into highly viral public awareness campaigns.",
    challenge: "The Community Care Network needed to raise immediate public awareness on preventitive healthcare, general well-being, and lifestyle correction, avoiding overly academic medical jargon that citizens usually ignore.",
    solution: "Our creative design team produced clean, aesthetic, visual posters and micro-reels highlighting daily habit shifts. We focused on micro-step guidelines, bold high-contrast layouts, and dynamic typography to maximize readability in modern feeds.",
    results: [
      "250k+ shared post impressions across healthcare networks",
      "40+ highly creative posters and guides designed and made public",
      "Commended by local civic institutions for clear informative design standards"
    ],
    deliverables: ["Visual Factsheets", "Micro-Video Campaign Assets", "Well-being Checkpoints Design", "Public-Interest Infographics"],
    bannerColor: "linear-gradient(135deg, #021c16 0%, #036853 100%)",
    stat: "250K+ Views"
  }
];

export const TOOLKIT_DATA = [
  { name: "Figma", category: "UI/UX & Identity" },
  { name: "Canva", category: "Social Templates" },
  { name: "Photoshop", category: "Creative Retouching" },
  { name: "Lightroom", category: "Color Grading" },
  { name: "CapCut", category: "Short-form Rhythm" },
  { name: "Meta Ads", category: "Performance Growth" },
  { name: "Notion", category: "Campaign Planning" },
  { name: "Framer", category: "Interactive Mediums" },
  { name: "VS Code", category: "Technical Development" }
];

export const PROCESS_DATA: ProcessStep[] = [
  {
    id: "01",
    title: "Discover",
    description: "Deep dive workshops to capture your target demographic and competitive baseline.",
    details: ["Aesthetic Audit", "Target Persona Alignment", "Content Gaps Discovery", "Competitor Channel Analyses"]
  },
  {
    id: "02",
    title: "Strategize",
    description: "Crafting a personalized digital blueprint tailored precisely to achieve growth.",
    details: ["Creative Content Architecture", "Conversion Map Design", "Video Pacing Standard", "Campaign Calendar Drafting"]
  },
  {
    id: "03",
    title: "Create",
    description: "Highly polished production phase including premium design templates and cinematic editing.",
    details: ["High-Fidelity Typography Layouts", "Aesthetic Video Composition", "Dynamic Motion Graphics", "SEO Copywriting Alignment"]
  },
  {
    id: "04",
    title: "Refine",
    description: "Pixel-level optimization loops ensuring pristine visual alignment.",
    details: ["Interactive Feedback Sandbox", "Color-grading Verification", "Speed-optimisations", "Tone-of-Voice Consistency Check"]
  },
  {
    id: "05",
    title: "Launch & Grow",
    description: "Pushing creations live with structured execution, monitoring real metrics.",
    details: ["Strategic Feed Deployment", "Conversion Channel Hookup", "Performance Auditing", "Recurrent Content Tuning"]
  }
];

export const WHY_CHOOSE_DATA = [
  {
    title: "Creative Excellence",
    description: "Aesthetics are non-negotiable. Every graphic asset, video, and layout we launch represents bespoke, award-winning standards."
  },
  {
    title: "Business-Focused Execution",
    description: "We hate vanity metrics. We edit, design, and manage content targeting customer trust, sales, and long-term brand equity."
  },
  {
    title: "Fast Turnaround",
    description: "Our agency model is fully optimized for speed. Seamless content creation and prompt responses keep you constantly ahead."
  },
  {
    title: "Consistent Communication",
    description: "No black holes. Receive consistent Slack or WhatsApp summaries, transparent progress tracking, and structured feedback loops."
  },
  {
    title: "Premium Visual Standards",
    description: "Luxury layout designs. We work with minimalist spacing, strong typographic hierarchies, and flawless graphic details."
  },
  {
    title: "Long-Term Partnership Approach",
    description: "We are not a task-filler service. We function as your fractional creative directors, treating your goals as our own."
  }
];

export const TESTIMONIALS_DATA: Testimonial[] = [
  {
    quote: "SANAVX STUDIO changed the entire trajectory of our digital patient pipeline. Their healthcare content is empathetic, visual, and highly premium.",
    author: "Dr. Sandeep Jaseja",
    role: "Chief Dental Surgeon & Director",
    company: "Apollo Dental Group",
    tags: ["Healthcare", "Branding"]
  },
  {
    quote: "Our villa marketing campaign felt completely elevated. The typography and cinematic video pacing brought in high-net-worth leads in the first week.",
    author: "Rishabh K.",
    role: "Managing Director",
    company: "RK Homes & Developers",
    tags: ["Real Estate", "Video"]
  },
  {
    quote: "They understand short-form video in a way very few agencies do. Pacing is sharp, sound design is brilliant, and they never miss a deadline.",
    author: "Ananya Mehta",
    role: "Head of Marketing",
    company: "Apollo Dental Academy",
    tags: ["Education", "Social"]
  },
  {
    quote: "Perfect partners. Not only do they deliver stunning visuals, but their strategy is deeply integrated with business outcomes. The response from our community was immediate.",
    author: "David Vance",
    role: "Founder",
    company: "Vance Media Solutions",
    tags: ["Creative Services", "Social Management"]
  }
];
