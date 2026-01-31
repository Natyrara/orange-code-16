
export interface User {
  id: string;
  username: string;
  displayName: string;
  bio: string;
  avatar: string;
  bannerColor?: string;
  followingIds?: string[];
  likedPostIds?: string[]; // Track which posts the user has liked
  isCurrentUser?: boolean;
}

export interface Comment {
  id: string;
  postId: string;
  authorId: string;
  text: string;
  createdAt: number;
}

export interface Post {
  id: string;
  authorId: string;
  text: string;
  image?: string;
  createdAt: number;
  likes: number;
  isStory: boolean;
  comments: number;
}

export interface Notification {
  id: string;
  type: 'like' | 'comment' | 'message' | 'system';
  userId?: string;
  text: string;
  createdAt: number;
  read: boolean;
}

export interface Message {
  id: string;
  senderId: string;
  receiverId: string;
  text: string;
  createdAt: number;
}
