import { useState, useEffect } from 'react';
import { Video, ExternalLink } from 'lucide-react';
import { supabase, type StreamSettings } from '../lib/supabase';

export default function LiveStream() {
  const [streamSettings, setStreamSettings] = useState<StreamSettings | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadStreamSettings();
  }, []);

  async function loadStreamSettings() {
    try {
      const { data, error } = await supabase
        .from('stream_settings')
        .select('*')
        .eq('is_active', true)
        .maybeSingle();

      if (error) throw error;
      setStreamSettings(data);
    } catch (error) {
      console.error('Error loading stream settings:', error);
    } finally {
      setLoading(false);
    }
  }

  if (loading || !streamSettings) {
    return null;
  }

  const stripchatEmbedUrl = streamSettings.platform === 'stripchat'
    ? `https://stripchat.com/${streamSettings.username}/embed`
    : null;

  const stripchatProfileUrl = streamSettings.platform === 'stripchat'
    ? `https://stripchat.com/${streamSettings.username}`
    : null;

  return (
    <section className="bg-gradient-to-b from-gray-900 to-black py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Video className="w-8 h-8 text-rose-500 animate-pulse" />
            <h2 className="text-4xl font-bold text-white">Transmisión en Vivo</h2>
          </div>
          <p className="text-gray-300 text-lg">Únete a mis shows en vivo exclusivos</p>
        </div>

        <div className="bg-gray-800 rounded-2xl shadow-2xl overflow-hidden border-2 border-rose-500/30">
          {stripchatEmbedUrl ? (
            <div className="relative" style={{ paddingBottom: '56.25%' }}>
              <iframe
                src={stripchatEmbedUrl}
                className="absolute inset-0 w-full h-full"
                frameBorder="0"
                scrolling="no"
                allowFullScreen
                title="Live Stream"
              />
            </div>
          ) : (
            <div className="aspect-video flex items-center justify-center bg-gray-700">
              <div className="text-center p-8">
                <Video className="w-16 h-16 text-gray-500 mx-auto mb-4" />
                <p className="text-gray-400 text-lg">Stream no disponible actualmente</p>
              </div>
            </div>
          )}

          {stripchatProfileUrl && (
            <div className="bg-gradient-to-r from-rose-600 to-pink-600 p-6">
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-white text-center sm:text-left">
                  <h3 className="text-xl font-bold mb-1">¿Te gusta lo que ves?</h3>
                  <p className="text-rose-100">Visita mi perfil completo para más contenido exclusivo</p>
                </div>
                <a
                  href={stripchatProfileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center space-x-2 bg-white text-rose-600 px-8 py-4 rounded-lg font-bold hover:bg-gray-100 transition-all shadow-lg hover:shadow-xl hover:scale-105 whitespace-nowrap"
                >
                  <span>Ver Perfil Completo</span>
                  <ExternalLink className="w-5 h-5" />
                </a>
              </div>
            </div>
          )}
        </div>

        <div className="mt-8 text-center">
          <p className="text-gray-400 text-sm">
            Contenido exclusivo para mayores de 18 años
          </p>
        </div>
      </div>
    </section>
  );
}
