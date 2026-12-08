export interface MetricItem {
  label: string;
  value: string;
}

export interface CaseStudy {
  id: number;
  code?: string;
  storyLabel: string;
  title: string;
  badge: string;
  storeName?: string | null;
  period: string;
  summary: string;
  image: string;
  metrics: MetricItem[];
  createdAt?: string;
  updatedAt?: string;
}

export interface PortfolioStat {
  value: string;
  label: string;
}

export interface PortfolioItem {
  id: number;
  name: string;
  slug: string;
  description: string;
  stats: PortfolioStat[];
  images: string[];
  createdAt?: string;
  updatedAt?: string;
}

export interface TestimonialItem {
  id: number;
  name: string;
  role: string;
  company?: string;
  rating: number;
  text: string;
  profileImage?: string | null;
  outcome?: string;
  avatarBg: string;
  initials: string;
  createdAt?: string;
  updatedAt?: string;
}

export interface ContactMessage {
  id: number;
  fullName: string;
  email: string;
  phone: string;
  subject: string;
  message: string;
  syncedToSheet?: boolean;
  createdAt: string;
}

export interface AdminUser {
  id: number;
  name: string;
  email: string;
}

export interface AdminStats {
  totalCaseStudies: number;
  totalPortfolios: number;
  totalReviews: number;
  totalVideoReviews: number;
  totalMessages: number;
  recentMessages: ContactMessage[];
}

export interface VideoReelItem {
  id: number;
  brand: string;
  category: string;
  title: string;
  metricBadge: string;
  videoUrl: string;
  posterUrl: string;
  duration: string;
  summary: string;
  frameFit?: 'adapt' | 'cover' | 'contain';
  createdAt?: string;
  updatedAt?: string;
}

