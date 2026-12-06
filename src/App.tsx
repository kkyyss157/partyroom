import { SlidersHorizontal } from 'lucide-react';
import { useState } from 'react';
import { Footer } from './components/Footer';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { PostsSection } from './components/PostsSection';
import { SocialAndBookingSection } from './components/SocialAndBookingSection';
import { SpacesSection } from './components/SpacesSection';
import { StudioDrawer, StudioTab } from './components/StudioDrawer';
import { useSiteState } from './hooks/useSiteState';
import { PostItem } from './types/site';

export default function App() {
  const {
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
  } = useSiteState();

  const [studioOpen, setStudioOpen] = useState(false);
  const [studioTab, setStudioTab] = useState<StudioTab>('posts');
  const [editingPostTarget, setEditingPostTarget] = useState<PostItem | null>(null);
  const [openPostComposerSignal, setOpenPostComposerSignal] = useState(0);
  const [selectedSpaceForBooking, setSelectedSpaceForBooking] = useState<string>(siteData.spaces[0]?.id ?? '');

  const openStudio = (tab: StudioTab) => {
    setStudioTab(tab);
    setStudioOpen(true);
  };

  const handleOpenNewPost = () => {
    setEditingPostTarget(null);
    setOpenPostComposerSignal((prev) => prev + 1);
    setStudioTab('posts');
    setStudioOpen(true);
  };

  const handleEditPost = (post: PostItem) => {
    setEditingPostTarget(post);
    setStudioTab('posts');
    setStudioOpen(true);
  };

  const handleSelectSpaceForBooking = (spaceId: string) => {
    setSelectedSpaceForBooking(spaceId);
    const el = document.getElementById('booking');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div
      className="min-h-screen flex flex-col transition-colors duration-200"
      style={{
        backgroundColor: 'var(--dg-bg)',
        color: 'var(--dg-text)',
        fontFamily: 'var(--dg-font-body)',
      }}
    >
      <Navbar brandName={siteData.content.brandName} ctaLabel={siteData.content.heroCtaLabel} />

      <main className="flex-1">
        <HeroSection content={siteData.content} onOpenStudio={openStudio} />

        <SpacesSection
          content={siteData.content}
          spaces={siteData.spaces}
          onSelectSpaceForBooking={handleSelectSpaceForBooking}
        />

        <PostsSection
          posts={siteData.posts}
          brandName={siteData.content.brandName}
          onOpenNewPost={handleOpenNewPost}
          onEditPost={handleEditPost}
        />

        <SocialAndBookingSection
          content={siteData.content}
          spaces={siteData.spaces}
          preselectedSpaceId={selectedSpaceForBooking}
          inquiries={siteData.inquiries}
          onSubmitInquiry={addInquiry}
        />
      </main>

      <Footer content={siteData.content} onOpenStudio={openStudio} />

      {/* Compact Studio Dock Trigger (Desktop & Mobile safe, well under 15% mobile height) */}
      <button
        type="button"
        onClick={() => openStudio('theme')}
        className="fixed bottom-4 right-4 z-40 inline-flex items-center gap-2 px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-lg transition-transform duration-150 hover:scale-[1.02] focus-visible:outline-2 focus-visible:outline-offset-2"
        style={{
          backgroundColor: 'var(--dg-accent)',
          borderRadius: 'var(--dg-radius)',
          outlineColor: 'var(--dg-accent)',
        }}
        aria-label="사이트 디자인 및 게시글 관리 스튜디오 열기"
      >
        <SlidersHorizontal className="w-4 h-4" />
        <span className="whitespace-nowrap">디자인·게시글 관리</span>
      </button>

      <StudioDrawer
        isOpen={studioOpen}
        activeTab={studioTab}
        onTabChange={setStudioTab}
        onClose={() => setStudioOpen(false)}
        siteData={siteData}
        editingPostTarget={editingPostTarget}
        openPostComposerSignal={openPostComposerSignal}
        onClearEditingTarget={() => setEditingPostTarget(null)}
        onCreatePost={createPost}
        onUpdatePost={updatePost}
        onDeletePost={deletePost}
        onUpdateContent={updateContent}
        onUpdateSpace={updateSpace}
        onUpdateTheme={updateTheme}
        onSetFullTheme={setFullTheme}
        onUpdateSeo={updateSeo}
        onImportSiteData={importSiteData}
        onResetToDefault={resetToDefault}
      />
    </div>
  );
}
