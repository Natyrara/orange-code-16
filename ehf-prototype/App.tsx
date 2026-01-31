
import React, { useState, useEffect, useMemo } from 'react';
import { User, Post, Notification, Message, Comment } from './types';
import Navbar from './components/Navbar';
import SidebarLeft from './components/SidebarLeft';
import SidebarRight from './components/SidebarRight';
import Feed from './components/Feed';
import { initialUsers, initialPosts, initialNotifications, initialMessages } from './data/seed';

const App: React.FC = () => {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [posts, setPosts] = useState<Post[]>(initialPosts);
  const [notifications, setNotifications] = useState<Notification[]>(initialNotifications);
  const [messages, setMessages] = useState<Message[]>(initialMessages);
  const [comments, setComments] = useState<Comment[]>([]);
  const [currentUserId, setCurrentUserId] = useState<string>('u1');
  const [searchQuery, setSearchQuery] = useState('');
  const [view, setView] = useState<'home' | 'messages' | 'profile' | 'groups'>('home');
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);
  const [activeChatId, setActiveChatId] = useState<string>('u2');

  const currentUser = useMemo(() => users.find(u => u.id === currentUserId), [users, currentUserId]);

  useEffect(() => {
    const interval = setInterval(() => {
      const oneDayAgo = Date.now() - 24 * 60 * 60 * 1000;
      setPosts(prev => prev.filter(p => !p.isStory || p.createdAt > oneDayAgo));
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const handlePost = (text: string, image?: string, isStory: boolean = false) => {
    if (!currentUser) return;
    const newPost: Post = {
      id: `p-${Date.now()}`,
      authorId: currentUser.id,
      text,
      image,
      createdAt: Date.now(),
      likes: 0,
      comments: 0,
      isStory,
    };
    setPosts([newPost, ...posts]);
  };

  const handleToggleLike = (postId: string) => {
    if (!currentUser) return;
    const hasLiked = currentUser.likedPostIds?.includes(postId);
    
    // Update User liked list
    setUsers(prev => prev.map(u => {
      if (u.id === currentUserId) {
        const newList = hasLiked 
          ? (u.likedPostIds || []).filter(id => id !== postId)
          : [...(u.likedPostIds || []), postId];
        return { ...u, likedPostIds: newList };
      }
      return u;
    }));

    // Update Post like count
    setPosts(prev => prev.map(p => {
      if (p.id === postId) {
        return { ...p, likes: hasLiked ? Math.max(0, p.likes - 1) : p.likes + 1 };
      }
      return p;
    }));
  };

  const handleAddComment = (postId: string, text: string) => {
    if (!currentUser) return;
    const newComment: Comment = {
      id: `c-${Date.now()}`,
      postId,
      authorId: currentUserId,
      text,
      createdAt: Date.now()
    };
    setComments(prev => [newComment, ...prev]);
    setPosts(prev => prev.map(p => p.id === postId ? { ...p, comments: p.comments + 1 } : p));
  };

  const handleFollow = (targetId: string) => {
    setUsers(prev => prev.map(u => {
      if (u.id === currentUserId) {
        const isFollowing = u.followingIds?.includes(targetId);
        return {
          ...u,
          followingIds: isFollowing 
            ? u.followingIds?.filter(id => id !== targetId)
            : [...(u.followingIds || []), targetId]
        };
      }
      return u;
    }));
  };

  const updateProfile = (updates: Partial<User>) => {
    setUsers(prev => prev.map(u => u.id === currentUserId ? { ...u, ...updates } : u));
  };

  const handleSendMessage = (text: string) => {
    const newMessage: Message = {
      id: `m-${Date.now()}`,
      senderId: currentUserId,
      receiverId: activeChatId,
      text,
      createdAt: Date.now(),
    };
    setMessages([...messages, newMessage]);
    
    setTimeout(() => {
      const reply: Message = {
        id: `m-reply-${Date.now()}`,
        senderId: activeChatId,
        receiverId: currentUserId,
        text: `Echo: ${text}`,
        createdAt: Date.now(),
      };
      setMessages(prev => [...prev, reply]);
      setNotifications(prev => [{
        id: `n-${Date.now()}`,
        type: 'message',
        userId: activeChatId,
        text: 'replied to you',
        createdAt: Date.now(),
        read: false
      }, ...prev]);
    }, 2000);
  };

  const filteredPosts = useMemo(() => {
    const base = searchQuery 
      ? posts.filter(p => p.text.toLowerCase().includes(searchQuery.toLowerCase()))
      : posts.filter(p => !p.isStory);
    return base;
  }, [posts, searchQuery]);

  const filteredUsers = useMemo(() => {
    if (!searchQuery) return [];
    return users.filter(u => 
      u.displayName.toLowerCase().includes(searchQuery.toLowerCase()) || 
      u.username.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [users, searchQuery]);

  if (!currentUser) return null;

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Navbar onSearch={setSearchQuery} currentUser={currentUser} onUpdateAvatar={(url) => updateProfile({avatar: url})} onNavigate={setView} />
      
      <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr_320px] gap-6 mt-6">
        <SidebarLeft currentUser={currentUser} onNavigate={setView} activeView={view} users={users} />
        
        <main className="min-h-[70vh]">
          {view === 'home' && (
            <Feed 
              posts={filteredPosts} 
              onPost={handlePost} 
              onDelete={(id) => setPosts(p => p.filter(x => x.id !== id))} 
              onLike={handleToggleLike}
              onComment={handleAddComment}
              allComments={comments}
              users={users} 
              currentUser={currentUser}
              searchResults={{ users: filteredUsers }}
              isSearching={!!searchQuery}
            />
          )}

          {view === 'profile' && (
            <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm">
              <div className={`h-32 w-full ${currentUser.bannerColor || 'bg-orange-500'}`} />
              <div className="p-6 -mt-16 flex flex-col items-start gap-4">
                <div className="relative group">
                  <img src={currentUser.avatar} className="w-24 h-24 rounded-2xl border-4 border-white object-cover shadow-lg" alt="" />
                  <label className="absolute inset-0 flex items-center justify-center bg-black/40 text-white opacity-0 group-hover:opacity-100 rounded-2xl cursor-pointer">
                    <input type="file" className="hidden" onChange={(e) => {
                      const f = e.target.files?.[0];
                      if(f) {
                        const r = new FileReader();
                        r.onload = () => updateProfile({avatar: r.result as string});
                        r.readAsDataURL(f);
                      }
                    }} />
                    Edit
                  </label>
                </div>
                <div className="w-full">
                  <input 
                    className="text-2xl font-bold bg-transparent border-b border-transparent hover:border-gray-200 focus:border-orange-500 focus:outline-none w-full"
                    defaultValue={currentUser.displayName}
                    onBlur={(e) => updateProfile({displayName: e.target.value})}
                  />
                  <input 
                    className="text-gray-500 bg-transparent border-b border-transparent hover:border-gray-200 focus:border-orange-500 focus:outline-none w-full mb-2"
                    defaultValue={`@${currentUser.username}`}
                    onBlur={(e) => updateProfile({username: e.target.value.replace('@', '')})}
                  />
                  <textarea 
                    className="text-gray-700 bg-transparent border border-transparent hover:border-gray-200 focus:border-orange-500 focus:outline-none w-full p-1 rounded-lg"
                    defaultValue={currentUser.bio}
                    onBlur={(e) => updateProfile({bio: e.target.value})}
                  />
                </div>
                
                <div className="mt-4 w-full">
                  <p className="text-xs font-bold text-gray-400 uppercase mb-2">Theme Banner</p>
                  <div className="flex gap-2">
                    {['bg-orange-500', 'bg-blue-600', 'bg-emerald-500', 'bg-rose-500', 'bg-purple-600', 'bg-slate-800'].map(c => (
                      <button key={c} onClick={() => updateProfile({bannerColor: c})} className={`w-8 h-8 rounded-full ${c} ${currentUser.bannerColor === c ? 'ring-2 ring-offset-2 ring-gray-400' : ''}`} />
                    ))}
                  </div>
                </div>

                <div className="pt-6 border-t border-gray-100 w-full mt-4 flex justify-between items-center">
                  <div className="flex gap-6">
                    <div className="text-center"><p className="font-bold">{currentUser.followingIds?.length || 0}</p><p className="text-xs text-gray-400 uppercase">Following</p></div>
                    <div className="text-center"><p className="font-bold">2.4k</p><p className="text-xs text-gray-400 uppercase">Followers</p></div>
                  </div>
                  <button onClick={() => setShowDeleteConfirm(true)} className="text-red-600 text-sm font-bold hover:underline">Delete Account</button>
                </div>
              </div>
            </div>
          )}

          {view === 'messages' && (
            <div className="bg-white rounded-2xl border border-gray-100 shadow-sm overflow-hidden flex h-[70vh]">
              <div className="w-1/3 border-r border-gray-100 overflow-y-auto">
                <div className="p-4 border-b border-gray-50 font-bold bg-gray-50/50">Chats</div>
                {users.filter(u => u.id !== currentUserId).map(u => (
                  <button 
                    key={u.id} 
                    onClick={() => setActiveChatId(u.id)}
                    className={`w-full p-4 flex gap-3 hover:bg-gray-50 transition-colors ${activeChatId === u.id ? 'bg-orange-50/50' : ''}`}
                  >
                    <img src={u.avatar} className="w-10 h-10 rounded-full" alt="" />
                    <div className="text-left overflow-hidden">
                      <p className="font-bold text-sm truncate">{u.displayName}</p>
                      <p className="text-xs text-gray-400 truncate">Tap to open</p>
                    </div>
                  </button>
                ))}
              </div>
              <div className="flex-1 flex flex-col bg-gray-50/30">
                <div className="p-4 bg-white border-b border-gray-100 font-bold flex items-center gap-3">
                  <img src={users.find(u => u.id === activeChatId)?.avatar} className="w-8 h-8 rounded-full" alt="" />
                  {users.find(u => u.id === activeChatId)?.displayName}
                </div>
                <div className="flex-1 overflow-y-auto p-4 space-y-4">
                  {messages.filter(m => (m.senderId === currentUserId && m.receiverId === activeChatId) || (m.senderId === activeChatId && m.receiverId === currentUserId)).map(m => (
                    <div key={m.id} className={`flex ${m.senderId === currentUserId ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-[80%] p-3 rounded-2xl text-sm ${m.senderId === currentUserId ? 'bg-orange-500 text-white rounded-tr-none shadow-md' : 'bg-white text-gray-800 rounded-tl-none border border-gray-100 shadow-sm'}`}>
                        {m.text}
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-4 bg-white border-t border-gray-100">
                  <input 
                    type="text" 
                    placeholder="Type your message..." 
                    className="w-full p-3 bg-gray-100 rounded-xl focus:outline-none"
                    onKeyDown={(e) => {
                      if(e.key === 'Enter') {
                        handleSendMessage(e.currentTarget.value);
                        e.currentTarget.value = '';
                      }
                    }}
                  />
                </div>
              </div>
            </div>
          )}
        </main>
        
        <SidebarRight 
          stories={posts.filter(p => p.isStory)} 
          onLikeStory={handleToggleLike}
          onDeleteStory={(id) => setPosts(p => p.filter(x => x.id !== id))}
          onComment={handleAddComment}
          allComments={comments}
          notifications={notifications}
          suggestedUsers={users.filter(u => u.id !== currentUser.id)}
          users={users}
          currentUser={currentUser}
          onFollow={handleFollow}
        />
      </div>

      {showDeleteConfirm && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl p-6 max-w-sm w-full shadow-2xl">
            <h3 className="text-xl font-bold mb-2">Delete everything?</h3>
            <p className="text-gray-500 mb-6">This will erase your T-Line presence permanently.</p>
            <div className="flex gap-3">
              <button onClick={() => setShowDeleteConfirm(false)} className="flex-1 py-2 rounded-xl bg-gray-100 font-bold">Cancel</button>
              <button onClick={() => window.location.reload()} className="flex-1 py-2 rounded-xl bg-red-600 text-white font-bold">Delete</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
