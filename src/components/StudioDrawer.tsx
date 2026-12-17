import {
  Check,
  Copy,
  Download,
  Eye,
  EyeOff,
  FileText,
  Globe,
  Image as ImageIcon,
  Palette,
  PenLine,
  Plus,
  RotateCcw,
  Star,
  Trash2,
  Upload,
  X,
} from 'lucide-react';
import { ChangeEvent, useEffect, useMemo, useState } from 'react';
import {
  BODY_FONT_OPTIONS,
  DISPLAY_FONT_OPTIONS,
  GENERATED_IMAGES,
  IMAGE_PRESET_OPTIONS,
  THEME_PRESETS,
} from '../data/defaultSiteData';
import {
  AppSiteData,
  PostCategory,
  PostItem,
  RadiusStyle,
  SeoConfig,
  SiteContent,
  SpaceZone,
  ThemeConfig,
} from '../types/site';
import { ImageWithFallback } from './ImageWithFallback';

export type StudioTab = 'posts' | 'content' | 'theme' | 'seo';

interface StudioDrawerProps {
  isOpen: boolean;
  activeTab: StudioTab;
  onTabChange: (tab: StudioTab) => void;
  onClose: () => void;
  siteData: AppSiteData;
  editingPostTarget: PostItem | null;
  openPostComposerSignal: number;
  onClearEditingTarget: () => void;
  onCreatePost: (post: Omit<PostItem, 'id'>) => void;
  onUpdatePost: (postId: string, partial: Partial<PostItem>) => void;
  onDeletePost: (postId: string) => void;
  onUpdateContent: (partial: Partial<SiteContent>) => void;
  onUpdateSpace: (spaceId: string, partial: Partial<SpaceZone>) => void;
  onUpdateTheme: (partial: Partial<ThemeConfig>) => void;
  onSetFullTheme: (theme: ThemeConfig) => void;
  onUpdateSeo: (partial: Partial<SeoConfig>) => void;
  onImportSiteData: (data: AppSiteData) => void;
  onResetToDefault: () => void;
}

const POST_CATEGORIES: PostCategory[] = ['파티 후기', '공간 스타일링', '이벤트·프로모션', '이용 안내'];

function handleImageUpload(file: File, onResult: (dataUrl: string) => void) {
  const reader = new FileReader();
  reader.onload = () => {
    if (typeof reader.result === 'string') {
      onResult(reader.result);
    }
  };
  reader.readAsDataURL(file);
}

