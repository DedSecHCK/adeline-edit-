import { useState, useEffect } from 'react';
import { Eye, Heart } from 'lucide-react';
import { supabase, type Gallery } from '../lib/supabase';

type GalleryGridProps = {
  categorySlug: string;
  onGalleryClick: (gallery: Gallery) => void;
};

export default function GalleryGrid({ categorySlug, onGalleryClick }: GalleryGridProps) {
  const [galleries, setGalleries] = useState<Gallery[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadGalleries();
  }, [categorySlug]);

  async function loadGalleries() {
    setLoading(true);
    try {
      let query = supabase
        .from('galleries')
        .select('*')
        .order('created_at', { ascending: false });

      if (categorySlug !== 'all') {
        const { data: category } = await supabase
          .from('categories')
          .select('id')
          .eq('slug', categorySlug)
          .maybeSingle();

        if (category) {
          query = query.eq('category_id', category.id);
        }
      }

      const { data, error } = await query;

      if (error) throw error;
      setGalleries(data || []);
    } catch (error) {
      console.error('Error loading galleries:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {[...Array(8)].map((_, i) => (
          <div key={i} className="animate-pulse">
            <div className="bg-gray-300 aspect-[3/4] rounded-lg"></div>
          </div>
        ))}
      </div>
    );
  }

  if (galleries.length === 0) {
    return (
      <div className="text-center py-16">
        <p className="text-gray-500 text-lg">No hay galerías disponibles en esta categoría</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
      {galleries.map((gallery) => (
        <div
          key={gallery.id}
          onClick={() => onGalleryClick(gallery)}
          className="group cursor-pointer"
        >
          <div className="relative overflow-hidden rounded-lg shadow-md hover:shadow-2xl transition-all duration-300 aspect-[3/4]">
            <img
              src={gallery.thumbnail_url}
              alt={gallery.title}
              className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
              <div className="absolute bottom-0 left-0 right-0 p-4">
                <h3 className="text-white font-semibold text-lg mb-1">{gallery.title}</h3>
                <p className="text-gray-200 text-sm mb-3 line-clamp-2">{gallery.description}</p>
                <div className="flex items-center space-x-4 text-white text-sm">
                  <span className="flex items-center space-x-1">
                    <Eye className="w-4 h-4" />
                    <span>{gallery.view_count}</span>
                  </span>
                </div>
              </div>
            </div>
            {gallery.is_featured && (
              <div className="absolute top-3 right-3 bg-rose-600 text-white px-3 py-1 rounded-full text-xs font-semibold">
                Destacado
              </div>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}
