export interface ServiceItem {
  id: string;
  title: string;
  category: 'web' | 'apps';
  description: string;
  outcome: string;
  iconName:
    | 'globe'
    | 'utensils'
    | 'shoppingBag'
    | 'code2'
    | 'layoutDashboard'
    | 'gauge'
    | 'smartphone'
    | 'database';
}

export interface SkillItem {
  id: string;
  name: string;
  category: string;
}

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export interface PillarItem {
  title: string;
  description: string;
}

export const NAV_ITEMS = [
  {label: 'Home', href: '#home'},
  {label: 'About', href: '#about'},
  {label: 'Services', href: '#services'},
  {label: 'Skills', href: '#skills'},
  {label: 'Process', href: '#process'},
  {label: 'Contact', href: '#contact'},
] as const;

export const ABOUT_HIGHLIGHTS: PillarItem[] = [
  {
    title: 'Business-focused approach',
    description:
      'Every page structure, headline, and call to action is built around real customer actions such as inquiries, reservations, and orders.',
  },
  {
    title: 'Clean and modern design',
    description:
      'Structured visual hierarchy, readable typography, and balanced whitespace that earn visitor trust within the first few seconds.',
  },
  {
    title: 'Responsive development',
    description:
      'Seamless layout adaptation across mobile phones, tablets, laptops, and widescreen desktop monitors.',
  },
  {
    title: 'Practical functionality',
    description:
      'Reliable contact workflows, structured forms, fast navigation, and clean backend data handling without unnecessary bloat.',
  },
  {
    title: 'User-friendly experiences',
    description:
      'Intuitive interfaces that let visitors find what they need quickly and take action effortlessly.',
  },
];

export const SERVICES_LIST: ServiceItem[] = [
  {
    id: 'business-website',
    title: 'Business Website Development',
    category: 'web',
    description:
      'Professional multi-section and multi-page websites designed to present your services clearly and convert visitors into inquiries.',
    outcome: 'Credible brand presence',
    iconName: 'globe',
  },
  {
    id: 'restaurant-cafe',
    title: 'Restaurant & Cafe Websites',
    category: 'web',
    description:
      'Appetizing, mobile-ready websites featuring digital menus, location details, opening hours, and direct table or WhatsApp ordering links.',
    outcome: 'Direct customer orders',
    iconName: 'utensils',
  },
  {
    id: 'ecommerce-website',
    title: 'E-commerce Website Development',
    category: 'apps',
    description:
      'Structured online storefronts with clean product catalogs, category filtering, shopping carts, and streamlined checkout flows.',
    outcome: 'Frictionless online sales',
    iconName: 'shoppingBag',
  },
  {
    id: 'custom-web-apps',
    title: 'Custom Web Applications',
    category: 'apps',
    description:
      'Tailored browser-based tools, booking workflows, and interactive portals built to solve specific operational needs.',
    outcome: 'Purpose-built software',
    iconName: 'code2',
  },
  {
    id: 'admin-dashboard',
    title: 'Admin Dashboard Development',
    category: 'apps',
    description:
      'Organized internal control panels to manage inquiries, inventory, records, and day-to-day business operations in one view.',
    outcome: 'Clear operational visibility',
    iconName: 'layoutDashboard',
  },
  {
    id: 'redesign-optimization',
    title: 'Website Redesign & Optimization',
    category: 'web',
    description:
      'Modernizing outdated websites with cleaner layouts, faster load times, improved mobile usability, and SEO-ready structure.',
    outcome: 'Stronger performance & clarity',
    iconName: 'gauge',
  },
  {
    id: 'responsive-ui',
    title: 'Responsive UI Development',
    category: 'web',
    description:
      'Pixel-accurate frontend interfaces built with modern component systems, accessible controls, and consistent spacing across viewports.',
    outcome: 'Consistent cross-device UX',
    iconName: 'smartphone',
  },
  {
    id: 'database-integration',
    title: 'Database Integration',
    category: 'apps',
    description:
      'Structured relational database setup, authentication wiring, and reliable API endpoints for persistent business data.',
    outcome: 'Dependable data persistence',
    iconName: 'database',
  },
];

export const SKILLS_LIST: SkillItem[] = [
  {id: 'html5', name: 'HTML5', category: 'Semantic Markup'},
  {id: 'css3', name: 'CSS3', category: 'Layout & Styling'},
  {id: 'javascript', name: 'JavaScript', category: 'Core Scripting'},
  {id: 'react', name: 'React', category: 'Component UI'},
  {id: 'nextjs', name: 'Next.js', category: 'Full-Stack React'},
  {id: 'typescript', name: 'TypeScript', category: 'Type-Safe Code'},
  {id: 'tailwind', name: 'Tailwind CSS', category: 'Design Systems'},
  {id: 'supabase', name: 'Supabase', category: 'Auth & Backend'},
  {id: 'postgresql', name: 'PostgreSQL', category: 'Relational Data'},
  {id: 'git', name: 'Git & GitHub', category: 'Version Control'},
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    step: '01',
    title: 'Discovery & Requirements',
    description:
      'We learn about your business model, target customers, core goals, and essential website features.',
  },
  {
    step: '02',
    title: 'Planning & Structure',
    description:
      'We organize your page hierarchy, navigation flow, content sections, and technical architecture.',
  },
  {
    step: '03',
    title: 'UI/UX Design',
    description:
      'We craft a clean, modern visual layout with clear typography, brand colors, and intuitive user paths.',
  },
  {
    step: '04',
    title: 'Development & Integration',
    description:
      'We build responsive frontend components, interactive workflows, and database or backend integrations.',
  },
  {
    step: '05',
    title: 'Testing & Delivery',
    description:
      'We verify responsiveness across devices, form validation, accessibility, and launch readiness.',
  },
];

