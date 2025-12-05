import React from 'react';
import './UserProfileSkeleton.css';

export const UserProfileSkeleton: React.FC = () => {
  return (
    <div className="user-profile-skeleton">
      <div className="skeleton-header">
        <div className="skeleton-avatar"></div>
        <div className="skeleton-user-info">
          <div className="skeleton-name"></div>
          <div className="skeleton-email"></div>
        </div>
      </div>
      <div className="skeleton-posts">
        <div className="skeleton-post-title"></div>
        <div className="skeleton-post-title"></div>
        <div className="skeleton-post-title"></div>
      </div>
    </div>
  );
};