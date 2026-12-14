import { useCallback, useEffect, useState } from 'react';
import { DEFAULT_SITE_DATA, GENERATED_IMAGES } from '../data/defaultSiteData';
import {
  AppSiteData,
  PostItem,
  ReservationInquiry,
  SeoConfig,
  SiteContent,
  SpaceZone,
  ThemeConfig,
} from '../types/site';

const STORAGE_KEY = 'daily_garden_site_v2';
const LEGACY_STORAGE_KEY = 'daily_garden_site_v1';

const LEGACY_IMAGE_MAP: Record<string, string> = {
  '/src/assets/images/space_main_hall_1796533380388.jpg': GENERATED_IMAGES.mainHall,
  '/src/assets/images/space_dining_room_1796533381080.jpg': GENERATED_IMAGES.diningRoom,
  '/src/assets/images/space_terrace_lounge_1796533381601.jpg': GENERATED_IMAGES.terrace,
  '/src/assets/images/post_party_styling_1796533381492.jpg': GENERATED_IMAGES.styling,
};

function migrateImageUrl(url: string): string {
  return LEGACY_IMAGE_MAP[url] ?? url;
}

function loadInitialData(): AppSiteData {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      const legacyRaw = localStorage.getItem(LEGACY_STORAGE_KEY);
      if (legacyRaw) {
        const legacy = JSON.parse(legacyRaw) as Partial<AppSiteData>;
        return {
          ...DEFAULT_SITE_DATA,
          theme: { ...DEFAULT_SITE_DATA.theme, ...(legacy.theme ?? {}) },
          inquiries: Array.isArray(legacy.inquiries) ? legacy.inquiries : [],
        };
      }
      return DEFAULT_SITE_DATA;
    }
    const parsed = JSON.parse(raw) as Partial<AppSiteData>;
    const mergedContent = {
      ...DEFAULT_SITE_DATA.content,
      ...(parsed.content ?? {}),
      socialLinks: {
        ...DEFAULT_SITE_DATA.content.socialLinks,
        ...(parsed.content?.socialLinks ?? {}),
      },
    };
    mergedContent.heroImage = migrateImageUrl(mergedContent.heroImage);
    if (
      mergedContent.aboutTitle === '동탄에서 만나는 우리만의 프라이빗 가든 라운지' ||
      mergedContent.aboutTitle === '동탄에서 만나는\n우리만의 프라이빗 가든 라운지'
    ) {
      mergedContent.aboutTitle = DEFAULT_SITE_DATA.content.aboutTitle;
    }
    const spaces =
      Array.isArray(parsed.spaces) && parsed.spaces.length > 0
        ? parsed.spaces.map((s) => ({ ...s, image: migrateImageUrl(s.image) }))
        : DEFAULT_SITE_DATA.spaces;
    const posts = Array.isArray(parsed.posts)
      ? parsed.posts.map((p) => ({ ...p, coverImage: migrateImageUrl(p.coverImage) }))
      : DEFAULT_SITE_DATA.posts;
    const seo = {
      ...DEFAULT_SITE_DATA.seo,
      ...(parsed.seo ?? {}),
      ogImage: migrateImageUrl(parsed.seo?.ogImage ?? DEFAULT_SITE_DATA.seo.ogImage),
    };
    if (seo.metaTitle === '파티룸 데일리가든 | 동탄 프라이빗 테라스·반려견 동반 파티룸') {
      seo.metaTitle = DEFAULT_SITE_DATA.seo.metaTitle;
    }
    if (
      seo.metaDescription ===
      '경기도 화성시 동탄영천로 105 이든앤스페이스 4층에 위치한 약 20평 단독 파티룸 데일리가든. 실내 테라스 바비큐, 보드게임 14종, 반려견 동반 가능, 데이·올나잇 패키지 운영.'
    ) {
      seo.metaDescription = DEFAULT_SITE_DATA.seo.metaDescription;
    }
    if (seo.ogTitle === '파티룸 데일리가든 | 동탄 프라이빗 단독 대관 공간') {
      seo.ogTitle = DEFAULT_SITE_DATA.seo.ogTitle;
    }
    return {
      theme: { ...DEFAULT_SITE_DATA.theme, ...(parsed.theme ?? {}) },
      content: mergedContent,
      spaces,
      posts,
      seo,
      inquiries: Array.isArray(parsed.inquiries) ? parsed.inquiries : [],
    };
  } catch {
    return DEFAULT_SITE_DATA;
  }
}

