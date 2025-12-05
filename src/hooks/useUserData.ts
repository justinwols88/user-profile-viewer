import { useQuery } from '@tanstack/react-query';
import { fetchUser, fetchUserPosts } from '../api/endpoints';

interface ApiError {
  message: string;
  status?: number;
  response?: {
    status: number;
  };
}

export const useUserData = (userId: string) => {
  // Fetch user data
  const userQuery = useQuery({
    queryKey: ['user', userId],
    queryFn: () => fetchUser(userId),
    enabled: !!userId && !isNaN(parseInt(userId)),
    retry: (failureCount, error: ApiError) => {
      // Don't retry on 404 errors
      if (error?.response?.status === 404) return false;
      return failureCount < 2;
    },
  });

  // Fetch user posts (dependent query)
  const postsQuery = useQuery({
    queryKey: ['posts', userId],
    queryFn: () => fetchUserPosts(userId),
    enabled: !!userQuery.data && userQuery.isSuccess,
  });

  return {
    user: userQuery.data,
    posts: postsQuery.data,
    isLoading: userQuery.isLoading || (userQuery.isSuccess && postsQuery.isLoading),
    isError: userQuery.isError || postsQuery.isError,
    error: userQuery.error || postsQuery.error,
    isFetching: userQuery.isFetching || postsQuery.isFetching,
    refetch: () => {
      userQuery.refetch();
      postsQuery.refetch();
    },
  };
};