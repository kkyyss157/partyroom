export type PostCategory = '파티 후기' | '공간 스타일링' | '이벤트·프로모션' | '이용 안내';

export type RadiusStyle = 'sharp' | 'soft' | 'arch';

export interface ThemeConfig {
  presetId: string;
  backgroundColor: string;
  surfaceColor: string;
  cardColor: string;
  textColor: string;
  mutedColor: string;
  accentColor: string;
  accentHoverColor: string;
  accentSoftColor: string;
  borderColor: string;
  displayFont: string;
  bodyFont: string;
  radiusStyle: RadiusStyle;
  heroTitleSizeDesktop?: number;
  heroTitleSizeMobile?: number;
  sectionTitleSize?: number;
  bodyFontSize?: number;
  titleLineHeight?: number;
  bodyLineHeight?: number;
  sectionPaddingY?: number;
  cardPadding?: number;
}

export interface ThemePreset {
  id: string;
  name: string;
  description: string;
  theme: ThemeConfig;
}

export interface SocialLinks {
  instagramUrl: string;
  instagramHandle: string;
  kakaoChannelUrl: string;
  naverBlogUrl: string;
  naverMapUrl: string;
  naverBookingUrl: string;
}

export interface SiteContent {
  brandName: string;
  heroKicker: string;
  heroTitle: string;
  heroSubtitle: string;
  heroCtaLabel: string;
  heroImage: string;
  heroImageCaption: string;
  aboutKicker: string;
  aboutTitle: string;
  aboutLead: string;
  aboutBody: string;
  capacitySummary: string;
  priceSummary: string;
  hoursSummary: string;
  locationSummary: string;
  address: string;
  phone: string;
  email: string;
  parkingNote: string;
  footerNote: string;
  notificationWebhookUrl?: string;
  managerEmail?: string;
  naverTalkUrl?: string;
  socialLinks: SocialLinks;
}

export interface SpaceZone {
  id: string;
  indexLabel: string;
  name: string;
  subtitle: string;
  capacity: string;
  area: string;
  hourlyPrice: number;
  minimumHours: number;
  description: string;
  amenities: string[];
  image: string;
  imageAlt: string;
}

export interface PostItem {
  id: string;
  title: string;
  category: PostCategory;
  summary: string;
  content: string;
  author: string;
  publishedAt: string;
  readTime: string;
  coverImage: string;
  featured: boolean;
  published: boolean;
  tags: string[];
}

export interface SeoConfig {
  metaTitle: string;
  metaDescription: string;
  keywords: string;
  ogTitle: string;
  ogDescription: string;
  ogImage: string;
  siteName: string;
  streetAddress: string;
  addressLocality: string;
  addressRegion: string;
  telephone: string;
  openingHours: string;
  maxCapacity: number;
}

export interface ReservationInquiry {
  id: string;
  name: string;
  phone: string;
  date: string;
  timeSlot: string;
  guestCount: number;
  spaceId: string;
  purpose: string;
  message: string;
  createdAt: string;
}

export interface AppSiteData {
  theme: ThemeConfig;
  content: SiteContent;
  spaces: SpaceZone[];
  posts: PostItem[];
  seo: SeoConfig;
  inquiries: ReservationInquiry[];
}