export function StudioDrawer({
  isOpen,
  activeTab,
  onTabChange,
  onClose,
  siteData,
  editingPostTarget,
  openPostComposerSignal,
  onClearEditingTarget,
  onCreatePost,
  onUpdatePost,
  onDeletePost,
  onUpdateContent,
  onUpdateSpace,
  onUpdateTheme,
  onSetFullTheme,
  onUpdateSeo,
  onImportSiteData,
  onResetToDefault,
}: StudioDrawerProps) {
  // Post Editor Form State
  const [composerMode, setComposerMode] = useState<'list' | 'form'>(editingPostTarget ? 'form' : 'list');
  const [formPostId, setFormPostId] = useState<string | null>(editingPostTarget?.id ?? null);
  const [postTitle, setPostTitle] = useState(editingPostTarget?.title ?? '');
  const [postCategory, setPostCategory] = useState<PostCategory>(editingPostTarget?.category ?? '파티 후기');
  const [postSummary, setPostSummary] = useState(editingPostTarget?.summary ?? '');
  const [postContent, setPostContent] = useState(editingPostTarget?.content ?? '');
  const [postAuthor, setPostAuthor] = useState(editingPostTarget?.author ?? '데일리가든 에디터');
  const [postDate, setPostDate] = useState(editingPostTarget?.publishedAt ?? new Date().toISOString().slice(0, 10));
  const [postReadTime, setPostReadTime] = useState(editingPostTarget?.readTime ?? '3분 읽기');
  const [postImage, setPostImage] = useState(editingPostTarget?.coverImage ?? GENERATED_IMAGES.styling);
  const [postTagsText, setPostTagsText] = useState(editingPostTarget?.tags.join(', ') ?? '동탄파티룸, 데일리가든');
  const [postFeatured, setPostFeatured] = useState(editingPostTarget?.featured ?? false);
  const [postPublished, setPostPublished] = useState(editingPostTarget?.published ?? true);
  const [postError, setPostError] = useState('');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);
  const [copiedJsonLd, setCopiedJsonLd] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [selectedEditSpaceId, setSelectedEditSpaceId] = useState(siteData.spaces[0]?.id ?? '');

  // Sync incoming edit target when opened from a post card
  const syncPostForm = (post: PostItem | null) => {
    if (post) {
      setFormPostId(post.id);
      setPostTitle(post.title);
      setPostCategory(post.category);
      setPostSummary(post.summary);
      setPostContent(post.content);
      setPostAuthor(post.author);
      setPostDate(post.publishedAt);
      setPostReadTime(post.readTime);
      setPostImage(post.coverImage);
      setPostTagsText(post.tags.join(', '));
      setPostFeatured(post.featured);
      setPostPublished(post.published);
      setComposerMode('form');
    } else {
      setFormPostId(null);
      setPostTitle('');
      setPostCategory('파티 후기');
      setPostSummary('');
      setPostContent('');
      setPostAuthor('데일리가든 디렉터');
      setPostDate(new Date().toISOString().slice(0, 10));
      setPostReadTime('3분 읽기');
      setPostImage(GENERATED_IMAGES.styling);
      setPostTagsText('데일리가든, 프라이빗파티');
      setPostFeatured(false);
      setPostPublished(true);
      setComposerMode('form');
    }
    setPostError('');
  };

  useEffect(() => {
    if (editingPostTarget) {
      syncPostForm(editingPostTarget);
    }
  }, [editingPostTarget]);

  useEffect(() => {
    if (openPostComposerSignal > 0) {
      syncPostForm(null);
    }
  }, [openPostComposerSignal]);

  const showToast = (msg: string) => {
    setStatusMessage(msg);
    setTimeout(() => setStatusMessage(''), 2400);
  };

  const handleSavePost = () => {
    if (!postTitle.trim()) {
      setPostError('게시글 제목을 입력해 주세요.');
      return;
    }
    if (!postContent.trim()) {
      setPostError('게시글 본문을 입력해 주세요.');
      return;
    }

    const parsedTags = postTagsText
      .split(',')
      .map((t) => t.trim().replace(/^#/, ''))
      .filter(Boolean);

    const payload: Omit<PostItem, 'id'> = {
      title: postTitle.trim(),
      category: postCategory,
      summary: postSummary.trim() || postContent.trim().slice(0, 90) + '...',
      content: postContent.trim(),
      author: postAuthor.trim() || '데일리가든',
      publishedAt: postDate,
      readTime: postReadTime.trim() || '3분 읽기',
      coverImage: postImage.trim() || GENERATED_IMAGES.styling,
      featured: postFeatured,
      published: postPublished,
      tags: parsedTags,
    };

    if (formPostId) {
      onUpdatePost(formPostId, payload);
      showToast('게시글이 수정되었습니다.');
    } else {
      onCreatePost(payload);
      showToast('새 게시글이 발행되었습니다.');
    }

    onClearEditingTarget();
    setComposerMode('list');
    setFormPostId(null);
  };

  const handleExportConfig = () => {
    const blob = new Blob([JSON.stringify(siteData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `daily-garden-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    showToast('전체 설정 JSON 파일이 다운로드되었습니다.');
  };

  const handleImportConfig = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      try {
        const parsed = JSON.parse(String(reader.result)) as AppSiteData;
        if (parsed && parsed.content && parsed.theme && Array.isArray(parsed.posts)) {
          onImportSiteData(parsed);
          showToast('백업 설정을 불러왔습니다.');
        }
      } catch {
        showToast('올바른 백업 JSON 파일이 아닙니다.');
      }
    };
    reader.readAsText(file);
  };

  const jsonLdString = useMemo(() => {
    const { seo } = siteData;
    return JSON.stringify(
      {
        '@context': 'https://schema.org',
        '@type': 'EventVenue',
        name: seo.siteName,
        description: seo.metaDescription,
        image: seo.ogImage,
        address: {
          '@type': 'PostalAddress',
          streetAddress: seo.streetAddress,
          addressLocality: seo.addressLocality,
          addressRegion: seo.addressRegion,
          addressCountry: 'KR',
        },
        maximumAttendeeCapacity: seo.maxCapacity,
        openingHours: seo.openingHours,
        telephone: seo.telephone,
      },
      null,
      2
    );
  }, [siteData]);

  const activeSpaceForEdit = siteData.spaces.find((s) => s.id === selectedEditSpaceId) ?? siteData.spaces[0];

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/20"
      role="dialog"
      aria-modal="true"
      aria-label="사이트 관리 및 디자인 스튜디오"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl h-full bg-white text-stone-900 border-l border-stone-200 flex flex-col shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Studio Header */}
        <div className="px-6 py-4 border-b border-stone-200 flex items-center justify-between gap-4 bg-stone-50">
          <div>
            <h2 className="text-base font-bold text-stone-900">데일리가든 콘텐츠·디자인 스튜디오</h2>
            <p className="text-xs text-stone-500">수정 사항은 화면에 즉시 반영되며 브라우저에 자동 저장됩니다.</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="w-9 h-9 inline-flex items-center justify-center rounded-md border border-stone-300 text-stone-700 hover:bg-stone-100"
            aria-label="스튜디오 닫기"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Studio Tab Navigation */}
        <div className="px-6 pt-3 border-b border-stone-200 flex items-center gap-1 overflow-x-auto bg-white">
          {[
            { id: 'posts' as const, label: '게시글 관리', icon: FileText },
            { id: 'content' as const, label: '문구·줄바꿈·사진', icon: ImageIcon },
            { id: 'theme' as const, label: '글자·줄·칸·테마', icon: Palette },
            { id: 'seo' as const, label: 'SEO·소셜 도구', icon: Globe },
          ].map((tab) => {
            const Icon = tab.icon;
            const active = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onTabChange(tab.id)}
                className={`inline-flex items-center gap-1.5 px-3.5 py-2.5 text-xs sm:text-sm font-medium border-b-2 whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'border-purple-800 text-purple-900'
                    : 'border-transparent text-stone-500 hover:text-stone-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* Toast Notification */}
        {statusMessage && (
          <div className="mx-6 mt-3 px-4 py-2 text-xs font-medium bg-purple-50 text-purple-900 border border-purple-200 rounded-md flex items-center gap-2">
            <Check className="w-4 h-4 text-purple-700" />
            <span>{statusMessage}</span>
          </div>
        )}

        {/* Scrollable Workspace Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          {/* TAB 1: POSTS CMS */}
          {activeTab === 'posts' && (
            <div className="space-y-5">
              {composerMode === 'list' ? (
                <>
                  <div className="flex items-center justify-between gap-4">
                    <div>
                      <h3 className="text-sm font-bold text-stone-900">
                        전체 게시글 ({siteData.posts.length}건)
                      </h3>
                      <p className="text-xs text-stone-500">
                        파티 후기, 스타일링 팁, 이벤트 공지를 손쉽게 작성·발행하세요.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => syncPostForm(null)}
                      className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-white bg-purple-800 hover:bg-purple-900 rounded-md whitespace-nowrap shrink-0"
                    >
                      <Plus className="w-4 h-4" />
                      <span>새 게시글 작성</span>
                    </button>
                  </div>

                  <div className="space-y-3">
                    {siteData.posts.map((post) => (
                      <div
                        key={post.id}
                        className="p-4 border border-stone-200 rounded-lg bg-stone-50/70 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="flex items-start gap-3 min-w-0">
                          <div className="w-16 h-12 rounded overflow-hidden shrink-0 border border-stone-200">
                            <ImageWithFallback
                              src={post.coverImage}
                              alt={post.title}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          <div className="min-w-0 space-y-1">
                            <p className="text-xs text-stone-500">
                              <span className="font-medium text-purple-800">{post.category}</span> ·{' '}
                              <span className="tabular-nums">{post.publishedAt}</span> ·{' '}
                              <span>{post.published ? '공개중' : '임시저장'}</span>
                            </p>
                            <p className="text-sm font-semibold text-stone-900 break-keep leading-snug">{post.title}</p>
                          </div>
                        </div>

                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() => onUpdatePost(post.id, { featured: !post.featured })}
                            title="대표 스토리 고정"
                            className={`p-2 rounded border text-xs ${
                              post.featured
                                ? 'bg-purple-100 border-purple-300 text-purple-800'
                                : 'bg-white border-stone-200 text-stone-500 hover:text-stone-900'
                            }`}
                          >
                            <Star className="w-3.5 h-3.5" />
                          </button>

                          <button
                            type="button"
                            onClick={() => onUpdatePost(post.id, { published: !post.published })}
                            title={post.published ? '비공개로 전환' : '공개로 전환'}
                            className="p-2 rounded border bg-white border-stone-200 text-stone-600 hover:text-stone-900"
                          >
                            {post.published ? <Eye className="w-3.5 h-3.5" /> : <EyeOff className="w-3.5 h-3.5" />}
                          </button>

                          <button
                            type="button"
                            onClick={() => syncPostForm(post)}
                            className="px-2.5 py-1.5 rounded border bg-white border-stone-200 text-xs font-medium text-stone-700 hover:bg-stone-100 inline-flex items-center gap-1"
                          >
                            <PenLine className="w-3.5 h-3.5" />
                            <span>수정</span>
                          </button>

                          {confirmDeleteId === post.id ? (
                            <button
                              type="button"
                              onClick={() => {
                                onDeletePost(post.id);
                                setConfirmDeleteId(null);
                                showToast('게시글이 삭제되었습니다.');
                              }}
                              className="px-2.5 py-1.5 rounded bg-red-600 text-white text-xs font-medium"
                            >
                              삭제 확인
                            </button>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteId(post.id)}
                              className="p-2 rounded border bg-white border-stone-200 text-stone-500 hover:text-red-600"
                              aria-label="게시글 삭제"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-3 border-b border-stone-200">
                    <h3 className="text-sm font-bold text-stone-900">
                      {formPostId ? '게시글 수정하기' : '새 게시글 작성하기'}
                    </h3>
                    <button
                      type="button"
                      onClick={() => {
                        onClearEditingTarget();
                        setComposerMode('list');
                      }}
                      className="text-xs font-medium text-stone-500 hover:text-stone-900"
                    >
                      목록으로 돌아가기
                    </button>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">제목 *</label>
                    <input
                      type="text"
                      value={postTitle}
                      onChange={(e) => setPostTitle(e.target.value)}
                      placeholder="예: 보라빛 캔들과 함께한 12월 브라이덜 샤워"
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md focus:outline-none focus:border-purple-700"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-stone-700">카테고리</label>
                      <select
                        value={postCategory}
                        onChange={(e) => setPostCategory(e.target.value as PostCategory)}
                        className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                      >
                        {POST_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-stone-700">작성자</label>
                      <input
                        type="text"
                        value={postAuthor}
                        onChange={(e) => setPostAuthor(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-stone-700">발행일</label>
                      <input
                        type="date"
                        value={postDate}
                        onChange={(e) => setPostDate(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md tabular-nums"
                      />
                    </div>
                  </div>

                  {/* Cover Image Picker */}
                  <div className="space-y-2">
                    <label className="block text-xs font-medium text-stone-700">커버 이미지 선택 또는 업로드</label>
                    <div className="flex flex-wrap gap-2">
                      {IMAGE_PRESET_OPTIONS.map((opt) => (
                        <button
                          key={opt.id}
                          type="button"
                          onClick={() => setPostImage(opt.url)}
                          className={`w-16 h-12 rounded overflow-hidden border-2 ${
                            postImage === opt.url ? 'border-purple-700' : 'border-stone-200'
                          }`}
                          title={opt.label}
                        >
                          <img src={opt.url} alt={opt.label} className="w-full h-full object-cover" />
                        </button>
                      ))}
                      <label className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium border border-stone-300 rounded cursor-pointer hover:bg-stone-50">
                        <Upload className="w-3.5 h-3.5" />
                        <span>파일 업로드</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => {
                            const f = e.target.files?.[0];
                            if (f) handleImageUpload(f, setPostImage);
                          }}
                        />
                      </label>
                    </div>
                    <input
                      type="text"
                      value={postImage}
                      onChange={(e) => setPostImage(e.target.value)}
                      placeholder="이미지 URL 직접 입력"
                      className="w-full px-3 py-1.5 text-xs border border-stone-300 rounded-md"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">요약 설명</label>
                    <input
                      type="text"
                      value={postSummary}
                      onChange={(e) => setPostSummary(e.target.value)}
                      placeholder="목록 카드에 노출되는 한 줄 요약 (미입력 시 본문 앞부분 자동 사용)"
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                    />
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">본문 내용 *</label>
                    <textarea
                      rows={6}
                      value={postContent}
                      onChange={(e) => setPostContent(e.target.value)}
                      placeholder="파티의 분위기, 스타일링 디테일, 고객 안내 사항을 자유롭게 작성하세요."
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md leading-relaxed"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-stone-700">태그 (쉼표로 구분)</label>
                      <input
                        type="text"
                        value={postTagsText}
                        onChange={(e) => setPostTagsText(e.target.value)}
                        placeholder="브라이덜샤워, 동탄파티룸"
                        className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-stone-700">예상 읽기 시간</label>
                      <input
                        type="text"
                        value={postReadTime}
                        onChange={(e) => setPostReadTime(e.target.value)}
                        className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                      />
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-6 pt-1">
                    <label className="inline-flex items-center gap-2 text-xs font-medium text-stone-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={postPublished}
                        onChange={(e) => setPostPublished(e.target.checked)}
                        className="accent-purple-800"
                      />
                      <span>웹사이트에 즉시 공개</span>
                    </label>

                    <label className="inline-flex items-center gap-2 text-xs font-medium text-stone-700 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={postFeatured}
                        onChange={(e) => setPostFeatured(e.target.checked)}
                        className="accent-purple-800"
                      />
                      <span>상단 대표 스토리로 고정</span>
                    </label>
                  </div>

                  {postError && (
                    <p className="text-xs text-red-700 bg-red-50 border border-red-200 px-3 py-2 rounded">
                      {postError}
                    </p>
                  )}

                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-200">
                    <button
                      type="button"
                      onClick={() => {
                        onClearEditingTarget();
                        setComposerMode('list');
                      }}
                      className="px-4 py-2 text-xs font-medium border border-stone-300 rounded-md text-stone-700"
                    >
                      취소
                    </button>
                    <button
                      type="button"
                      onClick={handleSavePost}
                      className="px-5 py-2 text-xs font-semibold text-white bg-purple-800 hover:bg-purple-900 rounded-md"
                    >
                      {formPostId ? '수정 저장하기' : '게시글 발행하기'}
                    </button>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* TAB 2: TEXT & IMAGES CUSTOMIZER */}
          {activeTab === 'content' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900 border-b border-stone-200 pb-2">
                  브랜드 & 히어로 섹션 편집
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">웹사이트 이름</label>
                    <input
                      type="text"
                      value={siteData.content.brandName}
                      onChange={(e) => onUpdateContent({ brandName: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">상단 서브 타이틀</label>
                    <input
                      type="text"
                      value={siteData.content.heroKicker}
                      onChange={(e) => onUpdateContent({ heroKicker: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                    />
                  </div>
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-medium text-stone-700">메인 헤드라인</label>
                    <span className="text-[11px] text-stone-400">Enter 키로 원하는 위치 줄바꿈</span>
                  </div>
                  <textarea
                    rows={2}
                    value={siteData.content.heroTitle}
                    onChange={(e) => onUpdateContent({ heroTitle: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md leading-relaxed"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between">
                    <label className="block text-xs font-medium text-stone-700">메인 소개 문구</label>
                    <span className="text-[11px] text-stone-400">Enter 키로 줄바꿈 가능</span>
                  </div>
                  <textarea
                    rows={3}
                    value={siteData.content.heroSubtitle}
                    onChange={(e) => onUpdateContent({ heroSubtitle: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md leading-relaxed"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">CTA 버튼 문구</label>
                    <input
                      type="text"
                      value={siteData.content.heroCtaLabel}
                      onChange={(e) => onUpdateContent({ heroCtaLabel: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">사진 캡션</label>
                    <input
                      type="text"
                      value={siteData.content.heroImageCaption}
                      onChange={(e) => onUpdateContent({ heroImageCaption: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <label className="block text-xs font-medium text-stone-700">메인 히어로 이미지 변경</label>
                  <div className="flex flex-wrap gap-2">
                    {IMAGE_PRESET_OPTIONS.map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onUpdateContent({ heroImage: opt.url })}
                        className={`w-16 h-11 rounded overflow-hidden border-2 ${
                          siteData.content.heroImage === opt.url ? 'border-purple-700' : 'border-stone-200'
                        }`}
                        title={opt.label}
                      >
                        <img src={opt.url} alt={opt.label} className="w-full h-full object-cover" />
                      </button>
                    ))}
                    <label className="inline-flex items-center gap-1 px-3 py-2 text-xs font-medium border border-stone-300 rounded cursor-pointer hover:bg-stone-50">
                      <Upload className="w-3.5 h-3.5" />
                      <span>직접 업로드</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => {
                          const f = e.target.files?.[0];
                          if (f) handleImageUpload(f, (url) => onUpdateContent({ heroImage: url }));
                        }}
                      />
                    </label>
                  </div>
                </div>
              </div>

              {/* About / Brand Philosophy Section Text & Line Break Editor */}
              <div className="space-y-3 pt-4 border-t border-stone-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-stone-900">공간 철학(중간 소개 영역) 문구·줄바꿈</h3>
                  <span className="text-[11px] text-stone-400">Enter 키로 윗줄/아랫줄 구분</span>
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-stone-700">소제목 라벨</label>
                  <input
                    type="text"
                    value={siteData.content.aboutKicker}
                    onChange={(e) => onUpdateContent({ aboutKicker: e.target.value })}
                    className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-stone-700">소개 큰 제목 (Enter로 줄바꿈)</label>
                  <textarea
                    rows={2}
                    value={siteData.content.aboutTitle}
                    onChange={(e) => onUpdateContent({ aboutTitle: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md leading-relaxed"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-stone-700">강조 요약 문장</label>
                  <textarea
                    rows={2}
                    value={siteData.content.aboutLead}
                    onChange={(e) => onUpdateContent({ aboutLead: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md leading-relaxed"
                  />
                </div>
                <div className="space-y-1">
                  <label className="block text-xs font-medium text-stone-700">본문 설명</label>
                  <textarea
                    rows={3}
                    value={siteData.content.aboutBody}
                    onChange={(e) => onUpdateContent({ aboutBody: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md leading-relaxed"
                  />
                </div>
              </div>

              {/* Space Zones Editor */}
              <div className="space-y-4 pt-4 border-t border-stone-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-stone-900">공간 존 정보·요금·사진 수정</h3>
                  <select
                    value={selectedEditSpaceId}
                    onChange={(e) => setSelectedEditSpaceId(e.target.value)}
                    className="px-2.5 py-1.5 text-xs border border-stone-300 rounded-md"
                  >
                    {siteData.spaces.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.indexLabel}
                      </option>
                    ))}
                  </select>
                </div>

                {activeSpaceForEdit && (
                  <div className="p-4 border border-stone-200 rounded-lg bg-stone-50 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="block text-xs font-medium text-stone-700">공간 이름</label>
                        <input
                          type="text"
                          value={activeSpaceForEdit.name}
                          onChange={(e) => onUpdateSpace(activeSpaceForEdit.id, { name: e.target.value })}
                          className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-xs font-medium text-stone-700">패키지 기준 요금 (원)</label>
                        <input
                          type="number"
                          step={5000}
                          value={activeSpaceForEdit.hourlyPrice}
                          onChange={(e) =>
                            onUpdateSpace(activeSpaceForEdit.id, { hourlyPrice: Number(e.target.value) || 0 })
                          }
                          className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md bg-white tabular-nums"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="block text-xs font-medium text-stone-700">수용 인원</label>
                        <input
                          type="text"
                          value={activeSpaceForEdit.capacity}
                          onChange={(e) => onUpdateSpace(activeSpaceForEdit.id, { capacity: e.target.value })}
                          className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md bg-white"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="block text-xs font-medium text-stone-700">공간 사진 업로드</label>
                        <label className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-stone-300 rounded-md bg-white cursor-pointer hover:bg-stone-100">
                          <Upload className="w-3.5 h-3.5" />
                          <span>공간 이미지 교체</span>
                          <input
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={(e) => {
                              const f = e.target.files?.[0];
                              if (f) handleImageUpload(f, (url) => onUpdateSpace(activeSpaceForEdit.id, { image: url }));
                            }}
                          />
                        </label>
                      </div>
                    </div>

                    <div className="space-y-1.5">
                      <label className="block text-xs font-medium text-stone-700">파티룸 실제 사진 선택</label>
                      <div className="flex flex-wrap gap-1.5">
                        {IMAGE_PRESET_OPTIONS.map((opt) => (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => onUpdateSpace(activeSpaceForEdit.id, { image: opt.url })}
                            className={`w-14 h-10 rounded overflow-hidden border-2 ${
                              activeSpaceForEdit.image === opt.url ? 'border-purple-700' : 'border-stone-200'
                            }`}
                            title={opt.label}
                          >
                            <img src={opt.url} alt={opt.label} className="w-full h-full object-cover" />
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-stone-700">공간 설명</label>
                      <textarea
                        rows={2}
                        value={activeSpaceForEdit.description}
                        onChange={(e) => onUpdateSpace(activeSpaceForEdit.id, { description: e.target.value })}
                        className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md bg-white"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Contact & Social Channels */}
              <div className="space-y-3 pt-4 border-t border-stone-200">
                <h3 className="text-sm font-bold text-stone-900">운영 정보 & 소셜 채널 URL</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">인스타그램 핸들</label>
                    <input
                      type="text"
                      value={siteData.content.socialLinks.instagramHandle}
                      onChange={(e) =>
                        onUpdateContent({
                          socialLinks: { ...siteData.content.socialLinks, instagramHandle: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">네이버 예약 링크</label>
                    <input
                      type="url"
                      value={siteData.content.socialLinks.naverBookingUrl}
                      onChange={(e) =>
                        onUpdateContent({
                          socialLinks: { ...siteData.content.socialLinks, naverBookingUrl: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">카카오톡 채널 링크</label>
                    <input
                      type="text"
                      value={siteData.content.socialLinks.kakaoChannelUrl}
                      onChange={(e) =>
                        onUpdateContent({
                          socialLinks: { ...siteData.content.socialLinks, kakaoChannelUrl: e.target.value },
                        })
                      }
                      className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">주소</label>
                    <input
                      type="text"
                      value={siteData.content.address}
                      onChange={(e) => onUpdateContent({ address: e.target.value })}
                      className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">대표 전화번호</label>
                    <input
                      type="text"
                      value={siteData.content.phone}
                      onChange={(e) => onUpdateContent({ phone: e.target.value })}
                      className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md"
                    />
                  </div>
                </div>
              </div>

              {/* Manager Booking Notification Settings */}
              <div className="space-y-3 pt-4 border-t border-stone-200">
                <div>
                  <h3 className="text-sm font-bold text-stone-900">담당자 예약 알림 연동 설정</h3>
                  <p className="text-[11px] text-stone-500">
                    Netlify 배포 시 예약 폼 접수 내역이 자동 수집되며, 웹훅·톡톡·이메일을 입력하면 즉시 알림을 받을 수 있습니다.
                  </p>
                </div>
                <div className="space-y-2.5">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">
                      실시간 알림 웹훅 URL (슬랙·디스코드·구글 앱스 스크립트 등)
                    </label>
                    <input
                      type="url"
                      value={siteData.content.notificationWebhookUrl ?? ''}
                      onChange={(e) => onUpdateContent({ notificationWebhookUrl: e.target.value })}
                      placeholder="https://hooks.slack.com/services/... (선택 입력)"
                      className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-stone-700">네이버 톡톡 1:1 채팅 링크</label>
                      <input
                        type="url"
                        value={siteData.content.naverTalkUrl ?? ''}
                        onChange={(e) => onUpdateContent({ naverTalkUrl: e.target.value })}
                        placeholder="https://talk.naver.com/... (선택)"
                        className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="block text-xs font-medium text-stone-700">담당자 수신 이메일</label>
                      <input
                        type="email"
                        value={siteData.content.managerEmail ?? ''}
                        onChange={(e) => onUpdateContent({ managerEmail: e.target.value })}
                        placeholder="예약 알림 받을 이메일 (선택)"
                        className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* TAB 3: THEME, COLORS & FONTS */}
          {activeTab === 'theme' && (
            <div className="space-y-6">
              <div className="space-y-3">
                <h3 className="text-sm font-bold text-stone-900">큐레이션 테마 프리셋</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {THEME_PRESETS.map((preset) => {
                    const active = siteData.theme.presetId === preset.id;
                    return (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => {
                          onSetFullTheme(preset.theme);
                          showToast(`'${preset.name}' 테마가 적용되었습니다.`);
                        }}
                        className={`p-3.5 text-left border rounded-lg transition-colors ${
                          active ? 'border-purple-700 bg-purple-50/60' : 'border-stone-200 hover:border-stone-300'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 mb-1.5">
                          <span className="text-xs font-bold text-stone-900">{preset.name}</span>
                          <div className="flex items-center gap-1 shrink-0">
                            <span
                              className="w-4 h-4 rounded-full border border-stone-300"
                              style={{ backgroundColor: preset.theme.backgroundColor }}
                            />
                            <span
                              className="w-4 h-4 rounded-full border border-stone-300"
                              style={{ backgroundColor: preset.theme.accentColor }}
                            />
                          </div>
                        </div>
                        <p className="text-xs text-stone-500 leading-snug">{preset.description}</p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Fine-Grained Color Pickers */}
              <div className="space-y-3 pt-4 border-t border-stone-200">
                <h3 className="text-sm font-bold text-stone-900">세부 색상 커스터마이징</h3>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                  {[
                    { label: '메인 배경색', key: 'backgroundColor' as const },
                    { label: '서브 표면색', key: 'surfaceColor' as const },
                    { label: '카드 배경색', key: 'cardColor' as const },
                    { label: '포인트 컬러', key: 'accentColor' as const },
                    { label: '본문 텍스트', key: 'textColor' as const },
                    { label: '구분선 컬러', key: 'borderColor' as const },
                  ].map((item) => (
                    <label
                      key={item.key}
                      className="flex items-center justify-between gap-2 p-2.5 border border-stone-200 rounded-md cursor-pointer"
                    >
                      <span className="text-xs font-medium text-stone-700">{item.label}</span>
                      <input
                        type="color"
                        value={siteData.theme[item.key]}
                        onChange={(e) => {
                          const val = e.target.value;
                          if (item.key === 'accentColor') {
                            onUpdateTheme({
                              presetId: 'custom',
                              accentColor: val,
                              accentHoverColor: val,
                            });
                          } else {
                            onUpdateTheme({ presetId: 'custom', [item.key]: val });
                          }
                        }}
                        className="w-7 h-7 rounded cursor-pointer border-0 bg-transparent"
                      />
                    </label>
                  ))}
                </div>
              </div>

              {/* Easy Font Size, Line Height & Spacing Sliders */}
              <div className="space-y-4 pt-4 border-t border-stone-200">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <h3 className="text-sm font-bold text-stone-900">글자 크기 · 줄간격 · 칸(여백) 조절</h3>
                    <p className="text-[11px] text-stone-500">슬라이더를 움직이면 왼쪽 실제 화면에 즉시 반영됩니다.</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      onUpdateTheme({
                        heroTitleSizeDesktop: 55,
                        heroTitleSizeMobile: 34,
                        sectionTitleSize: 30,
                        bodyFontSize: 16,
                        titleLineHeight: 1.2,
                        bodyLineHeight: 1.75,
                        sectionPaddingY: 68,
                        cardPadding: 24,
                      });
                      showToast('글자 크기·줄간격·칸 여백이 기본값으로 복원되었습니다.');
                    }}
                    className="px-2.5 py-1 text-[11px] font-medium border border-stone-300 rounded hover:bg-stone-50 shrink-0"
                  >
                    크기·여백 초기화
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <label className="p-3 border border-stone-200 rounded-lg bg-stone-50/70 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-stone-700">
                      <span>PC 메인 제목 크기</span>
                      <span className="tabular-nums font-bold text-purple-800">
                        {siteData.theme.heroTitleSizeDesktop ?? 55}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={32}
                      max={72}
                      step={1}
                      value={siteData.theme.heroTitleSizeDesktop ?? 55}
                      onChange={(e) => onUpdateTheme({ heroTitleSizeDesktop: Number(e.target.value) })}
                      className="w-full accent-purple-800 cursor-pointer"
                    />
                  </label>

                  <label className="p-3 border border-stone-200 rounded-lg bg-stone-50/70 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-stone-700">
                      <span>모바일 메인 제목 크기</span>
                      <span className="tabular-nums font-bold text-purple-800">
                        {siteData.theme.heroTitleSizeMobile ?? 34}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={22}
                      max={48}
                      step={1}
                      value={siteData.theme.heroTitleSizeMobile ?? 34}
                      onChange={(e) => onUpdateTheme({ heroTitleSizeMobile: Number(e.target.value) })}
                      className="w-full accent-purple-800 cursor-pointer"
                    />
                  </label>

                  <label className="p-3 border border-stone-200 rounded-lg bg-stone-50/70 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-stone-700">
                      <span>중간 섹션 제목 크기</span>
                      <span className="tabular-nums font-bold text-purple-800">
                        {siteData.theme.sectionTitleSize ?? 30}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={20}
                      max={44}
                      step={1}
                      value={siteData.theme.sectionTitleSize ?? 30}
                      onChange={(e) => onUpdateTheme({ sectionTitleSize: Number(e.target.value) })}
                      className="w-full accent-purple-800 cursor-pointer"
                    />
                  </label>

                  <label className="p-3 border border-stone-200 rounded-lg bg-stone-50/70 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-stone-700">
                      <span>본문 글자 크기</span>
                      <span className="tabular-nums font-bold text-purple-800">
                        {siteData.theme.bodyFontSize ?? 16}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={13}
                      max={20}
                      step={1}
                      value={siteData.theme.bodyFontSize ?? 16}
                      onChange={(e) => onUpdateTheme({ bodyFontSize: Number(e.target.value) })}
                      className="w-full accent-purple-800 cursor-pointer"
                    />
                  </label>

                  <label className="p-3 border border-stone-200 rounded-lg bg-stone-50/70 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-stone-700">
                      <span>제목 줄간격</span>
                      <span className="tabular-nums font-bold text-purple-800">
                        {(siteData.theme.titleLineHeight ?? 1.2).toFixed(2)}배
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1.05}
                      max={1.8}
                      step={0.05}
                      value={siteData.theme.titleLineHeight ?? 1.2}
                      onChange={(e) => onUpdateTheme({ titleLineHeight: Number(e.target.value) })}
                      className="w-full accent-purple-800 cursor-pointer"
                    />
                  </label>

                  <label className="p-3 border border-stone-200 rounded-lg bg-stone-50/70 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-stone-700">
                      <span>본문 줄간격</span>
                      <span className="tabular-nums font-bold text-purple-800">
                        {(siteData.theme.bodyLineHeight ?? 1.75).toFixed(2)}배
                      </span>
                    </div>
                    <input
                      type="range"
                      min={1.35}
                      max={2.2}
                      step={0.05}
                      value={siteData.theme.bodyLineHeight ?? 1.75}
                      onChange={(e) => onUpdateTheme({ bodyLineHeight: Number(e.target.value) })}
                      className="w-full accent-purple-800 cursor-pointer"
                    />
                  </label>

                  <label className="p-3 border border-stone-200 rounded-lg bg-stone-50/70 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-stone-700">
                      <span>구역(섹션) 위아래 여백</span>
                      <span className="tabular-nums font-bold text-purple-800">
                        {siteData.theme.sectionPaddingY ?? 68}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={32}
                      max={112}
                      step={4}
                      value={siteData.theme.sectionPaddingY ?? 68}
                      onChange={(e) => onUpdateTheme({ sectionPaddingY: Number(e.target.value) })}
                      className="w-full accent-purple-800 cursor-pointer"
                    />
                  </label>

                  <label className="p-3 border border-stone-200 rounded-lg bg-stone-50/70 space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-medium text-stone-700">
                      <span>카드 칸 안쪽 여백</span>
                      <span className="tabular-nums font-bold text-purple-800">
                        {siteData.theme.cardPadding ?? 24}px
                      </span>
                    </div>
                    <input
                      type="range"
                      min={16}
                      max={40}
                      step={2}
                      value={siteData.theme.cardPadding ?? 24}
                      onChange={(e) => onUpdateTheme({ cardPadding: Number(e.target.value) })}
                      className="w-full accent-purple-800 cursor-pointer"
                    />
                  </label>
                </div>
              </div>

              {/* Typography & Radius Controls */}
              <div className="space-y-4 pt-4 border-t border-stone-200">
                <h3 className="text-sm font-bold text-stone-900">한글 폰트 조합 & 모서리 곡률</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">제목 디스플레이 폰트</label>
                    <select
                      value={siteData.theme.displayFont}
                      onChange={(e) => onUpdateTheme({ displayFont: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                    >
                      {DISPLAY_FONT_OPTIONS.map((f) => (
                        <option key={f.id} value={f.value}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">본문 가독성 폰트</label>
                    <select
                      value={siteData.theme.bodyFont}
                      onChange={(e) => onUpdateTheme({ bodyFont: e.target.value })}
                      className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                    >
                      {BODY_FONT_OPTIONS.map((f) => (
                        <option key={f.id} value={f.value}>
                          {f.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <span className="block text-xs font-medium text-stone-700">카드 및 버튼 모서리 스타일</span>
                  <div className="grid grid-cols-3 gap-2">
                    {[
                      { id: 'sharp' as RadiusStyle, label: '에디토리얼 각진형' },
                      { id: 'soft' as RadiusStyle, label: '모던 소프트 라운드' },
                      { id: 'arch' as RadiusStyle, label: '아치 클래식 곡선' },
                    ].map((opt) => (
                      <button
                        key={opt.id}
                        type="button"
                        onClick={() => onUpdateTheme({ radiusStyle: opt.id })}
                        className={`px-3 py-2 text-xs font-medium border rounded-md ${
                          siteData.theme.radiusStyle === opt.id
                            ? 'border-purple-700 bg-purple-50 text-purple-900'
                            : 'border-stone-200 text-stone-600'
                        }`}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Backup / Reset */}
              <div className="pt-4 border-t border-stone-200 flex flex-wrap items-center justify-between gap-3">
                <div className="flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={handleExportConfig}
                    className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-stone-300 rounded-md hover:bg-stone-50"
                  >
                    <Download className="w-3.5 h-3.5" />
                    <span>설정 백업 (JSON)</span>
                  </button>
                  <label className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium border border-stone-300 rounded-md cursor-pointer hover:bg-stone-50">
                    <Upload className="w-3.5 h-3.5" />
                    <span>백업 불러오기</span>
                    <input type="file" accept=".json" className="hidden" onChange={handleImportConfig} />
                  </label>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    onResetToDefault();
                    showToast('초기 데일리가든 디자인으로 복원되었습니다.');
                  }}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-red-700 border border-red-200 rounded-md hover:bg-red-50"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>기본값 복원</span>
                </button>
              </div>
            </div>
          )}

          {/* TAB 4: SEO & SOCIAL CARD TOOLS */}
          {activeTab === 'seo' && (
            <div className="space-y-6">
              <div className="space-y-4">
                <h3 className="text-sm font-bold text-stone-900">검색엔진 최적화 (SEO) 메타데이터</h3>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <label className="font-medium text-stone-700">페이지 타이틀 (&lt;title&gt;)</label>
                    <span
                      className={`tabular-nums ${
                        siteData.seo.metaTitle.length >= 20 && siteData.seo.metaTitle.length <= 60
                          ? 'text-emerald-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {siteData.seo.metaTitle.length}자 (권장 25–60자)
                    </span>
                  </div>
                  <input
                    type="text"
                    value={siteData.seo.metaTitle}
                    onChange={(e) => onUpdateSeo({ metaTitle: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                  />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <label className="font-medium text-stone-700">메타 설명 (&lt;meta description&gt;)</label>
                    <span
                      className={`tabular-nums ${
                        siteData.seo.metaDescription.length >= 70 && siteData.seo.metaDescription.length <= 160
                          ? 'text-emerald-700'
                          : 'text-amber-700'
                      }`}
                    >
                      {siteData.seo.metaDescription.length}자 (권장 70–160자)
                    </span>
                  </div>
                  <textarea
                    rows={3}
                    value={siteData.seo.metaDescription}
                    onChange={(e) => onUpdateSeo({ metaDescription: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                  />
                </div>

                <div className="space-y-1">
                  <label className="block text-xs font-medium text-stone-700">핵심 검색 키워드</label>
                  <input
                    type="text"
                    value={siteData.seo.keywords}
                    onChange={(e) => onUpdateSeo({ keywords: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-stone-300 rounded-md"
                  />
                </div>
              </div>

              {/* Google Search Live Preview */}
              <div className="p-4 border border-stone-200 rounded-lg bg-stone-50 space-y-1.5">
                <p className="text-[11px] font-semibold text-stone-500">구글·네이버 검색 결과 미리보기</p>
                <p className="text-xs text-stone-600 truncate">
                  {typeof window !== 'undefined' ? window.location.origin : 'https://dailygarden.kr'}
                </p>
                <p className="text-base font-medium text-blue-800 leading-snug">
                  {siteData.seo.metaTitle || siteData.content.brandName}
                </p>
                <p className="text-xs text-stone-600 leading-relaxed line-clamp-2">
                  {siteData.seo.metaDescription}
                </p>
              </div>

              {/* OpenGraph Social Share Card */}
              <div className="space-y-3 pt-4 border-t border-stone-200">
                <h3 className="text-sm font-bold text-stone-900">소셜 공유 카드 (OpenGraph / 카카오톡)</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">공유 카드 제목 (og:title)</label>
                    <input
                      type="text"
                      value={siteData.seo.ogTitle}
                      onChange={(e) => onUpdateSeo({ ogTitle: e.target.value })}
                      className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md"
                    />
                  </div>
                  <div className="space-y-1">
                    <label className="block text-xs font-medium text-stone-700">대표 공유 이미지</label>
                    <select
                      value={siteData.seo.ogImage}
                      onChange={(e) => onUpdateSeo({ ogImage: e.target.value })}
                      className="w-full px-3 py-1.5 text-sm border border-stone-300 rounded-md"
                    >
                      {IMAGE_PRESET_OPTIONS.map((opt) => (
                        <option key={opt.id} value={opt.url}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div className="border border-stone-200 rounded-lg overflow-hidden max-w-sm bg-white">
                  <div className="aspect-[16/9] overflow-hidden">
                    <ImageWithFallback
                      src={siteData.seo.ogImage}
                      alt={siteData.seo.ogTitle}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="p-3 space-y-1">
                    <p className="text-[11px] text-stone-500">{siteData.seo.siteName}</p>
                    <p className="text-sm font-semibold text-stone-900 line-clamp-1">{siteData.seo.ogTitle}</p>
                    <p className="text-xs text-stone-500 line-clamp-2">{siteData.seo.ogDescription}</p>
                  </div>
                </div>
              </div>

              {/* Schema.org Structured Data */}
              <div className="space-y-2 pt-4 border-t border-stone-200">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-bold text-stone-900">Schema.org 구조화 데이터 (EventVenue JSON-LD)</h3>
                  <button
                    type="button"
                    onClick={async () => {
                      await navigator.clipboard.writeText(jsonLdString);
                      setCopiedJsonLd(true);
                      setTimeout(() => setCopiedJsonLd(false), 2000);
                    }}
                    className="inline-flex items-center gap-1 px-2.5 py-1 text-xs font-medium border border-stone-300 rounded hover:bg-stone-50"
                  >
                    {copiedJsonLd ? <Check className="w-3.5 h-3.5 text-emerald-700" /> : <Copy className="w-3.5 h-3.5" />}
                    <span>{copiedJsonLd ? '복사됨' : 'JSON-LD 복사'}</span>
                  </button>
                </div>
                <pre className="p-3 text-[11px] leading-relaxed bg-stone-900 text-stone-100 rounded-md overflow-x-auto font-mono">
                  {jsonLdString}
                </pre>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
