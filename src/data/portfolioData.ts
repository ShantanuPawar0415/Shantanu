import { PortfolioConfig, CaseStudy, Testimonial, ProcessStep, FeatureOption, IndianPricingPlan, AddOnService, MaintenancePlan } from '../types';

export const DEFAULT_PORTFOLIO_CONFIG: PortfolioConfig = {
  developerName: 'Shantanu Pawar',
  businessName: 'Shree Web Studio',
  developerImage: new URL('../assets/images/shantanu_pawar_profile_1784822762058.jpg', import.meta.url).href,
  tagline: 'I build clean, high-converting websites to help businesses grow online in India.',
  subtagline: 'Combining aesthetic minimalist design, mobile friendliness, WhatsApp integration, and Google Maps setup to turn local visitors into paying customers.',
  bio: 'Specialized web developer helping Indian businesses, local services, and brands grow online with value-based pricing and fast turnaround.',
  email: 'shreewebstudio@gmail.com',
  phone: '+91 7218637755',
  whatsappNumber: '917218637755',
  currencySymbol: '₹',
  location: 'Maharashtra • Pan-India & Remote',
  availability: '2 Slots Left This Month',
  hourlyRate: 1500,
  baseProjectPrice: 6999,
  socials: {
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    twitter: 'https://x.com',
    dribbble: 'https://dribbble.com',
    whatsapp: 'https://wa.me/917218637755',
  }
};

export const INDIAN_PRICING_PLANS: IndianPricingPlan[] = [
  {
    id: 'plan-starter',
    name: 'Starter',
    price: '₹3,999',
    numericPrice: 3999,
    bestFor: 'Single-page website',
    features: [
      '✔ Mobile Friendly',
      '✔ WhatsApp Integration',
      '✔ Google Maps',
      '1 Page Clean Modern Layout',
      'Contact & Inquiry Form',
      'Sub-Second Page Load Speed',
      'Basic SEO & SSL Certificate'
    ],
    popular: false
  },
  {
    id: 'plan-business',
    name: 'Business',
    price: '₹6,999',
    numericPrice: 6999,
    bestFor: '5-page business website',
    features: [
      '✔ Mobile Friendly',
      '✔ WhatsApp Integration',
      '✔ Google Maps',
      'Up to 5 Custom Pages',
      'Services & Product Showcase',
      'Google Business Profile Link',
      'Lead Generation Forms',
      'Fast 7-Day Turnaround'
    ],
    popular: true
  },
  {
    id: 'plan-premium',
    name: 'Premium',
    price: '₹14,999',
    numericPrice: 14999,
    bestFor: '8–10 pages + gallery + inquiry form',
    features: [
      '✔ Mobile Friendly',
      '✔ WhatsApp Integration',
      '✔ Google Maps',
      '8–10 Custom Pages',
      'Interactive Filterable Photo Gallery',
      'High-Conversion Inquiry & Booking Form',
      'Local Business SEO Package',
      'Social Media Feed Integration'
    ],
    popular: false
  },
  {
    id: 'plan-advanced',
    name: 'Advanced',
    price: '₹19,999–29,999',
    numericPrice: 19999,
    bestFor: 'Custom features, bookings, catalogs',
    features: [
      '✔ Mobile Friendly',
      '✔ WhatsApp Integration',
      '✔ Google Maps',
      'E-commerce / Product Catalogs',
      'Online Booking & Appointment System',
      'Payment Gateway Setup (Razorpay/UPI)',
      'Custom Interactive Calculators',
      'Priority Post-Launch Support'
    ],
    popular: false
  }
];

export const ADDON_SERVICES: AddOnService[] = [
  {
    id: 'addon-1',
    service: 'Domain setup',
    price: '₹1,199',
    description: 'Custom .in or .com domain registration and DNS configuration'
  },
  {
    id: 'addon-2',
    service: 'Hosting setup',
    price: '₹500–1,000',
    description: 'High-speed cloud server deployment with SSL certificate'
  },
  {
    id: 'addon-3',
    service: 'Google Business Profile setup',
    price: '₹1,500–3,000',
    description: 'Verification, map optimization, category listing, and review link'
  },
  {
    id: 'addon-4',
    service: 'Website Maintenance',
    price: '₹500–1,500/month',
    description: 'Regular security patches, backups, uptime monitoring, and edits'
  },
  {
    id: 'addon-5',
    service: 'Additional Page',
    price: '₹500–1,000',
    description: 'Clean formatted page added to existing website'
  },
  {
    id: 'addon-6',
    service: 'WhatsApp Chat Integration',
    price: '₹500',
    description: 'Floating one-click WhatsApp lead chat button for instant client inquiries'
  }
];

