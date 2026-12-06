import { ArrowDownRight, Palette, PenLine } from 'lucide-react';
import { SiteContent } from '../types/site';
import { ImageWithFallback } from './ImageWithFallback';

interface HeroSectionProps {
  content: SiteContent;
  onOpenStudio: (tab: 'posts' | 'content' | 'theme' | 'seo') => void;
}

export function HeroSection({ content, onOpenStudio }: HeroSectionProps) {
  return (
    <section id="top" className="pt-8 pb-12 sm:pt-12 sm:pb-16">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        {/* Editorial Hero Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-end mb-8 sm:mb-10">
          <div className="lg:col-span-7 space-y-4">
            <p
              className="text-xs sm:text-sm font-medium tracking-wider"
              style={{ color: 'var(--dg-accent)' }}
            >
              {content.heroKicker}
            </p>
            <h1
              className="font-display font-semibold tracking-tight leading-[1.2] break-keep"
              style={{
                fontSize: '54.9231px',
                fontFamily: "'Noto Serif KR'",
                color: 'var(--dg-text)',
                textWrap: 'balance',
                wordBreak: 'keep-all',
              }}
            >
              {content.heroTitle}
            </h1>
          </div>

          <div className="lg:col-span-5 space-y-6">
            <p
              className="text-base sm:text-[17px] leading-relaxed"
              style={{ color: 'var(--dg-muted)' }}
            >
              {content.heroSubtitle}
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a
                href="#booking"
                className="inline-flex items-center gap-2 px-6 py-3.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2"
                style={{
                  backgroundColor: 'var(--dg-accent)',
                  borderRadius: 'var(--dg-radius)',
                  outlineColor: 'var(--dg-accent)',
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--dg-accent-hover)';
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.backgroundColor = 'var(--dg-accent)';
                }}
              >
                <span>{content.heroCtaLabel}</span>
                <ArrowDownRight className="w-4 h-4" />
              </a>

              <a
                href="#spaces"
                className="inline-flex items-center px-5 py-3.5 text-sm font-medium border whitespace-nowrap shrink-0 transition-colors duration-150"
                style={{
                  color: 'var(--dg-text)',
                  borderColor: 'var(--dg-border)',
                  backgroundColor: 'var(--dg-card)',
                  borderRadius: 'var(--dg-radius)',
                }}
              >
                공간 둘러보기
              </a>
            </div>
          </div>
        </div>

        {/* Dominant 16:9 Architectural Focal Image */}
        <figure className="space-y-3">
          <div
            className="relative overflow-hidden border aspect-[16/9] w-full"
            style={{
              borderColor: 'var(--dg-border)',
              borderRadius: 'var(--dg-radius)',
              backgroundColor: 'var(--dg-surface)',
            }}
          >
            <ImageWithFallback
              src={content.heroImage}
              alt={content.heroImageCaption || content.brandName}
              title={content.brandName}
              className="w-full h-full object-cover brightness-[1.28] contrast-[1.03]"
            />
          </div>
          <figcaption
            className="flex flex-wrap items-center justify-between gap-4 text-xs sm:text-sm"
            style={{ color: 'var(--dg-muted)' }}
          >
            <span>{content.heroImageCaption}</span>

            {/* Workspace Studio Quick Triggers placed cleanly below fold/hero image */}
            <div className="flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onOpenStudio('posts')}
                className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                style={{ color: 'var(--dg-accent)' }}
              >
                <PenLine className="w-3.5 h-3.5" />
                <span>새 게시글 작성·관리</span>
              </button>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={() => onOpenStudio('theme')}
                className="inline-flex items-center gap-1.5 font-medium underline-offset-4 hover:underline whitespace-nowrap shrink-0"
                style={{ color: 'var(--dg-accent)' }}
              >
                <Palette className="w-3.5 h-3.5" />
                <span>테마·폰트·SEO 커스터마이징</span>
              </button>
            </div>
          </figcaption>
        </figure>

        {/* Full-Width 4-Column Operational Summary Strip */}
        <div
          className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-y divide-y sm:divide-y-0 sm:divide-x"
          style={{
            borderColor: 'var(--dg-border)',
            backgroundColor: 'var(--dg-surface)',
            borderRadius: 'var(--dg-radius)',
          }}
        >
          <div className="p-5 sm:p-6 space-y-1" style={{ borderColor: 'var(--dg-border)' }}>
            <p className="text-xs" style={{ color: 'var(--dg-muted)' }}>
              수용 인원
            </p>
            <p className="text-sm sm:text-base font-semibold tabular-nums" style={{ color: 'var(--dg-text)' }}>
              {content.capacitySummary}
            </p>
          </div>
          <div className="p-5 sm:p-6 space-y-1" style={{ borderColor: 'var(--dg-border)' }}>
            <p className="text-xs" style={{ color: 'var(--dg-muted)' }}>
              대관 기준
            </p>
            <p className="text-sm sm:text-base font-semibold tabular-nums" style={{ color: 'var(--dg-text)' }}>
              {content.priceSummary}
            </p>
          </div>
          <div className="p-5 sm:p-6 space-y-1" style={{ borderColor: 'var(--dg-border)' }}>
            <p className="text-xs" style={{ color: 'var(--dg-muted)' }}>
              운영 시간
            </p>
            <p className="text-sm sm:text-base font-semibold tabular-nums" style={{ color: 'var(--dg-text)' }}>
              {content.hoursSummary}
            </p>
          </div>
          <div className="p-5 sm:p-6 space-y-1" style={{ borderColor: 'var(--dg-border)' }}>
            <p className="text-xs" style={{ color: 'var(--dg-muted)' }}>
              위치 안내
            </p>
            <p className="text-sm sm:text-base font-semibold" style={{ color: 'var(--dg-text)' }}>
              {content.locationSummary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
