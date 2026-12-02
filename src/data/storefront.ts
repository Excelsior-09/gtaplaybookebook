export interface BusinessModel {
  code: string;
  title: string;
  description: string;
  note?: string;
  icon: "video" | "graduation" | "shield" | "package" | "link" | "briefcase" | "users";
  accent: "cyan" | "gold" | "pink" | "sunset";
}

export interface AudienceCard {
  title: string;
  description: string;
  icon: "sparkles" | "rocket" | "wrench" | "gamepad";
}

export interface RoadmapStage {
  week: string;
  title: string;
  items: string[];
}

export interface WhyBenefit {
  label: string;
  description: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

export const NAV_LINKS = [
  { label: "Home", href: "/#top" },
  { label: "The Playbook", href: "/#the-playbook" },
  { label: "What's Inside", href: "/#whats-inside" },
  { label: "30-Day Plan", href: "/#thirty-day-plan" },
  { label: "FAQ", href: "/#faq" },
] as const;

export const BUSINESS_MODELS: BusinessModel[] = [
  {
    code: "MODEL 01",
    title: "SHORT-FORM CONTENT CREATION",
    description:
      "Explore original short-form gaming content, audience development, video storytelling and responsible content publishing.",
    icon: "video",
    accent: "pink",
  },
  {
    code: "MODEL 02",
    title: "COACHING & PLAYER EDUCATION",
    description:
      "Explore educational gaming content, walkthroughs, guides and legitimate player education services.",
    icon: "graduation",
    accent: "gold",
  },
  {
    code: "MODEL 03",
    title: "RESPONSIBLE SECURITY RESEARCH",
    description:
      "Understand the specialist pathway of authorized vulnerability research, ethical requirements and technical skills.",
    note: "Note: This is a specialist technical field and not an easy beginner income model.",
    icon: "shield",
    accent: "cyan",
  },
  {
    code: "MODEL 04",
    title: "DIGITAL PRODUCTS & CREATOR TEMPLATES",
    description:
      "Explore guides, trackers, templates and other digital resources designed to solve audience problems.",
    icon: "package",
    accent: "cyan",
  },
  {
    code: "MODEL 05",
    title: "GAMING AFFILIATE MARKETING",
    description:
      "Understand product recommendations, comparison content, disclosures and affiliate business models.",
    icon: "link",
    accent: "sunset",
  },
  {
    code: "MODEL 06",
    title: "FREELANCE SERVICES FOR GAMING CREATORS",
    description:
      "Explore video editing, thumbnail design, content assistance and other legitimate services.",
    icon: "briefcase",
    accent: "pink",
  },
  {
    code: "MODEL 07",
    title: "COMMUNITY MANAGEMENT & EVENTS",
    description:
      "Explore community operations, moderation, tournament coordination and gaming events.",
    icon: "users",
    accent: "cyan",
  },
];

export const INSIDE_TOPICS: string[] = [
  "Understanding the gaming creator economy",
  "Comparing seven business models",
  "Identifying your skills and available resources",
  "Audience research",
  "Demand validation",
  "Creating a minimum viable offer",
  "Brand identity and portfolio development",
  "Customer acquisition",
  "Pricing and delivery",
  "Performance measurement",
  "Copyright and platform considerations",
  "Long-term business development",
];

export const AUDIENCE_CARDS: AudienceCard[] = [
  {
    title: "Aspiring Creators",
    description:
      "For people who want to explore building a gaming-focused content channel.",
    icon: "sparkles",
  },
  {
    title: "Digital Entrepreneurs",
    description:
      "For people interested in developing products and businesses around gaming audiences.",
    icon: "rocket",
  },
  {
    title: "Freelancers",
    description:
      "For people who want to offer services to gaming creators and communities.",
    icon: "wrench",
  },
  {
    title: "Gaming Enthusiasts",
    description:
      "For people interested in understanding business opportunities beyond gameplay.",
    icon: "gamepad",
  },
];

export const ROADMAP_STAGES: RoadmapStage[] = [
  {
    week: "WEEK 1",
    title: "RESEARCH & VALIDATION",
    items: [
      "Explore the seven models.",
      "Evaluate your skills and available resources.",
      "Research potential customers.",
      "Select one model.",
      "Validate demand before spending heavily.",
    ],
  },
  {
    week: "WEEK 2",
    title: "BUILD YOUR OFFER",
    items: [
      "Define your target customer.",
      "Create a minimum viable offer.",
      "Develop your positioning.",
      "Assemble a simple portfolio.",
      "Prepare your first customer-facing materials.",
    ],
  },
  {
    week: "WEEK 3",
    title: "LAUNCH & OUTREACH",
    items: [
      "Start publishing useful content.",
      "Contact relevant potential customers.",
      "Test your offer.",
      "Collect feedback.",
      "Track engagement and responses.",
    ],
  },
  {
    week: "WEEK 4",
    title: "OPTIMIZE & IMPROVE",
    items: [
      "Review results.",
      "Improve your offer.",
      "Identify what is working.",
      "Refine your acquisition process.",
      "Plan the next 90 days.",
    ],
  },
];

export const DELIVERABLES: string[] = [
  "One complete downloadable PDF ebook",
  "Seven detailed business model guides",
  "Practical business development strategies",
  "Audience research and validation guidance",
  "Offer creation and customer acquisition principles",
  "A structured 30-day execution framework",
  "Copyright, platform and compliance considerations",
  "Useful references and glossary",
];

export const WHY_BENEFITS: WhyBenefit[] = [
  {
    label: "CLARITY",
    description:
      "Compare seven different business models instead of jumping blindly between ideas.",
  },
  {
    label: "STRUCTURE",
    description:
      "Understand the steps involved in researching, validating and building an offer.",
  },
  {
    label: "PRACTICAL THINKING",
    description:
      "Learn to identify customers, solve problems and develop useful services or products.",
  },
  {
    label: "RESPONSIBLE EXECUTION",
    description:
      "Understand copyright, platform rules and the risks involved in gaming-related businesses.",
  },
  {
    label: "ACTION",
    description:
      "Use the 30-day framework to organize your next steps.",
  },
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    question: "What is THE GTA 6 MONEY PLAYBOOK?",
    answer:
      "It is an independent educational PDF ebook that explores seven business models around the GTA 6 gaming ecosystem, including content creation, digital products, affiliate marketing, freelance services and community operations.",
  },
  {
    question: "Is this an official Rockstar Games product?",
    answer:
      "No. THE GTA 6 MONEY PLAYBOOK is an independent educational publication. It is not affiliated with, endorsed by, sponsored by or officially connected to Rockstar Games or Take-Two Interactive.",
  },
  {
    question: "Does this ebook teach me how to make money inside GTA 6?",
    answer:
      "No. It explores independent business opportunities around the wider gaming creator ecosystem. It does not teach or promise a way to earn money inside GTA 6.",
  },
  {
    question: "What will I receive after purchasing?",
    answer:
      "You will receive one complete downloadable PDF ebook containing seven business model guides and a practical 30-day execution framework.",
  },
  {
    question: "Is this suitable for beginners?",
    answer:
      "Yes. The ebook is designed to introduce readers to different business models and explain the steps involved in researching, validating and developing an offer. Some specialist topics, particularly security research, require additional technical skills and experience.",
  },
  {
    question: "Do I need to be a professional gamer?",
    answer:
      "No. Many of the business models involve content creation, editing, design, marketing, digital products and community operations rather than professional gameplay.",
  },
  {
    question: "Will this ebook guarantee income?",
    answer:
      "No. It is an educational resource. Results depend on individual skills, execution, market demand and other factors. No income or business success is guaranteed.",
  },
  {
    question: "How will I receive the ebook?",
    answer:
      "After a successful purchase through Gumroad, you will receive access to the downloadable PDF through Gumroad's purchase and delivery system.",
  },
  {
    question: "Is this a physical book?",
    answer:
      "No. It is a digital PDF ebook. No physical product will be shipped.",
  },
  {
    question: "Can I access the ebook on my phone?",
    answer:
      "Yes. The ebook is provided as a PDF that can be opened on compatible smartphones, tablets, laptops and desktop computers.",
  },
  {
    question: "What if I'm not satisfied with the Playbook?",
    answer:
      "We offer a 7-day money-back guarantee. If it's not what you expected, email admin@toumitrading.org within 7 days of purchase and we'll issue a full refund, no questions asked.",
  },
  {
    question: "What if I have a purchase or download problem?",
    answer:
      "Customers should use the purchase receipt and Gumroad support options to resolve checkout or download issues.",
  },
];

