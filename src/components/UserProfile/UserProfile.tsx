import React from 'react';
import { useUserData } from '../../hooks/useUserData';
import { LoadingSpinner } from '../common/LoadingSpinner';
import { ErrorMessage } from '../common/ErrorMessage';
import { UserProfileSkeleton } from './UserProfileSkeleton';
import { UserPosts } from './UserPosts';
import './UserProfile.css';

interface UserProfileProps {
  userId: string;
}

export const UserProfile: React.FC<UserProfileProps> = ({ userId }) => {
  const {
    user,
    posts,
    isLoading,
    isError,
    error,
    isFetching,
    refetch,
  } = useUserData(userId);

  // Don't render anything if no userId is provided
  if (!userId || userId.trim() === '') {
    return (
      <div className="empty-state">
        <p>Enter a user ID (1-10) to view profile</p>
      </div>
    );
  }

  // Show loading skeleton for first load
  if (isLoading && !isFetching) {
    return <UserProfileSkeleton />;
  }

  // Show error state
  if (isError) {
    const errorMessage = error instanceof Error 
      ? error.message 
      : 'Failed to fetch user data';
    
    return (
      <ErrorMessage 
        message={errorMessage}
        onRetry={refetch}
      />
    );
  }

  // Show user profile
  return (
    <div className="user-profile">
      {isFetching && (
        <div className="fetching-overlay">
          <LoadingSpinner />
        </div>
      )}
      
      {user && (
        <div className="user-header">
          <div className="user-avatar">
            <span className="avatar-placeholder">
              {user.name.charAt(0).toUpperCase()}
            </span>
          </div>
          <div className="user-info">
            <h2 className="user-name">{user.name}</h2>
            <p className="user-username">@{user.username}</p>
            <div className="user-contact">
              <a href={`mailto:${user.email}`} className="user-email">
                📧 {user.email}
              </a>
              <a href={`tel:${user.phone}`} className="user-phone">
                📞 {user.phone}
              </a>
              <a 
                href={`http://${user.website}`} 
                target="_blank" 
                rel="noopener noreferrer"
                className="user-website"
              >
                🌐 {user.website}
              </a>
            </div>
            <div className="user-company">
              <strong>Company:</strong> {user.company.name}
            </div>
            <div className="user-address">
              <strong>Location:</strong> {user.address.city}, {user.address.street}
            </div>
          </div>
        </div>
      )}

      {posts && <UserPosts posts={posts} isLoading={isLoading} />}
    </div>
  );
};