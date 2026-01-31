
import React from 'react';
import { User } from '../types';

interface SidebarLeftProps {
  currentUser: User;
  users: User[];
  onNavigate: (view: 'home' | 'messages' | 'profile' | 'groups') => void;
  activeView: string;
}

const SidebarLeft: React.FC<SidebarLeftProps> = ({ currentUser, users, onNavigate, activeView }) => {
  const navItems = [
    { id: 'home', icon: '🏠', label: 'Home' },
    { id: 'messages', icon: '✉️', label: 'Messages' },
    { id: 'profile', icon: '🧑', label: 'Profile' },
  ];

  const communities = [
    { name: 'The Dev Den', members: '12k', color: 'bg-indigo-500' },
    { name: 'Art Corner', members: '8.4k', color: 'bg-rose-500' },
    { name: 'Travel Souls', members: '21k', color: 'bg-emerald-500' },
  ];

  return (
    <aside className="space-y-6">
      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm text-center">
        <div className={`w-full h-12 ${currentUser.bannerColor || 'bg-orange-500'} rounded-t-xl -mt-4 -mx-4 mb-3`} />
        <div className="w-20 h-20 mx-auto rounded-2xl overflow-hidden mb-3 border-4 border-white shadow-md relative -mt-10">
          <img src={currentUser.avatar} alt="" className="w-full h-full object-cover" />
        </div>
        <h3 className="font-bold text-gray-900">{currentUser.displayName}</h3>
        <p className="text-xs text-gray-400 mb-4">@{currentUser.username}</p>
        <div className="pt-4 border-t border-gray-50 flex justify-around text-xs">
          <div>
            <p className="font-bold text-gray-900">{currentUser.followingIds?.length || 0}</p>
            <p className="text-gray-400">Following</p>
          </div>
          <div>
            <p className="font-bold text-gray-900">2.4k</p>
            <p className="text-gray-400">Followers</p>
          </div>
        </div>
      </div>

      <nav className="bg-white rounded-2xl border border-gray-100 p-2 shadow-sm space-y-1">
        {navItems.map(item => (
          <button
            key={item.id}
            onClick={() => onNavigate(item.id as any)}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
              activeView === item.id 
              ? 'bg-orange-50 text-orange-600' 
              : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
            }`}
          >
            <span className="text-lg">{item.icon}</span>
            {item.label}
          </button>
        ))}
      </nav>

      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
        <h4 className="text-xs font-bold text-gray-400 uppercase tracking-widest mb-4">Communities</h4>
        <div className="space-y-4">
          {communities.map(c => (
            <div key={c.name} className="flex items-center gap-3 cursor-pointer group">
              <div className={`w-8 h-8 ${c.color} rounded-lg flex items-center justify-center text-white text-xs font-bold group-hover:scale-110 transition-transform`}>
                {c.name[0]}
              </div>
              <div className="flex-1">
                <p className="text-xs font-bold text-gray-800">{c.name}</p>
                <p className="text-[10px] text-gray-400">{c.members} members</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </aside>
  );
};

export default SidebarLeft;