export interface PdfPreviewPage {
  src: string;
  width: number;
  height: number;
  label: string;
  caption: string;
  alt: string;
}

export const PDF_PREVIEW_PAGES: PdfPreviewPage[] = [
  {
    src: "/assets/pdf-preview-1.webp",
    width: 490,
    height: 696,
    label: "Page 5 · Table of Contents",
    caption: "Full 17-chapter structure across Parts I, II, and III",
    alt: "Actual Table of Contents page from THE GTA 6 MONEY PLAYBOOK PDF showing Parts I, II, and III and Chapters 1 to 17",
  },
  {
    src: "/assets/pdf-preview-2.webp",
    width: 492,
    height: 700,
    label: "Page 11 · Chapter 1 Excerpt",
    caption: "Value chain breakdown: Publisher, Players, Creators, Communities & Service Providers",
    alt: "Actual Page 11 from THE GTA 6 MONEY PLAYBOOK PDF explaining adjacent-market entrepreneurship and Figure 1.1 value chain",
  },
  {
    src: "/assets/pdf-preview-3.webp",
    width: 495,
    height: 695,
    label: "Page 21 · Chapter 3 Excerpt",
    caption: "Model comparison matrix & four business model families (Figure 3.1)",
    alt: "Actual Page 21 from THE GTA 6 MONEY PLAYBOOK PDF showing What the matrix tells you and Figure 3.1 One map of the seven models",
  },
  {
    src: "/assets/pdf-preview-4.webp",
    width: 492,
    height: 701,
    label: "Page 26 · Chapter 4 Excerpt",
    caption: "Self-assessment decision filter: Step 3 test table & hypothetical scenario",
    alt: "Actual Page 26 from THE GTA 6 MONEY PLAYBOOK PDF showing Step 3 Test the bar for each remaining model and Pro Tip",
  },
];

