import React from 'react';
import type { Post } from '../../types'; // Use type-only import
import './UserPosts.css';

interface UserPostsProps {
  posts: Post[];
  isLoading: boolean;
}

export const UserPosts: React.FC<UserPostsProps> = ({ posts, isLoading }) => {
  if (isLoading) {
    return React.createElement('div', { className: 'posts-loading' }, 'Loading posts...');
  }

  if (!posts || posts.length === 0) {
    return React.createElement('div', { className: 'no-posts' }, 'No posts found for this user.');
  }

  return React.createElement(
    'div',
    { className: 'user-posts' },
    React.createElement('h3', { className: 'posts-title' }, `Posts (${posts.length})`),
    React.createElement(
      'ul',
      { className: 'posts-list', ariaLabel: 'User posts' as unknown as undefined },
      ...posts.map((post) =>
        React.createElement(
          'li',
          { key: post.id, className: 'post-item' },
          React.createElement(
            'article',
            null,
            React.createElement('h4', { className: 'post-title' }, post.title),
            React.createElement('p', { className: 'post-body' }, post.body)
          )
        )
      )
    )
  );
};