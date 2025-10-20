import { useState, useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import { supabase, type Gallery, type Photo } from '../lib/supabase';

type GalleryModalProps = {
  gallery: Gallery;
  onClose: () => void;
};

export default function GalleryModal({ gallery, onClose }: GalleryModalProps) {
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadPhotos();
    incrementViewCount();
  }, [gallery.id]);

  async function loadPhotos() {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('photos')
        .select('*')
        .eq('gallery_id', gallery.id)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setPhotos(data || []);
    } catch (error) {
      console.error('Error loading photos:', error);
    } finally {
      setLoading(false);
    }
  }

  async function incrementViewCount() {
    try {
      await supabase
        .from('galleries')
        .update({ view_count: gallery.view_count + 1 })
        .eq('id', gallery.id);
    } catch (error) {
      console.error('Error updating view count:', error);
    }
  }

  const nextPhoto = () => {
    setCurrentIndex((prev) => (prev + 1) % photos.length);
  };

  const prevPhoto = () => {
    setCurrentIndex((prev) => (prev - 1 + photos.length) % photos.length);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') nextPhoto();
      if (e.key === 'ArrowLeft') prevPhoto();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photos.length]);

  return (
    <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center">
      <button
        onClick={onClose}
        className="absolute top-4 right-4 text-white hover:text-gray-300 z-50"
      >
        <X className="w-8 h-8" />
      </button>

      <div className="max-w-7xl w-full h-full flex flex-col p-4">
        <div className="text-white mb-4">
          <h2 className="text-3xl font-bold">{gallery.title}</h2>
          <p className="text-gray-300 mt-2">{gallery.description}</p>
        </div>

        {loading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-white"></div>
          </div>
        ) : photos.length === 0 ? (
          <div className="flex-1 flex items-center justify-center">
            <p className="text-white text-xl">No hay fotos en esta galería</p>
          </div>
        ) : (
          <>
            <div className="flex-1 relative flex items-center justify-center">
              <img
                src={photos[currentIndex].url}
                alt={photos[currentIndex].caption}
                className="max-h-full max-w-full object-contain"
              />

              {photos.length > 1 && (
                <>
                  <button
                    onClick={prevPhoto}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextPhoto}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-3 rounded-full transition-all"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>
                </>
              )}
            </div>

            <div className="mt-4 text-center">
              <p className="text-white text-sm">
                {currentIndex + 1} / {photos.length}
              </p>
              {photos[currentIndex].caption && (
                <p className="text-gray-300 mt-2">{photos[currentIndex].caption}</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
