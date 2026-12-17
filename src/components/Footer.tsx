import { SiteContent } from '../types/site';

interface FooterProps {
  content: SiteContent;
  onOpenStudio: (tab: 'posts' | 'content' | 'theme' | 'seo') => void;
}

export function Footer({ content, onOpenStudio }: FooterProps) {
  return (
    <footer
      className="border-t py-12 pb-24 sm:pb-14"
      style={{
        backgroundColor: 'var(--dg-surface)',
        borderColor: 'var(--dg-border)',
      }}
    >
      <div className="max-w-7xl mx-auto px-5 sm:px-8 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-1.5 min-w-0">
          <p className="font-display text-lg font-semibold" style={{ color: 'var(--dg-text)' }}>
            {content.brandName}
          </p>
          <p className="text-xs leading-relaxed break-keep xl:whitespace-nowrap" style={{ color: 'var(--dg-muted)' }}>
            {content.address} · 대표전화 {content.phone} · {content.email}
          </p>
          <p className="text-xs leading-relaxed break-keep xl:whitespace-nowrap" style={{ color: 'var(--dg-muted)' }}>
            {content.footerNote}
          </p>
          <p className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-0.5 text-xs leading-relaxed" style={{ color: 'var(--dg-muted)' }}>
            <span>상호명 : 데일리가든</span>
            <span>대표자 : 서애영</span>
            <span className="tabular-nums">사업자 번호 : 754-23-01522</span>
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-5 text-xs font-medium shrink-0" style={{ color: 'var(--dg-muted)' }}>
          <a href="#about" className="hover:underline underline-offset-4">
            공간 철학
          </a>
          <a href="#spaces" className="hover:underline underline-offset-4">
            공간 안내
          </a>
          <a href="#stories" className="hover:underline underline-offset-4">
            파티 스토리
          </a>
          <a href="#booking" className="hover:underline underline-offset-4">
            예약 문의
          </a>
          <button
            type="button"
            onClick={() => onOpenStudio('seo')}
            className="hover:underline underline-offset-4"
            style={{ color: 'var(--dg-accent)' }}
          >
            SEO·사이트 관리 스튜디오
          </button>
        </div>
      </div>
    </footer>
  );
}
