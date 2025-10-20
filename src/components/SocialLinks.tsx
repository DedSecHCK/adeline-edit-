import { useState, useEffect } from 'react';
import { Instagram, Twitter, Facebook, Youtube, Send, ExternalLink } from 'lucide-react';
import { supabase, type SocialLink } from '../lib/supabase';

const iconMap: Record<string, typeof Instagram> = {
  instagram: Instagram,
  twitter: Twitter,
  facebook: Facebook,
  youtube: Youtube,
  telegram: Send,
};

export default function SocialLinks() {
  const [socialLinks, setSocialLinks] = useState<SocialLink[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadSocialLinks();
  }, []);

  async function loadSocialLinks() {
    try {
      const { data, error } = await supabase
        .from('social_links')
        .select('*')
        .eq('is_active', true)
        .order('display_order', { ascending: true });

      if (error) throw error;
      setSocialLinks(data || []);
    } catch (error) {
      console.error('Error loading social links:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading || socialLinks.length === 0) {
    return null;
  }

  return (
    <section className="bg-gradient-to-r from-rose-50 to-pink-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Sígueme en Redes Sociales</h2>
          <p className="text-gray-600">Mantente actualizado con todo mi contenido exclusivo</p>
        </div>

        <div className="flex flex-wrap justify-center gap-4">
          {socialLinks.map((link) => {
            const Icon = iconMap[link.icon_name] || ExternalLink;
            return (
              <a
                key={link.id}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center space-x-3 bg-white hover:bg-rose-50 px-6 py-4 rounded-lg shadow-md hover:shadow-xl transition-all duration-300 group border-2 border-transparent hover:border-rose-300"
              >
                <Icon className="w-6 h-6 text-rose-600 group-hover:scale-110 transition-transform" />
                <span className="font-medium text-gray-800 capitalize">{link.platform}</span>
                <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-rose-600" />
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