export const MAINTENANCE_PLANS: MaintenancePlan[] = [
  {
    id: 'maint-basic',
    name: 'Basic',
    price: '₹499/month',
    monthlyPrice: 499,
    recommendedFor: 'Solopreneurs & Small Static Sites',
    features: [
      'Monthly Backup & Security Checks',
      'SSL & Domain Renewal Tracking',
      'Uptime Monitoring (99.9%)',
      'Email Tech Support'
    ]
  },
  {
    id: 'maint-standard',
    name: 'Standard',
    price: '₹999/month',
    monthlyPrice: 999,
    recommendedFor: 'Growing Local Businesses',
    features: [
      'Weekly Backups & Speed Checks',
      'Up to 2 Minor Content Updates/month',
      'WhatsApp Direct Tech Support',
      'Google Business Profile Sync',
      'Malware & Spam Protection'
    ]
  },
  {
    id: 'maint-premium',
    name: 'Premium',
    price: '₹1,999/month',
    monthlyPrice: 1999,
    recommendedFor: 'High-Volume & Catalog Sites',
    features: [
      'Daily Automatic Cloud Backups',
      'Priority WhatsApp & Call Support',
      'Unlimited Minor Content Updates',
      'Monthly Speed & SEO Health Report',
      'Database & Cache Optimization'
    ]
  }
];

