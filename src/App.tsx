import { useCallback, useState } from 'react';
import { ArtOfPhotography } from './components/ArtOfPhotography';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { ClientExperience } from './components/ClientExperience';
import { CollectionsSection } from './components/CollectionsSection';
import { CustomCursor } from './components/CustomCursor';
import { GrandExit } from './components/GrandExit';
import { HeroOpening } from './components/HeroOpening';
import { Lightbox } from './components/Lightbox';
import { Navbar } from './components/Navbar';
import { PortfolioGallery } from './components/PortfolioGallery';
import { ShowreelSection } from './components/ShowreelSection';
import { StorytellingScenes } from './components/StorytellingScenes';
import { PORTFOLIO_PHOTOS, type PhotoAsset } from './data/media';

export function App() {
  const [lightboxPhotos, setLightboxPhotos] = useState<PhotoAsset[]>(PORTFOLIO_PHOTOS);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const handleOpenLightbox = useCallback((photos: PhotoAsset[], index: number) => {
    setLightboxPhotos(photos);
    setLightboxIndex(index);
  }, []);

  const handleCloseLightbox = useCallback(() => {
    setLightboxIndex(null);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#080808] text-[#F5F2EC]">
      <div className="film-grain" aria-hidden="true" />
      <CustomCursor />
      <Navbar />

      <main>
        <HeroOpening />
        <StorytellingScenes onOpenLightbox={handleOpenLightbox} />
        <CollectionsSection onOpenLightbox={handleOpenLightbox} />
        <ArtOfPhotography />
        <BeforeAfterSection />
        <PortfolioGallery onOpenLightbox={handleOpenLightbox} />
        <ShowreelSection />
        <ClientExperience />
      </main>

      <GrandExit />

      <Lightbox
        photos={lightboxPhotos}
        currentIndex={lightboxIndex}
        onClose={handleCloseLightbox}
        onNavigate={setLightboxIndex}
      />
    </div>
  );
}

export default App;
