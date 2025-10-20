import { Heart } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <div className="flex items-center justify-center space-x-2 mb-4">
            <Heart className="w-5 h-5 text-rose-500" />
            <p className="text-gray-400">Galería Exclusiva +18</p>
          </div>
          <p className="text-gray-500 text-sm">
            © {new Date().getFullYear()} Todos los derechos reservados. Contenido solo para adultos.
          </p>
          <p className="text-gray-600 text-xs mt-2">
            Este sitio contiene material explícito. Debes ser mayor de 18 años para acceder.
          </p>
        </div>
      </div>
    </footer>
  );
}