export interface PdfTocPart {
  part: string;
  chapters: string[];
}

export const PDF_REAL_TOC: PdfTocPart[] = [
  {
    part: "PART I: THE POST-LAUNCH OPPORTUNITY",
    chapters: [
      "1. The Business Ecosystem Around GTA 6",
      "2. How the Gaming Creator Economy Actually Works",
      "3. The Seven Business Models Compared",
      "4. Self-Assessment: Choosing Your Model",
    ],
  },
  {
    part: "PART II: THE SEVEN BUSINESS MODELS",
    chapters: [
      "5. Model 1: Short-Form Content Creation and Clipping",
      "6. Model 2: Coaching, Walkthroughs and Player Education",
      "7. Model 3: Responsible Security Research (Specialist Pathway)",
      "8. Model 4: Digital Products, Trackers and Creator Templates",
      "9. Model 5: Gaming Affiliate Marketing and Gear Recommendations",
      "10. Model 6: Freelance Services for Gaming Creators",
      "11. Model 7: Community Management and Events",
    ],
  },
  {
    part: "PART III: BUILDING AND LAUNCHING YOUR MICRO-BUSINESS",
    chapters: [
      "12. Audience Research and Validating Demand Before Spending Money",
      "13. Crafting Your Minimum Viable Offer (MVO)",
      "14. Positioning, Brand Identity and Proof-of-Work Portfolios",
      "15. Customer Acquisition and Content Distribution Systems",
      "16. Pricing, Delivery and Client Experience",
      "17. Tracking Metrics and Iterative Improvement",
    ],
  },
];
