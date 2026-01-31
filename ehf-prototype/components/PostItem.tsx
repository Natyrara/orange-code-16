
import React, { useState, useRef } from 'react';
import { Post, User, Comment } from '../types';

interface PostItemProps {
  post: Post;
  author: User;
  currentUser: User;
  onDelete: (id: string) => void;
  onLike: (id: string) => void;
  onComment: (postId: string, text: string) => void;
  comments: Comment[];
  users: User[];
}

const PostItem: React.FC<PostItemProps> = ({ post, author, currentUser, onDelete, onLike, onComment, comments, users }) => {
  const [hoverProgress, setHoverProgress] = useState(0);
  const [showTrash, setShowTrash] = useState(false);
  const [isCommenting, setIsCommenting] = useState(false);
  const [commentInput, setCommentInput] = useState('');
  const timerRef = useRef<any>(null);
  
  const isOwn = currentUser.id === author.id;
  const isLiked = currentUser.likedPostIds?.includes(post.id);

  const handleMouseEnter = () => {
    // Hover logic only applies to your own posts for the deletion timer
    if (!isOwn) return;

    const startTime = Date.now();
    const duration = 5000; // 5 seconds to show delete option
    
    timerRef.current = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const progress = Math.min((elapsed / duration) * 100, 100);
      setHoverProgress(progress);
      
      if (progress >= 100) {
        setShowTrash(true);
        clearInterval(timerRef.current);
      }
    }, 50);
  };

  const handleMouseLeave = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    setHoverProgress(0);
    setShowTrash(false);
  };

  const handleSendComment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentInput.trim()) return;
    onComment(post.id, commentInput);
    setCommentInput('');
  };

  return (
    <div 
      className="bg-white border border-gray-100 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-all relative group mb-4"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* T-Line Progress Bar - Only for your own posts */}
      {isOwn && (
        <div className="absolute top-0 left-0 h-1 bg-gray-100 w-full z-10">
          <div 
            className="h-full bg-gradient-to-r from-orange-400 to-orange-600 transition-all duration-75" 
            style={{ width: `${hoverProgress}%` }} 
          />
        </div>
      )}

      <div className="p-4 pt-5">
        <div className="flex gap-3">
          <img src={author.avatar} alt="" className="w-12 h-12 rounded-xl object-cover shadow-sm" />
          <div className="flex-1 min-w-0">
            <div className="flex items-center justify-between">
              <div className="flex flex-col">
                <span className="font-bold text-gray-900">{author.displayName}</span>
                <span className="text-gray-400 text-xs">@{author.username}</span>
              </div>
              <span className="text-gray-300 text-xs">{new Date(post.createdAt).toLocaleDateString()}</span>
            </div>
            <p className="mt-3 text-gray-800 leading-relaxed text-sm whitespace-pre-wrap">{post.text}</p>
            {post.image && (
              <div className="mt-4 rounded-xl overflow-hidden border border-gray-100">
                <img src={post.image} alt="" className="w-full h-auto max-h-[400px] object-cover" />
              </div>
            )}
            
            <div className="mt-4 flex items-center gap-6 text-gray-400">
              {/* Comment Button */}
              <button 
                onClick={() => setIsCommenting(!isCommenting)}
                className={`flex items-center gap-1.5 text-xs font-bold transition-colors ${isCommenting ? 'text-orange-500' : 'hover:text-orange-500'}`}
              >
                <span className={`w-6 h-6 rounded flex items-center justify-center ${isCommenting ? 'bg-orange-100' : 'bg-orange-50'}`}>💬</span>
                {post.comments}
              </button>
              
              {/* Like Button - Functional Toggling */}
              <button 
                onClick={() => onLike(post.id)}
                className={`flex items-center gap-1.5 text-xs font-bold transition-colors ${isLiked ? 'text-red-500' : 'hover:text-red-500'}`}
              >
                <span className={`w-6 h-6 rounded flex items-center justify-center ${isLiked ? 'bg-red-100 text-red-500' : 'bg-red-50'}`}>
                  <svg className={`w-4 h-4 ${isLiked ? 'fill-current' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </span>
                {post.likes}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Comment Section - Displays existing comments and allows new ones */}
      {isCommenting && (
        <div className="bg-gray-50/50 border-t border-gray-100 p-4 animate-in slide-in-from-top-4 duration-300">
          <div className="space-y-4 mb-4 max-h-48 overflow-y-auto scrollbar-hide">
            {comments.length === 0 && <p className="text-xs text-gray-400 italic">No comments yet. Be the first!</p>}
            {comments.map(c => {
              const commenter = users.find(u => u.id === c.authorId);
              return (
                <div key={c.id} className="flex gap-2 animate-in fade-in slide-in-from-left-2">
                  <img src={commenter?.avatar} className="w-6 h-6 rounded-full" alt="" />
                  <div className="bg-white p-2 rounded-xl text-xs shadow-sm flex-1">
                    <p className="font-bold text-[10px] text-gray-500">{commenter?.displayName}</p>
                    <p className="text-gray-800">{c.text}</p>
                  </div>
                </div>
              );
            })}
          </div>
          <form onSubmit={handleSendComment} className="flex gap-2">
            <input 
              type="text" 
              placeholder="Write a comment..." 
              className="flex-1 text-xs bg-white border border-gray-200 rounded-full px-4 py-2 focus:outline-none focus:ring-2 focus:ring-orange-200 transition-all"
              value={commentInput}
              onChange={(e) => setCommentInput(e.target.value)}
            />
            <button className="bg-orange-500 text-white text-[10px] font-bold px-4 py-1.5 rounded-full shadow-lg shadow-orange-100 hover:bg-orange-600 transition-colors">Send</button>
          </form>
        </div>
      )}

      {/* Timed Overlays - Only for your own posts for Deletion */}
      {showTrash && isOwn && (
        <div className="absolute inset-0 bg-white/40 backdrop-blur-[2px] flex items-center justify-center animate-in fade-in duration-200 z-20">
          <button 
            onClick={() => onDelete(post.id)}
            className="p-4 bg-red-600 text-white rounded-full shadow-2xl hover:scale-110 active:scale-95 transition-all animate-in zoom-in"
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
};

export default PostItem;