export const INITIAL_CASE_STUDIES: CaseStudy[] = [
  {
    id: 'case-1',
    title: 'Aura Dental & Facial Aesthetics',
    clientName: 'Dr. Elena Rostova',
    industry: 'Medical & Health',
    image: '/src/assets/images/web_case_study_1_1784814502063.jpg',
    badge: '+210% Online Patient Bookings',
    results: {
      conversionBoost: '+210%',
      loadTime: '0.8s',
      revenueGrowth: '$48,000 / mo',
    },
    challenge: 'Aura Dental was losing high-ticket cosmetic dentistry clients due to an outdated, slow website with complicated appointment request forms.',
    solution: 'Engineered a serene, warm-beige minimalist website with a 1-click frictionless consultation booking modal, mobile sticky booking bar, and interactive treatment showcase.',
    tags: ['React', 'Tailwind CSS', 'Conversion UX', 'HIPAA Booking Integration', 'Local SEO'],
    clientQuote: 'Shantanu completely transformed our online presence. Our high-value Invisalign and veneer consultation requests tripled within the first 30 days of launching.',
    clientAuthor: 'Dr. Elena Rostova',
    clientRole: 'Lead Specialist & Founder',
    keyFeatures: [
      'Interactive 30-Second Consultation Screener',
      'Instant Calendar & Slot Synchronization',
      'Before/After Treatment Image Gallery with Slider',
      'Sub-Second Page Load Speed on 4G Mobile'
    ],
    devicePreviews: {
      desktop: '/src/assets/images/web_case_study_1_1784814502063.jpg',
      mobile: '/src/assets/images/web_case_study_1_1784814502063.jpg'
    }
  },
  {
    id: 'case-2',
    title: 'Klay & Studio Artisan Ceramics',
    clientName: 'Julian & Sarah Vance',
    industry: 'E-commerce',
    image: '/src/assets/images/web_case_study_2_1784814515771.jpg',
    badge: '3.4x Online Sales Growth',
    results: {
      conversionBoost: '+185%',
      loadTime: '0.9s',
      revenueGrowth: '+340%',
    },
    challenge: 'A luxury boutique ceramic studio had high social media engagement but a clunky shop experience with high cart abandonment on mobile devices.',
    solution: 'Designed an editorial-grade, tactile e-commerce storefront with swift micro-interactions, seamless Apple Pay integration, and storytelling product cards.',
    tags: ['E-commerce', 'Tailwind', 'Stripe Checkout', 'Performance SEO', 'Animation'],
    clientQuote: 'Our website now feels as refined as our handmade pottery. The checkout experience is seamless, and mobile sales skyrocketed immediately.',
    clientAuthor: 'Julian Vance',
    clientRole: 'Co-Founder & Creative Director',
    keyFeatures: [
      'Frictionless Express Checkout & One-Tap Pay',
      'High-Resolution Zoom & 360 Product Views',
      'Automated Back-in-Stock & Pre-order System',
      'SEO Optimized for High-Intent Handmade Search Terms'
    ],
    devicePreviews: {
      desktop: '/src/assets/images/web_case_study_2_1784814515771.jpg',
      mobile: '/src/assets/images/web_case_study_2_1784814515771.jpg'
    }
  },
  {
    id: 'case-3',
    title: 'Vanguard Legal & Corporate Partners',
    clientName: 'Marcus Thorne, Esq.',
    industry: 'Legal & SaaS',
    image: '/src/assets/images/web_case_study_3_1784814529688.jpg',
    badge: '4.2x Corporate Retainer Leads',
    results: {
      conversionBoost: '+240%',
      loadTime: '1.1s',
      revenueGrowth: '$92,000 / mo',
    },
    challenge: 'A boutique corporate law firm lacked a modern visual identity that conveyed high trust and authority to venture-backed startups and enterprises.',
    solution: 'Built an authoritative dark slate & cream digital presence with an interactive Legal Consultation Estimator, case win archive, and instant attorney callback booking.',
    tags: ['B2B Website', 'Lead Engine', 'Trust Architecture', 'Security Hardened', 'Fast Analytics'],
    clientQuote: 'Clients frequently comment on how impressive our website is before they even step into our office. It has become our #1 client acquisition channel.',
    clientAuthor: 'Marcus Thorne',
    clientRole: 'Managing Partner',
    keyFeatures: [
      'Interactive Corporate Scope Estimator Widget',
      'Instant Attorney Match & Calendar Scheduler',
      'Enterprise Trust Badges & Verified Case Results',
      'Clean Typography Layout for Articles & Legal Insights'
    ],
    devicePreviews: {
      desktop: '/src/assets/images/web_case_study_3_1784814529688.jpg',
      mobile: '/src/assets/images/web_case_study_3_1784814529688.jpg'
    }
  }
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'Discovery & Competitor Growth Audit',
    tagline: 'Uncovering opportunities in your niche',
    description: 'We analyze your current website traffic, buyer psychology, competitors, and exact sales bottlenecks to map out a clear high-converting roadmap.',
    deliverables: ['Conversion Bottleneck Audit', 'Competitor Matrix', 'Site Architecture & Page Map']
  },
  {
    number: '02',
    title: 'Aesthetic Wireframing & UX Strategy',
    tagline: 'Designing for beauty and conversion',
    description: 'Creating a clean, modern aesthetic with high-impact visual hierarchy, messaging that resonates with your ideal client, and clear friction-free calls to action.',
    deliverables: ['Custom High-Fidelity Design', 'Interactive Prototype', 'Copywriting Structure Guidance']
  },
  {
    number: '03',
    title: 'High-Performance Clean Development',
    tagline: 'Engineered for sub-second load times',
    description: 'Building your custom website with clean, modern code optimized for mobile devices, perfect Google Lighthouse speed scores, and security.',
    deliverables: ['Responsive Web Application', 'Sub-second Load Optimization', 'CMS / Content Management Integration']
  },
  {
    number: '04',
    title: 'SEO Setup, Analytics & Launch',
    tagline: 'Turning your site into a 24/7 lead machine',
    description: 'Rigorous testing across browsers, technical SEO tagging, Google Analytics/Pixel tracking setup, and smooth zero-downtime domain deployment.',
    deliverables: ['Technical SEO Configuration', 'Analytics & Conversion Tracking', 'Video Walkthrough & Post-Launch Support']
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    author: 'Dr. Elena Rostova',
    role: 'Founder',
    company: 'Aura Dental Aesthetics',
    avatar: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=250&auto=format&fit=crop',
    rating: 5,
    quote: 'Working with Shantanu was the single best investment our practice made this year. The website pays for itself every week in new patient appointments.',
    growthResult: '+210% Consultation Bookings'
  },
  {
    id: 't-2',
    author: 'Julian Vance',
    role: 'Co-Founder',
    company: 'Klay Ceramics',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?q=80&w=250&auto=format&fit=crop',
    rating: 5,
    quote: 'The clean aesthetic design matches our luxury brand perfectly, and our mobile sales increased by over 180% right after launch.',
    growthResult: '3.4x Online Revenue Growth'
  },
  {
    id: 't-3',
    author: 'Marcus Thorne',
    role: 'Managing Partner',
    company: 'Vanguard Legal',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=250&auto=format&fit=crop',
    rating: 5,
    quote: 'Shantanu doesn’t just build pretty websites—he builds sales engines. The clarity and speed of our site set us miles ahead of our competitors.',
    growthResult: '$92k/mo New Inbound Retainers'
  }
];

