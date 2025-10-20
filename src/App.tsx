import { useState } from 'react';
import Header from './components/Header';
import Navigation from './components/Navigation';
import GalleryGrid from './components/GalleryGrid';
import GalleryModal from './components/GalleryModal';
import SocialLinks from './components/SocialLinks';
import LiveStream from './components/LiveStream';
import Footer from './components/Footer';
import type { Gallery } from './lib/supabase';

function App() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [selectedGallery, setSelectedGallery] = useState<Gallery | null>(null);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      <Navigation
        activeCategory={activeCategory}
        onCategoryChange={setActiveCategory}
      />

      <main>
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <GalleryGrid
            categorySlug={activeCategory}
            onGalleryClick={setSelectedGallery}
          />
        </section>

        <LiveStream />
        <SocialLinks />
      </main>

      <Footer />

      {selectedGallery && (
        <GalleryModal
          gallery={selectedGallery}
          onClose={() => setSelectedGallery(null)}
        />
      )}
    </div>
  );
}

export default App;
