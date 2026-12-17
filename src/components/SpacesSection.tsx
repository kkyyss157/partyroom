import { Check, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { SiteContent, SpaceZone } from '../types/site';
import { ImageWithFallback } from './ImageWithFallback';

interface SpacesSectionProps {
  content: SiteContent;
  spaces: SpaceZone[];
  onSelectSpaceForBooking: (spaceId: string) => void;
}

export function SpacesSection({ content, spaces, onSelectSpaceForBooking }: SpacesSectionProps) {
  const [selectedSpaceId, setSelectedSpaceId] = useState<string>(spaces[0]?.id ?? '');
  const activeSpace = spaces.find((s) => s.id === selectedSpaceId) ?? spaces[0];

  return (
    <>
      {/* Brand Philosophy / About Section */}
      <section id="about" className="dg-section-pad border-b" style={{ borderColor: 'var(--dg-border)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
            <div className="lg:col-span-5 space-y-3">
              <p className="text-xs font-medium tracking-wider" style={{ color: 'var(--dg-accent)' }}>
                {content.aboutKicker}
              </p>
              <h2
                className="font-display dg-section-title font-semibold whitespace-pre-line break-keep"
                style={{ color: 'var(--dg-text)', wordBreak: 'keep-all' }}
              >
                {content.aboutTitle}
              </h2>
            </div>

            <div className="lg:col-span-7 space-y-5 max-w-prose">
              <p
                className="text-lg font-medium leading-relaxed whitespace-pre-line break-keep"
                style={{ color: 'var(--dg-text)', wordBreak: 'keep-all' }}
              >
                {content.aboutLead}
              </p>
              <p
                className="dg-body-text whitespace-pre-line break-keep"
                style={{ color: 'var(--dg-muted)', wordBreak: 'keep-all' }}
              >
                {content.aboutBody}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Curated Spaces Section */}
      <section id="spaces" className="dg-section-pad border-b" style={{ borderColor: 'var(--dg-border)' }}>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-wider" style={{ color: 'var(--dg-accent)' }}>
                공간 큐레이션
              </p>
              <h2
                className="font-display dg-section-title font-semibold"
                style={{ color: 'var(--dg-text)', textWrap: 'balance' }}
              >
                세 가지 무드의 프라이빗 존
              </h2>
            </div>

            {/* Interactive Zone Switcher */}
            <div
              className="inline-flex flex-wrap items-center gap-1 p-1 border self-start sm:self-auto"
              style={{
                backgroundColor: 'var(--dg-surface)',
                borderColor: 'var(--dg-border)',
                borderRadius: 'var(--dg-radius)',
              }}
              role="tablist"
              aria-label="공간 선택"
            >
              {spaces.map((space) => {
                const isActive = activeSpace?.id === space.id;
                return (
                  <button
                    key={space.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setSelectedSpaceId(space.id)}
                    className="px-3.5 py-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150"
                    style={{
                      backgroundColor: isActive ? 'var(--dg-card)' : 'transparent',
                      color: isActive ? 'var(--dg-accent)' : 'var(--dg-muted)',
                      borderRadius: 'calc(var(--dg-radius) - 2px)',
                      boxShadow: isActive ? '0 1px 2px rgba(0,0,0,0.06)' : 'none',
                    }}
                  >
                    {space.indexLabel}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Space Spotlight (2-column balanced layout) */}
          {activeSpace && (
            <div
              className="grid grid-cols-1 lg:grid-cols-12 border overflow-hidden items-stretch"
              style={{
                backgroundColor: 'var(--dg-card)',
                borderColor: 'var(--dg-border)',
                borderRadius: 'var(--dg-radius)',
              }}
            >
              <div className="lg:col-span-7 aspect-[4/3] lg:aspect-auto lg:min-h-[420px] relative">
                <ImageWithFallback
                  src={activeSpace.image}
                  alt={activeSpace.imageAlt || activeSpace.name}
                  title={activeSpace.name}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="lg:col-span-5 p-6 sm:p-9 flex flex-col justify-between gap-6">
                <div className="space-y-5">
                  <div className="space-y-2">
                    <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--dg-muted)' }}>
                      <span className="font-medium" style={{ color: 'var(--dg-accent)' }}>
                        {activeSpace.indexLabel}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{activeSpace.area}</span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{activeSpace.capacity}</span>
                    </div>
                    <h3
                      className="font-display text-xl sm:text-2xl font-semibold"
                      style={{ color: 'var(--dg-text)' }}
                    >
                      {activeSpace.name}
                    </h3>
                    <p className="text-sm font-medium" style={{ color: 'var(--dg-muted)' }}>
                      {activeSpace.subtitle}
                    </p>
                  </div>

                  <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--dg-muted)' }}>
                    {activeSpace.description}
                  </p>

                  <div className="pt-2 border-t space-y-2.5" style={{ borderColor: 'var(--dg-border)' }}>
                    <p className="text-xs font-medium" style={{ color: 'var(--dg-text)' }}>
                      기본 포함 시설 및 어메니티
                    </p>
                    <ul className="space-y-2">
                      {activeSpace.amenities.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2.5 text-sm"
                          style={{ color: 'var(--dg-muted)' }}
                        >
                          <Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: 'var(--dg-accent)' }} />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div
                  className="pt-5 border-t flex flex-wrap items-center justify-between gap-4"
                  style={{ borderColor: 'var(--dg-border)' }}
                >
                  <div>
                    <p className="text-xs" style={{ color: 'var(--dg-muted)' }}>
                      패키지 기준 요금 ({activeSpace.minimumHours}시간 기준)
                    </p>
                    <p className="text-lg font-semibold tabular-nums" style={{ color: 'var(--dg-text)' }}>
                      {activeSpace.hourlyPrice.toLocaleString('ko-KR')}원~
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onSelectSpaceForBooking(activeSpace.id)}
                    className="inline-flex items-center gap-1.5 px-5 py-2.5 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150"
                    style={{
                      backgroundColor: 'var(--dg-accent)',
                      borderRadius: 'var(--dg-radius)',
                    }}
                    onMouseEnter={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--dg-accent-hover)';
                    }}
                    onMouseLeave={(e) => {
                      e.currentTarget.style.backgroundColor = 'var(--dg-accent)';
                    }}
                  >
                    <span>이 공간 예약 문의</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Secondary Space Preview Cards (Quick Switch) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {spaces.map((space) => {
              const isSelected = activeSpace?.id === space.id;
              return (
                <button
                  key={space.id}
                  type="button"
                  onClick={() => setSelectedSpaceId(space.id)}
                  className="text-left border dg-card-pad transition-colors duration-150 space-y-2"
                  style={{
                    backgroundColor: isSelected ? 'var(--dg-surface)' : 'var(--dg-card)',
                    borderColor: isSelected ? 'var(--dg-accent)' : 'var(--dg-border)',
                    borderRadius: 'var(--dg-radius)',
                  }}
                >
                  <div className="flex items-center justify-between gap-2 text-xs" style={{ color: 'var(--dg-muted)' }}>
                    <span className="font-medium" style={{ color: isSelected ? 'var(--dg-accent)' : 'var(--dg-muted)' }}>
                      {space.indexLabel}
                    </span>
                    <span className="tabular-nums">{space.hourlyPrice.toLocaleString('ko-KR')}원~</span>
                  </div>
                  <p className="font-display text-base font-semibold" style={{ color: 'var(--dg-text)' }}>
                    {space.name}
                  </p>
                  <p className="text-xs leading-relaxed break-keep" style={{ color: 'var(--dg-muted)' }}>
                    {space.capacity} · {space.area}
                  </p>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </>
  );
}
