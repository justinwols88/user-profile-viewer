import { apiClient } from './client';
import type { User, Post } from '../types'; // Use type-only import

export const fetchUser = async (userId: string): Promise<User> => {
  const id = parseInt(userId);
  if (isNaN(id) || id < 1) {
    throw new Error('Invalid user ID');
  }

  const response = await apiClient.get<User>(`/users/${id}`);
  return response.data;
};

export const fetchUserPosts = async (userId: string): Promise<Post[]> => {
  const id = parseInt(userId);
  if (isNaN(id) || id < 1) {
    throw new Error('Invalid user ID');
  }

  const response = await apiClient.get<Post[]>(`/posts?userId=${id}`);
  return response.data;
};