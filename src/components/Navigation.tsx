import { useState } from 'react';
import { Home, Image, Camera, Eye, Waves, Video } from 'lucide-react';

type NavItem = {
  id: string;
  label: string;
  icon: typeof Home;
};

const navItems: NavItem[] = [
  { id: 'all', label: 'Todas', icon: Home },
  { id: 'normales', label: 'Normales', icon: Image },
  { id: 'estudio', label: 'Estudio', icon: Camera },
  { id: 'exhibicion', label: 'Exhibición', icon: Eye },
  { id: 'naturaleza', label: 'Naturaleza', icon: Waves },
  { id: 'emisiones', label: 'Emisiones', icon: Video },
];

type NavigationProps = {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
};

export default function Navigation({ activeCategory, onCategoryChange }: NavigationProps) {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex overflow-x-auto space-x-2 py-4 scrollbar-hide">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeCategory === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onCategoryChange(item.id)}
                className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-medium transition-all whitespace-nowrap ${
                  isActive
                    ? 'bg-rose-600 text-white shadow-lg scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </nav>
  );
}
