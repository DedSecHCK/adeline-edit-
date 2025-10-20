import { Camera } from 'lucide-react';

export default function Header() {
  return (
    <header className="bg-gradient-to-r from-rose-900 via-rose-800 to-rose-900 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          <div className="flex items-center space-x-3">
            <Camera className="w-8 h-8" />
            <div>
              <h1 className="text-2xl font-bold tracking-tight">Galería Exclusiva</h1>
              <p className="text-rose-200 text-sm">Contenido para adultos +18</p>
            </div>
          </div>
          <div className="bg-rose-950 px-4 py-2 rounded-lg border border-rose-700">
            <span className="text-sm font-semibold">+18</span>
          </div>
        </div>
      </div>
    </header>
  );
}