export const FEATURE_OPTIONS: FeatureOption[] = [
  {
    id: 'feat-responsive',
    name: 'Clean Mobile-First Responsive Design',
    description: 'Flawless visual layout across desktop, tablet, and mobile screens with custom navigation.',
    price: 0,
    category: 'core'
  },
  {
    id: 'feat-speed',
    name: 'Sub-Second Speed & Google Lighthouse 95+',
    description: 'Image compression, modern web formats, and clean code optimization for instant loading.',
    price: 350,
    category: 'core'
  },
  {
    id: 'feat-booking',
    name: 'Interactive Booking & Consultation Scheduler',
    description: 'Frictionless calendar integration (Calendly/TidyCal/Custom) with automated SMS/Email reminders.',
    price: 450,
    category: 'growth'
  },
  {
    id: 'feat-lead-gen',
    name: 'High-Converting Lead Magnet / Audit Tool',
    description: 'Custom interactive questionnaire or calculator that captures qualified business leads.',
    price: 600,
    category: 'growth'
  },
  {
    id: 'feat-seo',
    name: 'Local & Technical SEO Acceleration Package',
    description: 'Schema markup, meta optimization, Google Business profile sync, and keyword architecture.',
    price: 500,
    category: 'growth'
  },
  {
    id: 'feat-cms',
    name: 'Easy-to-Use CMS / Blog & Portfolio Admin',
    description: 'Edit your pages, publish articles, and update project galleries effortlessly without coding.',
    price: 650,
    category: 'advanced'
  },
  {
    id: 'feat-ecommerce',
    name: 'E-commerce & Stripe Payment Integration',
    description: 'Product management, secure shopping cart, one-click checkout, and order confirmation flow.',
    price: 850,
    category: 'advanced'
  },
  {
    id: 'feat-analytics',
    name: 'Custom Conversion Analytics & Heatmap Setup',
    description: 'Full tracking setup to see exactly where visitors click, scroll, and convert on your site.',
    price: 300,
    category: 'growth'
  }
];

export const FAQS = [
  {
    q: 'How does a clean, aesthetic website actually help my business grow?',
    a: 'A clean aesthetic website creates immediate credibility in the first 3 seconds. It eliminates visual clutter, guides visitor attention to your core value proposition, and reduces friction in booking or buying. Clean speed and modern UX directly increase lead conversion rates by 40% to 200% compared to outdated sites.'
  },
  {
    q: 'How long does a custom business website project take?',
    a: 'Most custom business website projects take between 2 to 4 weeks from initial kickoff to live deployment. We follow a streamlined 4-step process so you always know what milestone is being worked on.'
  },
  {
    q: 'Will my website be fast and easy to navigate on mobile phones?',
    a: 'Absolutely. Over 65% of your potential clients browse on mobile phones. Every site I build is mobile-first, ensuring sub-second load times, finger-friendly button targets, and clean readability.'
  },
  {
    q: 'Can I edit and update the content on my website myself later?',
    a: 'Yes! I can integrate a user-friendly Content Management System (CMS) or clean dashboard so you can update text, add new portfolio items, publish blog posts, or change pricing with zero technical knowledge.'
  },
  {
    q: 'What is included in the website speed and SEO setup?',
    a: 'Every site includes full technical SEO best practices: semantic HTML, meta titles/descriptions, fast image formatting, mobile responsiveness, SSL security, XML sitemaps, and submission to Google Search Console.'
  }
];
