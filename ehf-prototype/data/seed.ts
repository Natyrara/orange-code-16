
import { User, Post, Notification, Message } from '../types';

export const initialUsers: User[] = [
  {
    id: 'u1',
    username: 'Ali Kelmendi',
    displayName: 'Shmfu "Ali Kelmendi"',
    bio: 'Make the internet a safer place!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Bob',
    bannerColor: 'bg-orange-500',
    followingIds: ['u2'],
    isCurrentUser: true
  },
  {
    id: 'u2',
    username: 'Alice',
    displayName: 'Alice_Johnson',
    bio: 'Stop digital violance',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Alice',
    bannerColor: 'bg-purple-500',
    followingIds: ['u1', 'u3']
  },
  {
    id: 'u3',
    username: 'john_smith',
    displayName: 'John smith',
    bio: 'Digital violance protester!',
    avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=John',
    bannerColor: 'bg-blue-600',
    followingIds: []
  },
  {
      id: 'u4',
      username: 'sarah_m',
      displayName: 'Sarah Miller',
      bio: 'No more online bullying!',
      avatar: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Sarah',
      bannerColor: 'bg-emerald-500',
      followingIds: []
  }
];

export const initialPosts: Post[] = [
  {
    id: 'p1',
    authorId: 'u2',
    text: 'a little sneak peak from my latest photography session! #beautifulscenery',
    image: 'https://picsum.photos/seed/art/600/400',
    createdAt: Date.now() - 3600000,
    likes: 42,
    comments: 5,
    isStory: false
  },
  {
    id: 'p2',
    authorId: 'u1',
    text: 'Reminder to wear orange for orange code 16 everyone!! #stopdigitalviolance',
    createdAt: Date.now() - 7200000,
    likes: 12,
    comments: 2,
    isStory: false
  },
  {
    id: 's1',
    authorId: 'u2',
    text: 'Morning vibes! ☀️',
    createdAt: Date.now() - 500000,
    likes: 3,
    comments: 0,
    isStory: true
  },
  {
    id: 's2',
    authorId: 'u3',
    text: 'Just came back from protesting!',
    createdAt: Date.now() - 1000000,
    likes: 1,
    comments: 0,
    isStory: true
  }
];

export const initialNotifications: Notification[] = [
  {
    id: 'n1',
    type: 'like',
    userId: 'u2',
    text: 'liked your recent chirp',
    createdAt: Date.now() - 1800000,
    read: false
  },
  {
    id: 'n2',
    type: 'message',
    userId: 'u2',
    text: 'sent you a direct message',
    createdAt: Date.now() - 3600000,
    read: true
  }
];

export const initialMessages: Message[] = [
  {
    id: 'm1',
    senderId: 'u2',
    receiverId: 'u1',
    text: 'Hii! How are you?',
    createdAt: Date.now() - 10000000
  },
  {
    id: 'm2',
    senderId: 'u1',
    receiverId: 'u2',
    text: 'Im feeling great, thanks for asking what about you?>',
    createdAt: Date.now() - 9500000
  },
  {
    id: 'm3',
    senderId: 'u2',
    receiverId: 'u1',
    text: 'Same here all though i do have work now so byee!',
    createdAt: Date.now() - 5000000
  }
];