export const WHY_CHOOSE_ITEMS: PillarItem[] = [
  {
    title: 'Modern Design Approach',
    description:
      'Clean layouts, intentional typography, and crisp visual hierarchy that reflect professionalism rather than generic templates.',
  },
  {
    title: 'Mobile-First Development',
    description:
      'Built first for how most local and online customers browse today—with fast tap targets and legible mobile layouts.',
  },
  {
    title: 'Business-Oriented Solutions',
    description:
      'Every section serves a practical commercial goal: informing visitors, building credibility, and encouraging direct inquiries.',
  },
  {
    title: 'Functional & Practical Features',
    description:
      'Real validated forms, direct WhatsApp handoffs, structured databases, and clean dashboards designed for everyday use.',
  },
  {
    title: 'Clear Communication',
    description:
      'Straightforward project milestones, transparent progress updates, and direct collaboration from initial brief to launch.',
  },
  {
    title: 'Focus on User Experience',
    description:
      'Accessible controls, fast page rendering, and predictable navigation that keep visitors engaged and ready to connect.',
  },
];

export interface PricingFeature {
  label: string;
  included: boolean;
}

export interface PricingPackage {
  id: 'basic' | 'standard' | 'premium';
  name: string;
  subtitle: string;
  pricePkr: string;
  badge?: string;
  highlighted?: boolean;
  maintenance: string;
  delivery: string;
  features: PricingFeature[];
  whatsappMessage: string;
  ctaLabel: string;
}

export const TARGET_INDUSTRIES: string[] = [
  'Restaurants & Cafes',
  'Clothing & Fashion Brands',
  'Online Stores & E-commerce',
  'Real Estate Agencies',
  'Car Dealerships',
  'Furniture Stores',
  'Salons & Beauty',
  'Hotels & Travel',
  'Educational Institutes',
  'Corporate Businesses',
];

export const PRICING_PACKAGES: PricingPackage[] = [
  {
    id: 'basic',
    name: 'Basic',
    subtitle: 'Essential online presence for emerging small businesses',
    pricePkr: 'Rs. 12,000',
    maintenance: 'Rs. 1,500 / Month',
    delivery: '3–5 Days',
    ctaLabel: 'Choose Basic Plan',
    whatsappMessage:
      'Hello Zain! I am interested in the Basic Website Development Package (Rs. 12,000) from WEBIFY Digital Solutions. Please share how we can get started.',
    features: [
      {label: '1-Page Business Website', included: true},
      {label: 'WhatsApp Integration (1 Number)', included: true},
      {label: 'No Admin Panel', included: false},
      {label: 'Website Content Updates via Google Sheets', included: true},
      {label: 'Basic SEO', included: true},
      {label: 'Google Maps Integration', included: true},
      {label: '1 Free Revision', included: true},
      {label: '1 Month Support', included: true},
    ],
  },
  {
    id: 'standard',
    name: 'Standard',
    subtitle: 'Complete self-managed business website built to convert',
    pricePkr: 'Rs. 30,000',
    badge: 'MOST POPULAR',
    highlighted: true,
    maintenance: 'Rs. 3,000 / Month',
    delivery: '10–12 Days',
    ctaLabel: 'Choose Standard Plan',
    whatsappMessage:
      'Hello Zain! I am interested in the Standard Website Development Package (Rs. 30,000) from WEBIFY Digital Solutions. Please share how we can get started.',
    features: [
      {label: '4–5 Page Business Website', included: true},
      {label: 'WhatsApp Integration (1 Number)', included: true},
      {label: 'Admin Panel', included: true},
      {label: 'Self-Manage Website Content', included: true},
      {label: 'Image Gallery', included: true},
      {label: 'Social Media Integration', included: true},
      {label: 'Customer Reviews Integration', included: true},
      {label: 'Basic SEO', included: true},
      {label: 'Google Maps Integration', included: true},
      {label: '2 Free Revisions', included: true},
      {label: '3 Months Support', included: true},
    ],
  },
  {
    id: 'premium',
    name: 'Premium',
    subtitle: 'Multi-branch solution with advanced booking & reporting',
    pricePkr: 'Rs. 55,000',
    maintenance: 'Rs. 5,000 / Month',
    delivery: '15–20 Days',
    ctaLabel: 'Choose Premium Plan',
    whatsappMessage:
      'Hello Zain! I am interested in the Premium Website Development Package (Rs. 55,000) from WEBIFY Digital Solutions. Please share how we can get started.',
    features: [
      {label: '4–5 Page Premium Business Website', included: true},
      {label: 'Multi-Branch Website Support', included: true},
      {label: 'WhatsApp Integration (Per Branch)', included: true},
      {label: 'Admin Panel', included: true},
      {label: 'Complete Website Content Management', included: true},
      {label: 'Image Gallery', included: true},
      {label: 'Social Media Integration', included: true},
      {label: 'Customer Reviews Integration', included: true},
      {label: 'Advanced Business Features', included: true},
      {label: 'Online Reservations / Booking Functionality', included: true},
      {label: 'Multi-Branch Management', included: true},
      {label: 'Monthly Reports', included: true},
      {label: '3 Free Revisions', included: true},
      {label: '6 Months Support', included: true},
    ],
  },
];

