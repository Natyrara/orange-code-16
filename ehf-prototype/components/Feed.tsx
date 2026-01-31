
import React, { useState } from 'react';
import { Post, User, Comment } from '../types';
import PostItem from './PostItem';

interface FeedProps {
  posts: Post[];
  users: User[];
  currentUser: User;
  onPost: (text: string, img?: string, isStory?: boolean) => void;
  onDelete: (id: string) => void;
  onLike: (id: string) => void;
  onComment: (postId: string, text: string) => void;
  allComments: Comment[];
  searchResults: { users: User[] };
  isSearching: boolean;
}

const Feed: React.FC<FeedProps> = ({ posts, users, currentUser, onPost, onDelete, onLike, onComment, allComments, searchResults, isSearching }) => {
  const [inputText, setInputText] = useState('');
  const [isStory, setIsStory] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    onPost(inputText, undefined, isStory);
    setInputText('');
    setIsStory(false);
  };

  return (
    <div className="space-y-4">
      {!isSearching && (
        <div className="bg-white p-4 rounded-2xl border border-gray-100 shadow-sm mb-6">
          <form onSubmit={handleSubmit}>
            <div className="flex gap-4">
              <img src={currentUser.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
              <textarea 
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                placeholder="What's on your mind?"
                className="flex-1 bg-gray-50 rounded-xl p-3 text-sm focus:outline-none focus:ring-2 focus:ring-orange-100 transition-all resize-none min-h-[100px]"
              />
            </div>
            <div className="flex items-center justify-between mt-4 pl-14">
              <div className="flex items-center gap-4">
                <button type="button" className="text-gray-400 hover:text-orange-500">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                </button>
                <label className="flex items-center gap-2 cursor-pointer group">
                  <input type="checkbox" checked={isStory} onChange={(e) => setIsStory(e.target.checked)} className="rounded text-orange-500 focus:ring-orange-500 w-4 h-4" />
                  <span className="text-xs text-gray-500 group-hover:text-gray-700 font-medium">Post as story</span>
                </label>
              </div>
              <button 
                type="submit"
                disabled={!inputText.trim()}
                className="bg-orange-500 text-white px-6 py-2 rounded-xl text-sm font-bold shadow-lg shadow-orange-200 hover:bg-orange-600 disabled:opacity-50 disabled:shadow-none transition-all"
              >
                {isStory ? 'Post Story' : 'Chirp'}
              </button>
            </div>
          </form>
        </div>
      )}

      {isSearching && (
        <div className="space-y-4">
          <h2 className="text-lg font-bold text-gray-900 px-1">Search Results</h2>
          {searchResults.users.length > 0 && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {searchResults.users.map(u => (
                <div key={u.id} className="bg-white p-3 rounded-xl border border-gray-100 flex items-center gap-3">
                  <img src={u.avatar} alt="" className="w-10 h-10 rounded-full object-cover" />
                  <div>
                    <p className="font-bold text-sm">{u.displayName}</p>
                    <p className="text-xs text-gray-400">@{u.username}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
          {posts.length === 0 && searchResults.users.length === 0 && (
            <div className="text-center py-12 bg-white rounded-2xl border border-dashed border-gray-200">
               <p className="text-gray-400">No matching users or posts found.</p>
            </div>
          )}
        </div>
      )}

      <div className="space-y-2">
        {posts.map(post => {
          const author = users.find(u => u.id === post.authorId);
          if (!author) return null;
          return (
            <PostItem 
              key={post.id} 
              post={post} 
              author={author} 
              currentUser={currentUser}
              onDelete={onDelete}
              onLike={onLike}
              onComment={onComment}
              comments={allComments.filter(c => c.postId === post.id)}
              users={users}
            />
          );
        })}
      </div>
    </div>
  );
};

export default Feed;
