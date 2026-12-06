import { Check, Copy, PenLine, Search, Share2, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import { PostCategory, PostItem } from '../types/site';
import { ImageWithFallback } from './ImageWithFallback';

interface PostsSectionProps {
  posts: PostItem[];
  brandName: string;
  onOpenNewPost: () => void;
  onEditPost: (post: PostItem) => void;
}

const CATEGORIES: ('전체' | PostCategory)[] = [
  '전체',
  '파티 후기',
  '공간 스타일링',
  '이벤트·프로모션',
  '이용 안내',
];

export function PostsSection({ posts, brandName, onOpenNewPost, onEditPost }: PostsSectionProps) {
  const [activeCategory, setActiveCategory] = useState<'전체' | PostCategory>('전체');
  const [searchQuery, setSearchQuery] = useState('');
  const [readingPost, setReadingPost] = useState<PostItem | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const publishedPosts = useMemo(() => {
    return posts.filter((p) => {
      if (!p.published) return false;
      const matchesCat = activeCategory === '전체' || p.category === activeCategory;
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return matchesCat && matchesSearch;
    });
  }, [posts, activeCategory, searchQuery]);

  const leadPost = publishedPosts.find((p) => p.featured) ?? publishedPosts[0] ?? null;
  const secondaryPosts = publishedPosts.filter((p) => p.id !== leadPost?.id);

  const handleCopyShareLink = async (post: PostItem) => {
    const shareUrl = `${window.location.origin}${window.location.pathname}#story-${post.id}`;
    const shareText = `[${brandName}] ${post.title}\n${shareUrl}`;
    try {
      await navigator.clipboard.writeText(shareText);
      setCopiedId(post.id);
      setTimeout(() => setCopiedId(null), 2000);
    } catch {
      setCopiedId(post.id);
      setTimeout(() => setCopiedId(null), 2000);
    }
  };

  const getExternalShareLinks = (post: PostItem) => {
    const url = encodeURIComponent(`${window.location.origin}${window.location.pathname}#story-${post.id}`);
    const text = encodeURIComponent(`${brandName} - ${post.title}`);
    return {
      x: `https://twitter.com/intent/tweet?text=${text}&url=${url}`,
      facebook: `https://www.facebook.com/sharer/sharer.php?u=${url}`,
    };
  };

  return (
    <section id="stories" className="py-14 sm:py-20 border-b" style={{ borderColor: 'var(--dg-border)' }}>
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="space-y-2">
            <p className="text-xs font-medium tracking-wider" style={{ color: 'var(--dg-accent)' }}>
              파티 스토리 & 매거진
            </p>
            <h2
              className="font-display text-2xl sm:text-3xl font-semibold"
              style={{ color: 'var(--dg-text)', textWrap: 'balance' }}
            >
              데일리가든에 기록된 순간들
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {/* Search Box */}
            <div
              className="flex items-center gap-2 px-3.5 py-2 border"
              style={{
                backgroundColor: 'var(--dg-card)',
                borderColor: 'var(--dg-border)',
                borderRadius: 'var(--dg-radius)',
              }}
            >
              <Search className="w-4 h-4 shrink-0" style={{ color: 'var(--dg-muted)' }} />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="게시글·태그 검색"
                aria-label="게시글 검색"
                className="bg-transparent text-sm focus:outline-none w-36 sm:w-44"
                style={{ color: 'var(--dg-text)' }}
              />
            </div>

            <button
              type="button"
              onClick={onOpenNewPost}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors duration-150"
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
              <PenLine className="w-4 h-4" />
              <span>새 게시글 작성</span>
            </button>
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto pb-1"
          role="tablist"
          aria-label="게시글 카테고리"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className="px-4 py-2 text-sm font-medium whitespace-nowrap shrink-0 border transition-colors duration-150"
                style={{
                  backgroundColor: active ? 'var(--dg-accent-soft)' : 'var(--dg-card)',
                  borderColor: active ? 'var(--dg-accent)' : 'var(--dg-border)',
                  color: active ? 'var(--dg-accent)' : 'var(--dg-muted)',
                  borderRadius: 'var(--dg-radius)',
                }}
              >
                {category}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {publishedPosts.length === 0 ? (
          <div
            className="border p-12 text-center space-y-4"
            style={{
              backgroundColor: 'var(--dg-surface)',
              borderColor: 'var(--dg-border)',
              borderRadius: 'var(--dg-radius)',
            }}
          >
            <p className="font-display text-lg font-medium" style={{ color: 'var(--dg-text)' }}>
              조건에 맞는 게시글이 없습니다.
            </p>
            <p className="text-sm" style={{ color: 'var(--dg-muted)' }}>
              검색어를 지우거나 새로운 파티 스토리를 직접 작성해 보세요.
            </p>
            <button
              type="button"
              onClick={() => {
                setActiveCategory('전체');
                setSearchQuery('');
              }}
              className="px-4 py-2 text-sm font-medium border"
              style={{
                borderColor: 'var(--dg-border)',
                backgroundColor: 'var(--dg-card)',
                color: 'var(--dg-text)',
                borderRadius: 'var(--dg-radius)',
              }}
            >
              전체 게시글 보기
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {/* Tier 1: Lead Featured Story */}
            {leadPost && (
              <article
                id={`story-${leadPost.id}`}
                className="grid grid-cols-1 lg:grid-cols-12 border overflow-hidden items-stretch"
                style={{
                  backgroundColor: 'var(--dg-card)',
                  borderColor: 'var(--dg-border)',
                  borderRadius: 'var(--dg-radius)',
                }}
              >
                <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto lg:min-h-[340px]">
                  <ImageWithFallback
                    src={leadPost.coverImage}
                    alt={leadPost.title}
                    title={leadPost.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div className="lg:col-span-6 p-6 sm:p-9 flex flex-col justify-between gap-6">
                  <div className="space-y-4">
                    {/* Zero-pill unboxed metadata */}
                    <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--dg-muted)' }}>
                      <span className="font-medium" style={{ color: 'var(--dg-accent)' }}>
                        {leadPost.category}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className="tabular-nums">{leadPost.publishedAt}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadPost.readTime}</span>
                      <span aria-hidden="true">·</span>
                      <span>{leadPost.author}</span>
                    </div>

                    <h3
                      className="font-display text-xl sm:text-2xl font-semibold leading-snug"
                      style={{ color: 'var(--dg-text)', textWrap: 'balance' }}
                    >
                      <button
                        type="button"
                        onClick={() => setReadingPost(leadPost)}
                        className="text-left hover:underline underline-offset-4"
                      >
                        {leadPost.title}
                      </button>
                    </h3>

                    <p className="text-sm sm:text-[15px] leading-relaxed" style={{ color: 'var(--dg-muted)' }}>
                      {leadPost.summary}
                    </p>

                    {leadPost.tags.length > 0 && (
                      <p className="text-xs" style={{ color: 'var(--dg-muted)' }}>
                        {leadPost.tags.map((t) => `#${t}`).join(' · ')}
                      </p>
                    )}
                  </div>

                  <div
                    className="pt-4 border-t flex flex-wrap items-center justify-between gap-3"
                    style={{ borderColor: 'var(--dg-border)' }}
                  >
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setReadingPost(leadPost)}
                        className="px-4 py-2 text-sm font-medium text-white whitespace-nowrap shrink-0 transition-colors"
                        style={{
                          backgroundColor: 'var(--dg-accent)',
                          borderRadius: 'var(--dg-radius)',
                        }}
                      >
                        전문 읽기
                      </button>
                      <button
                        type="button"
                        onClick={() => onEditPost(leadPost)}
                        className="px-3.5 py-2 text-xs font-medium border whitespace-nowrap shrink-0"
                        style={{
                          borderColor: 'var(--dg-border)',
                          color: 'var(--dg-text)',
                          borderRadius: 'var(--dg-radius)',
                        }}
                      >
                        글 수정
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopyShareLink(leadPost)}
                      className="inline-flex items-center gap-1.5 text-xs font-medium py-1.5 px-2.5"
                      style={{ color: 'var(--dg-muted)' }}
                    >
                      {copiedId === leadPost.id ? (
                        <>
                          <Check className="w-3.5 h-3.5" style={{ color: 'var(--dg-accent)' }} />
                          <span style={{ color: 'var(--dg-accent)' }}>공유 링크 복사됨</span>
                        </>
                      ) : (
                        <>
                          <Share2 className="w-3.5 h-3.5" />
                          <span>공유하기</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            )}

            {/* Tier 2: Secondary Story Grid */}
            {secondaryPosts.length > 0 && (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6 sm:gap-8">
                {secondaryPosts.map((post) => (
                  <article
                    key={post.id}
                    id={`story-${post.id}`}
                    className="border overflow-hidden flex flex-col justify-between"
                    style={{
                      backgroundColor: 'var(--dg-card)',
                      borderColor: 'var(--dg-border)',
                      borderRadius: 'var(--dg-radius)',
                    }}
                  >
                    <div>
                      <button
                        type="button"
                        onClick={() => setReadingPost(post)}
                        className="block w-full aspect-[16/10] overflow-hidden text-left"
                      >
                        <ImageWithFallback
                          src={post.coverImage}
                          alt={post.title}
                          title={post.title}
                          className="w-full h-full object-cover transition-transform duration-300 hover:scale-[1.02]"
                        />
                      </button>

                      <div className="p-6 space-y-3">
                        <div className="flex flex-wrap items-center gap-2 text-xs" style={{ color: 'var(--dg-muted)' }}>
                          <span className="font-medium" style={{ color: 'var(--dg-accent)' }}>
                            {post.category}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span className="tabular-nums">{post.publishedAt}</span>
                          <span aria-hidden="true">·</span>
                          <span>{post.readTime}</span>
                        </div>

                        <h3
                          className="font-display text-lg sm:text-xl font-semibold leading-snug"
                          style={{ color: 'var(--dg-text)' }}
                        >
                          <button
                            type="button"
                            onClick={() => setReadingPost(post)}
                            className="text-left hover:underline underline-offset-4"
                          >
                            {post.title}
                          </button>
                        </h3>

                        <p className="text-sm leading-relaxed line-clamp-2" style={{ color: 'var(--dg-muted)' }}>
                          {post.summary}
                        </p>
                      </div>
                    </div>

                    <div
                      className="px-6 py-4 border-t flex items-center justify-between gap-3"
                      style={{ borderColor: 'var(--dg-border)' }}
                    >
                      <div className="flex items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setReadingPost(post)}
                          className="text-xs font-semibold hover:underline underline-offset-4"
                          style={{ color: 'var(--dg-accent)' }}
                        >
                          자세히 보기
                        </button>
                        <span aria-hidden="true" className="text-xs" style={{ color: 'var(--dg-border)' }}>
                          |
                        </span>
                        <button
                          type="button"
                          onClick={() => onEditPost(post)}
                          className="text-xs font-medium hover:underline underline-offset-4"
                          style={{ color: 'var(--dg-muted)' }}
                        >
                          수정
                        </button>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleCopyShareLink(post)}
                        className="inline-flex items-center gap-1 text-xs"
                        style={{ color: 'var(--dg-muted)' }}
                        aria-label={`${post.title} 링크 복사`}
                      >
                        {copiedId === post.id ? (
                          <span style={{ color: 'var(--dg-accent)' }}>복사됨</span>
                        ) : (
                          <>
                            <Copy className="w-3.5 h-3.5" />
                            <span>링크 복사</span>
                          </>
                        )}
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Article Reading Modal */}
      {readingPost && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/55 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-post-title"
          onClick={() => setReadingPost(null)}
        >
          <div
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto border"
            style={{
              backgroundColor: 'var(--dg-bg)',
              borderColor: 'var(--dg-border)',
              borderRadius: 'var(--dg-radius)',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div
              className="sticky top-0 z-10 flex items-center justify-between px-6 py-4 border-b"
              style={{
                backgroundColor: 'var(--dg-bg)',
                borderColor: 'var(--dg-border)',
              }}
            >
              <div className="flex items-center gap-2 text-xs" style={{ color: 'var(--dg-muted)' }}>
                <span className="font-medium" style={{ color: 'var(--dg-accent)' }}>
                  {readingPost.category}
                </span>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums">{readingPost.publishedAt}</span>
              </div>
              <button
                type="button"
                onClick={() => setReadingPost(null)}
                className="w-9 h-9 inline-flex items-center justify-center border"
                style={{
                  borderColor: 'var(--dg-border)',
                  color: 'var(--dg-text)',
                  borderRadius: 'var(--dg-radius)',
                }}
                aria-label="글 닫기"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="p-6 sm:p-9 space-y-6">
              <div className="space-y-3">
                <h3
                  id="modal-post-title"
                  className="font-display text-2xl sm:text-3xl font-semibold leading-snug"
                  style={{ color: 'var(--dg-text)', textWrap: 'balance' }}
                >
                  {readingPost.title}
                </h3>
                <p className="text-xs sm:text-sm" style={{ color: 'var(--dg-muted)' }}>
                  작성: {readingPost.author} · {readingPost.readTime}
                </p>
              </div>

              <div
                className="aspect-[16/9] overflow-hidden border"
                style={{ borderColor: 'var(--dg-border)', borderRadius: 'var(--dg-radius)' }}
              >
                <ImageWithFallback
                  src={readingPost.coverImage}
                  alt={readingPost.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div
                className="space-y-4 text-[15px] sm:text-base leading-[1.85] whitespace-pre-line max-w-prose"
                style={{ color: 'var(--dg-text)' }}
              >
                {readingPost.content}
              </div>

              {readingPost.tags.length > 0 && (
                <p className="pt-4 border-t text-xs" style={{ borderColor: 'var(--dg-border)', color: 'var(--dg-muted)' }}>
                  태그: {readingPost.tags.map((t) => `#${t}`).join(' · ')}
                </p>
              )}

              {/* Social Share Bar */}
              <div
                className="p-4 border flex flex-wrap items-center justify-between gap-4"
                style={{
                  backgroundColor: 'var(--dg-surface)',
                  borderColor: 'var(--dg-border)',
                  borderRadius: 'var(--dg-radius)',
                }}
              >
                <span className="text-xs font-medium" style={{ color: 'var(--dg-text)' }}>
                  소셜 미디어로 스토리 공유하기
                </span>
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyShareLink(readingPost)}
                    className="px-3 py-1.5 text-xs font-medium border"
                    style={{
                      backgroundColor: 'var(--dg-card)',
                      borderColor: 'var(--dg-border)',
                      color: 'var(--dg-text)',
                      borderRadius: 'var(--dg-radius)',
                    }}
                  >
                    {copiedId === readingPost.id ? '링크 복사 완료' : '링크 복사'}
                  </button>
                  <a
                    href={getExternalShareLinks(readingPost).x}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 text-xs font-medium border"
                    style={{
                      backgroundColor: 'var(--dg-card)',
                      borderColor: 'var(--dg-border)',
                      color: 'var(--dg-text)',
                      borderRadius: 'var(--dg-radius)',
                    }}
                  >
                    X (트위터)
                  </a>
                  <a
                    href={getExternalShareLinks(readingPost).facebook}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-1.5 text-xs font-medium border"
                    style={{
                      backgroundColor: 'var(--dg-card)',
                      borderColor: 'var(--dg-border)',
                      color: 'var(--dg-text)',
                      borderRadius: 'var(--dg-radius)',
                    }}
                  >
                    페이스북
                  </a>
                  <button
                    type="button"
                    onClick={() => {
                      const target = readingPost;
                      setReadingPost(null);
                      onEditPost(target);
                    }}
                    className="px-3 py-1.5 text-xs font-medium text-white"
                    style={{
                      backgroundColor: 'var(--dg-accent)',
                      borderRadius: 'var(--dg-radius)',
                    }}
                  >
                    이 글 편집
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
