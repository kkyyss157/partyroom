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
              className="font-display dg-hero-title font-semibold tracking-tight whitespace-pre-line break-keep"
              style={{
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
              className="dg-body-text whitespace-pre-line break-keep"
              style={{ color: 'var(--dg-muted)', wordBreak: 'keep-all' }}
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
            className="flex flex-wrap items-start justify-between gap-4 text-xs sm:text-sm"
            style={{ color: 'var(--dg-muted)' }}
          >
            <div className="space-y-0.5">
              <p>{content.heroImageCaption}</p>
              <p className="text-[11px] opacity-75">
                ※ 위 이미지는 연출된 예시 이미지로 실제 공간과 다를 수 있으며, 실제 사진은 아래 공간 안내 및 갤러리에서 확인하실 수 있습니다.
              </p>
            </div>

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
                <span>글자 크기·줄간격·테마 설정</span>
              </button>
            </div>
          </figcaption>
        </figure>

        {/* Full-Width 4-Column Operational Summary Strip */}
        <div
          className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-y"
          style={{
            borderColor: 'var(--dg-border)',
            backgroundColor: 'var(--dg-surface)',
            borderRadius: 'var(--dg-radius)',
          }}
        >
          <div className="px-2.5 py-4 sm:px-5 sm:py-5 xl:p-6 space-y-1 border-b border-r lg:border-b-0 min-w-0" style={{ borderColor: 'var(--dg-border)' }}>
            <p className="text-xs" style={{ color: 'var(--dg-muted)' }}>
              수용 인원
            </p>
            <p
              className="text-[clamp(11px,3vw,13.5px)] sm:text-sm xl:text-base font-semibold tabular-nums whitespace-nowrap tracking-tight sm:tracking-normal"
              style={{ color: 'var(--dg-text)' }}
            >
              {content.capacitySummary}
            </p>
          </div>
          <div className="px-2.5 py-4 sm:px-5 sm:py-5 xl:p-6 space-y-1 border-b lg:border-b-0 lg:border-r min-w-0" style={{ borderColor: 'var(--dg-border)' }}>
            <p className="text-xs" style={{ color: 'var(--dg-muted)' }}>
              대관 기준
            </p>
            <p
              className="text-[clamp(11px,3vw,13.5px)] sm:text-sm xl:text-base font-semibold tabular-nums whitespace-nowrap tracking-tight sm:tracking-normal"
              style={{ color: 'var(--dg-text)' }}
            >
              {content.priceSummary}
            </p>
          </div>
          <div className="px-2.5 py-4 sm:px-5 sm:py-5 xl:p-6 space-y-1 border-r min-w-0" style={{ borderColor: 'var(--dg-border)' }}>
            <p className="text-xs" style={{ color: 'var(--dg-muted)' }}>
              운영 시간
            </p>
            <p
              className="text-[clamp(11px,3vw,13.5px)] sm:text-sm xl:text-base font-semibold tabular-nums whitespace-nowrap tracking-tight sm:tracking-normal"
              style={{ color: 'var(--dg-text)' }}
            >
              {content.hoursSummary}
            </p>
          </div>
          <div className="px-2.5 py-4 sm:px-5 sm:py-5 xl:p-6 space-y-1 min-w-0" style={{ borderColor: 'var(--dg-border)' }}>
            <p className="text-xs" style={{ color: 'var(--dg-muted)' }}>
              위치 안내
            </p>
            <p
              className="text-[clamp(10.5px,2.85vw,13.5px)] sm:text-sm xl:text-base font-semibold whitespace-nowrap tracking-tight sm:tracking-normal"
              style={{ color: 'var(--dg-text)' }}
            >
              {content.locationSummary}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
