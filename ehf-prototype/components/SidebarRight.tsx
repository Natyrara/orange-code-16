
import React, { useState } from 'react';
import { Post, Notification, User, Comment } from '../types';

interface SidebarRightProps {
  stories: Post[];
  onLikeStory: (id: string) => void;
  onDeleteStory: (id: string) => void;
  onComment: (postId: string, text: string) => void;
  allComments: Comment[];
  notifications: Notification[];
  suggestedUsers: User[];
  users: User[];
  currentUser: User;
  onFollow: (id: string) => void;
}

const SidebarRight: React.FC<SidebarRightProps> = ({ 
  stories, onLikeStory, onDeleteStory, onComment, allComments, notifications, suggestedUsers, users, currentUser, onFollow 
}) => {
  const [viewingStoryId, setViewingStoryId] = useState<string | null>(null);
  const [showStoryComments, setShowStoryComments] = useState(false);
  const [storyCommentInput, setStoryCommentInput] = useState('');

  const currentViewedStory = viewingStoryId ? stories.find(s => s.id === viewingStoryId) : null;
  const isLiked = currentViewedStory && currentUser.likedPostIds?.includes(currentViewedStory.id);
  const storyComments = currentViewedStory ? allComments.filter(c => c.postId === currentViewedStory.id) : [];

  const handleToggleStoryLike = (id: string) => {
    onLikeStory(id);
  };

  const handleDelete = (id: string) => {
    onDeleteStory(id);
    setViewingStoryId(null);
  };

  const handleSendStoryComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!storyCommentInput.trim() || !currentViewedStory) return;
    onComment(currentViewedStory.id, storyCommentInput);
    setStoryCommentInput('');
  };

  return (
    <aside className="space-y-6">
      {/* Stories List */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
        <h3 className="font-bold text-sm text-gray-900 mb-4">Live Stories</h3>
        <div className="flex gap-3 overflow-x-auto pb-2 scrollbar-hide">
          {stories.length === 0 && <p className="text-xs text-gray-400 italic">No stories active</p>}
          {stories.map(story => {
            const author = users.find(u => u.id === story.authorId);
            return (
              <div 
                key={story.id} 
                onClick={() => setViewingStoryId(story.id)}
                className="flex-shrink-0 w-16 h-16 rounded-2xl p-0.5 border-2 border-orange-400 cursor-pointer hover:scale-105 transition-transform bg-white shadow-sm"
              >
                <img src={author?.avatar} className="w-full h-full rounded-[14px] object-cover" alt="" />
              </div>
            );
          })}
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
        <h3 className="font-bold text-sm text-gray-900 mb-4">Activity</h3>
        <div className="space-y-4">
          {notifications.map(n => {
            const actor = users.find(u => u.id === n.userId);
            return (
              <div key={n.id} className="flex gap-3 items-start group">
                <img src={actor?.avatar} className="w-8 h-8 rounded-full border border-gray-100" alt="" />
                <div className="flex-1 min-w-0">
                  <p className="text-xs text-gray-800 leading-tight">
                    <span className="font-bold">{actor?.displayName}</span> {n.text}
                  </p>
                  <span className="text-[10px] text-gray-400">{new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Suggested */}
      <div className="bg-white rounded-2xl border border-gray-100 p-4 shadow-sm">
        <h3 className="font-bold text-sm text-gray-900 mb-4">Suggested</h3>
        <div className="space-y-4">
          {suggestedUsers.map(u => {
            const isFollowing = currentUser.followingIds?.includes(u.id);
            return (
              <div key={u.id} className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 min-w-0">
                  <img src={u.avatar} className="w-8 h-8 rounded-full bg-gray-100" alt="" />
                  <div className="truncate">
                    <p className="text-xs font-bold truncate">{u.displayName}</p>
                    <p className="text-[10px] text-gray-400 truncate">@{u.username}</p>
                  </div>
                </div>
                <button 
                  onClick={() => onFollow(u.id)}
                  className={`text-[10px] font-bold px-3 py-1 rounded-full transition-colors whitespace-nowrap ${
                    isFollowing ? 'bg-gray-100 text-gray-500' : 'bg-orange-500 text-white hover:bg-orange-600'
                  }`}
                >
                  {isFollowing ? 'Following' : 'Follow'}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Story Modal */}
      {currentViewedStory && (
        <div className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-300">
          <button 
            onClick={() => { setViewingStoryId(null); setShowStoryComments(false); }} 
            className="absolute top-6 right-6 text-white/50 hover:text-white text-4xl transition-colors z-[110]"
          >
            &times;
          </button>
          
          <div className="max-w-[320px] w-full max-h-[80vh] aspect-[9/16] bg-slate-900 rounded-[2.5rem] overflow-hidden relative border border-white/10 shadow-2xl flex flex-col">
             {/* Progress Bar Top */}
             <div className="absolute top-4 left-4 right-4 h-1 bg-white/20 rounded-full overflow-hidden z-20">
                <div className="h-full bg-white w-full animate-[story-progress_5s_linear_infinite]" />
             </div>

             <div className="absolute top-8 left-0 w-full p-4 flex items-center gap-3 z-10">
                <img src={users.find(u => u.id === currentViewedStory.authorId)?.avatar} className="w-10 h-10 rounded-full border-2 border-orange-400 p-0.5 bg-white shadow-lg" alt="" />
                <div className="flex-1">
                  <p className="text-white text-sm font-bold drop-shadow-md">{users.find(u => u.id === currentViewedStory.authorId)?.displayName}</p>
                  <p className="text-white/60 text-xs drop-shadow-sm">Story</p>
                </div>
             </div>

             <div className="flex-1 flex flex-col items-center justify-center p-8 bg-gradient-to-br from-indigo-900 to-slate-900 relative">
                {showStoryComments ? (
                  <div className="w-full h-full flex flex-col animate-in slide-in-from-bottom-4 duration-300 pt-16">
                    <h4 className="text-white text-xs font-bold mb-4 flex items-center gap-2">
                       <span>💬</span> Comments ({storyComments.length})
                    </h4>
                    <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
                      {storyComments.length === 0 && <p className="text-white/40 text-[10px] italic">No comments yet</p>}
                      {storyComments.map(c => {
                        const commenter = users.find(u => u.id === c.authorId);
                        return (
                          <div key={c.id} className="flex gap-2 bg-white/5 p-2 rounded-xl border border-white/5">
                            <img src={commenter?.avatar} className="w-5 h-5 rounded-full" alt="" />
                            <div>
                               <p className="text-white/50 text-[10px] font-bold">{commenter?.displayName}</p>
                               <p className="text-white text-xs">{c.text}</p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                    <form onSubmit={handleSendStoryComment} className="mt-4 flex gap-2">
                       <input 
                         type="text" 
                         autoFocus
                         placeholder="Reply..." 
                         className="flex-1 bg-white/10 border border-white/10 rounded-full px-4 py-2 text-xs text-white focus:outline-none focus:ring-1 focus:ring-orange-500"
                         value={storyCommentInput}
                         onChange={(e) => setStoryCommentInput(e.target.value)}
                       />
                       <button className="bg-orange-500 text-white p-2 rounded-full"><svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" /></svg></button>
                    </form>
                    <button onClick={() => setShowStoryComments(false)} className="mt-4 text-white/40 text-[10px] hover:text-white uppercase font-bold tracking-widest self-center">Back to Story</button>
                  </div>
                ) : (
                  <p className="text-white text-xl font-medium text-center leading-relaxed italic drop-shadow-lg animate-in zoom-in duration-300">
                    "{currentViewedStory.text}"
                  </p>
                )}
             </div>

             {/* Footer Actions */}
             <div className="p-6 bg-gradient-to-t from-black/80 to-transparent flex flex-col gap-3">
                <div className="flex gap-2">
                  {currentViewedStory.authorId === currentUser.id ? (
                    <button 
                      onClick={() => handleDelete(currentViewedStory.id)} 
                      className="flex-1 py-3 bg-red-600/90 hover:bg-red-600 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg"
                    >
                      Delete
                    </button>
                  ) : (
                    <>
                      <button 
                        onClick={() => handleToggleStoryLike(currentViewedStory.id)} 
                        className={`flex-1 py-3 rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg group ${isLiked ? 'bg-red-500 text-white' : 'bg-white/10 text-white hover:bg-white/20'}`}
                      >
                        <svg className={`w-5 h-5 group-active:scale-150 transition-transform ${isLiked ? 'fill-current' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                        </svg>
                        {currentViewedStory.likes}
                      </button>
                      <button 
                        onClick={() => setShowStoryComments(!showStoryComments)}
                        className={`flex-1 py-3 bg-white/10 hover:bg-white/20 text-white rounded-2xl font-bold transition-all flex items-center justify-center gap-2 shadow-lg ${showStoryComments ? 'bg-orange-500 text-white' : ''}`}
                      >
                        💬 {currentViewedStory.comments}
                      </button>
                    </>
                  )}
                </div>
             </div>
          </div>
        </div>
      )}

      <style>{`
        @keyframes story-progress {
          from { width: 0%; }
          to { width: 100%; }
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </aside>
  );
};

export default SidebarRight;
