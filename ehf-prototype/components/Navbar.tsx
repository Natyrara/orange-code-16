
import React from 'react';
import { User } from '../types';

interface NavbarProps {
  onSearch: (q: string) => void;
  onUpdateAvatar: (url: string) => void;
  onNavigate: (view: 'home' | 'messages' | 'profile' | 'groups') => void;
  currentUser: User;
}

const Navbar: React.FC<NavbarProps> = ({ onSearch, currentUser, onUpdateAvatar, onNavigate }) => {
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        onUpdateAvatar(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  return (
    <header className="flex flex-col md:flex-row items-center justify-between gap-4 py-2">
      <div className="flex items-center gap-3 cursor-pointer group" onClick={() => onNavigate('home')}>
        <div className="w-10 h-10 bg-gradient-to-br from-orange-400 to-orange-600 rounded-xl flex items-center justify-center text-white font-bold shadow-lg group-hover:scale-105 transition-transform">
          T
        </div>
        <div className="hidden sm:block">
          <h1 className="font-bold text-lg leading-tight">ChirpProto</h1>
          <p className="text-xs text-gray-400">T-Line Prototype</p>
        </div>
      </div>

      <div className="flex-1 max-w-md w-full relative">
        <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
          <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
          </svg>
        </div>
        <input 
          type="text" 
          placeholder="Search people, posts, groups..."
          className="w-full bg-white border border-gray-200 rounded-full py-2.5 pl-10 pr-4 text-sm focus:outline-none focus:ring-2 focus:ring-orange-100 focus:border-orange-200 transition-all shadow-sm"
          onChange={(e) => onSearch(e.target.value)}
        />
      </div>

      <div className="flex items-center gap-4">
        <div className="flex items-center gap-3 bg-white p-1 pr-4 rounded-full border border-gray-100 shadow-sm">
          <div className="relative group overflow-hidden w-9 h-9 rounded-full bg-gray-200">
            <img src={currentUser.avatar} alt="" className="w-full h-full object-cover" />
            <label className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 flex items-center justify-center cursor-pointer transition-opacity">
              <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              <input type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            </label>
          </div>
          <div className="hidden sm:block cursor-pointer" onClick={() => onNavigate('profile')}>
            <p className="text-xs font-bold">{currentUser.displayName}</p>
            <p className="text-[10px] text-gray-500 uppercase tracking-widest">Profile</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
