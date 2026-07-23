export interface IndianPricingPlan {
  id: string;
  name: string;
  price: string;
  numericPrice?: number;
  bestFor: string;
  features: string[];
  popular?: boolean;
}

export interface AddOnService {
  id: string;
  service: string;
  price: string;
  description?: string;
}

export interface MaintenancePlan {
  id: string;
  name: string;
  price: string;
  monthlyPrice: number;
  features: string[];
  recommendedFor?: string;
}

export interface Metric {
  label: string;
  value: string;
  description: string;
}

export interface CaseStudy {
  id: string;
  title: string;
  clientName: string;
  industry: 'Local Services' | 'E-commerce' | 'Medical & Health' | 'Legal & SaaS' | 'Creative';
  image: string;
  badge: string;
  results: {
    conversionBoost: string;
    loadTime: string;
    revenueGrowth: string;
  };
  challenge: string;
  solution: string;
  tags: string[];
  clientQuote: string;
  clientAuthor: string;
  clientRole: string;
  liveUrl?: string;
  devicePreviews: {
    desktop: string;
    mobile: string;
  };
  keyFeatures: string[];
}

export interface Testimonial {
  id: string;
  author: string;
  role: string;
  company: string;
  avatar: string;
  rating: number;
  quote: string;
  growthResult: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  tagline: string;
  description: string;
  deliverables: string[];
}

export interface PortfolioConfig {
  developerName: string;
  businessName: string;
  developerImage?: string;
  tagline: string;
  subtagline: string;
  bio: string;
  email: string;
  phone: string;
  whatsappNumber?: string;
  currencySymbol?: string;
  location: string;
  availability: 'Available for Q3/Q4 Projects' | 'Fully Booked' | '2 Slots Left This Month';
  hourlyRate: number;
  baseProjectPrice: number;
  socials: {
    github?: string;
    linkedin?: string;
    twitter?: string;
    dribbble?: string;
    whatsapp?: string;
  };
}

export interface AuditResult {
  industry: string;
  monthlyVisitors: number;
  avgCustomerValue: number;
  estimatedConversionRateCurrent: number;
  estimatedConversionRateNew: number;
  currentMonthlyRevenue: number;
  projectedMonthlyRevenue: number;
  additionalMonthlyRevenue: number;
  score: number;
  recommendations: {
    title: string;
    category: 'Speed' | 'UX/Design' | 'Conversion' | 'Mobile';
    impact: 'High' | 'Critical' | 'Medium';
    description: string;
  }[];
}

export interface FeatureOption {
  id: string;
  name: string;
  description: string;
  price: number;
  category: 'core' | 'growth' | 'advanced';
}