function getRadiusPx(style: ThemeConfig['radiusStyle']): string {
  if (style === 'sharp') return '2px';
  if (style === 'arch') return '18px';
  return '8px';
}

function upsertMeta(selector: string, attrName: 'name' | 'property', attrValue: string, content: string) {
  let el = document.head.querySelector(selector) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

export function useSiteState() {
  const [siteData, setSiteData] = useState<AppSiteData>(loadInitialData);

  // Persist to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(siteData));
    } catch {
      // Ignore storage quota errors if user uploads huge base64 images
    }
  }, [siteData]);

  // Apply CSS variables & fonts dynamically
  useEffect(() => {
    const root = document.documentElement;
    const { theme } = siteData;
    root.style.setProperty('--dg-bg', theme.backgroundColor);
    root.style.setProperty('--dg-surface', theme.surfaceColor);
    root.style.setProperty('--dg-card', theme.cardColor);
    root.style.setProperty('--dg-text', theme.textColor);
    root.style.setProperty('--dg-muted', theme.mutedColor);
    root.style.setProperty('--dg-accent', theme.accentColor);
    root.style.setProperty('--dg-accent-hover', theme.accentHoverColor);
    root.style.setProperty('--dg-accent-soft', theme.accentSoftColor);
    root.style.setProperty('--dg-border', theme.borderColor);
    root.style.setProperty('--dg-font-display', theme.displayFont);
    root.style.setProperty('--dg-font-body', theme.bodyFont);
    root.style.setProperty('--dg-radius', getRadiusPx(theme.radiusStyle));
    root.style.setProperty('--dg-hero-size-desktop', `${theme.heroTitleSizeDesktop ?? 55}px`);
    root.style.setProperty('--dg-hero-size-mobile', `${theme.heroTitleSizeMobile ?? 34}px`);
    root.style.setProperty('--dg-section-title-size', `${theme.sectionTitleSize ?? 30}px`);
    root.style.setProperty('--dg-body-size', `${theme.bodyFontSize ?? 16}px`);
    root.style.setProperty('--dg-title-leading', String(theme.titleLineHeight ?? 1.2));
    root.style.setProperty('--dg-body-leading', String(theme.bodyLineHeight ?? 1.75));
    root.style.setProperty('--dg-section-py', `${theme.sectionPaddingY ?? 68}px`);
    root.style.setProperty('--dg-card-p', `${theme.cardPadding ?? 24}px`);
  }, [siteData.theme]);

  // Sync SEO metadata & Schema.org JSON-LD to document.head
  useEffect(() => {
    const { seo } = siteData;
    const canonicalBase = 'https://partyroom0029.netlify.app';
    const absoluteOgImage = seo.ogImage.startsWith('/') ? `${canonicalBase}${seo.ogImage}` : seo.ogImage;

    document.title = seo.metaTitle || siteData.content.brandName;
    upsertMeta('meta[name="description"]', 'name', 'description', seo.metaDescription);
    upsertMeta('meta[name="keywords"]', 'name', 'keywords', seo.keywords);
    upsertMeta('meta[property="og:title"]', 'property', 'og:title', seo.ogTitle);
    upsertMeta('meta[property="og:description"]', 'property', 'og:description', seo.ogDescription);
    upsertMeta('meta[property="og:image"]', 'property', 'og:image', absoluteOgImage);
    upsertMeta('meta[property="og:site_name"]', 'property', 'og:site_name', seo.siteName);
    upsertMeta('meta[name="twitter:title"]', 'name', 'twitter:title', seo.ogTitle);
    upsertMeta('meta[name="twitter:description"]', 'name', 'twitter:description', seo.ogDescription);
    upsertMeta('meta[name="twitter:image"]', 'name', 'twitter:image', absoluteOgImage);

    const ldScript = document.getElementById('ld-json-venue');
    if (ldScript) {
      ldScript.textContent = JSON.stringify(
        {
          '@context': 'https://schema.org',
          '@type': 'EventVenue',
          name: seo.siteName,
          description: seo.metaDescription,
          url: `${canonicalBase}/`,
          image: absoluteOgImage,
          priceRange: '60,000원 ~ 120,000원+',
          address: {
            '@type': 'PostalAddress',
            streetAddress: seo.streetAddress,
            addressLocality: seo.addressLocality,
            addressRegion: seo.addressRegion,
            addressCountry: 'KR',
          },
          geo: {
            '@type': 'GeoCoordinates',
            latitude: 37.211903,
            longitude: 127.101921,
          },
          maximumAttendeeCapacity: seo.maxCapacity,
          openingHours: seo.openingHours,
          telephone: seo.telephone,
          sameAs: ['https://map.naver.com/p/entry/place/1197523258'],
        },
        null,
        2
      );
    }
  }, [siteData.seo, siteData.content.brandName]);

  const updateTheme = useCallback((partial: Partial<ThemeConfig>) => {
    setSiteData((prev) => ({
      ...prev,
      theme: { ...prev.theme, ...partial },
    }));
  }, []);

  const setFullTheme = useCallback((theme: ThemeConfig) => {
    setSiteData((prev) => ({ ...prev, theme }));
  }, []);

  const updateContent = useCallback((partial: Partial<SiteContent>) => {
    setSiteData((prev) => ({
      ...prev,
      content: { ...prev.content, ...partial },
    }));
  }, []);

  const updateSpace = useCallback((spaceId: string, partial: Partial<SpaceZone>) => {
    setSiteData((prev) => ({
      ...prev,
      spaces: prev.spaces.map((s) => (s.id === spaceId ? { ...s, ...partial } : s)),
    }));
  }, []);

  const createPost = useCallback((post: Omit<PostItem, 'id'>) => {
    const newPost: PostItem = {
      ...post,
      id: `post-${Date.now()}`,
    };
    setSiteData((prev) => ({
      ...prev,
      posts: [newPost, ...prev.posts],
    }));
    return newPost;
  }, []);

  const updatePost = useCallback((postId: string, partial: Partial<PostItem>) => {
    setSiteData((prev) => ({
      ...prev,
      posts: prev.posts.map((p) => (p.id === postId ? { ...p, ...partial } : p)),
    }));
  }, []);

  const deletePost = useCallback((postId: string) => {
    setSiteData((prev) => ({
      ...prev,
      posts: prev.posts.filter((p) => p.id !== postId),
    }));
  }, []);

  const updateSeo = useCallback((partial: Partial<SeoConfig>) => {
    setSiteData((prev) => ({
      ...prev,
      seo: { ...prev.seo, ...partial },
    }));
  }, []);

  const addInquiry = useCallback((inquiry: Omit<ReservationInquiry, 'id' | 'createdAt'>) => {
    const record: ReservationInquiry = {
      ...inquiry,
      id: `inq-${Date.now()}`,
      createdAt: new Date().toISOString().slice(0, 10),
    };
    setSiteData((prev) => ({
      ...prev,
      inquiries: [record, ...prev.inquiries],
    }));
    return record;
  }, []);

  const importSiteData = useCallback((incoming: AppSiteData) => {
    setSiteData(incoming);
  }, []);

  const resetToDefault = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setSiteData(DEFAULT_SITE_DATA);
  }, []);

  return {
    siteData,
    updateTheme,
    setFullTheme,
    updateContent,
    updateSpace,
    createPost,
    updatePost,
    deletePost,
    updateSeo,
    addInquiry,
    importSiteData,
    resetToDefault,
  };
}
