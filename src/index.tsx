/* @jsxRuntime classic */
/* @jsx React.createElement */
// @ts-ignore: Suppress missing type declarations for 'react'
import React from 'react';
// @ts-ignore: Suppress missing type declarations for 'react-dom/client'
import ReactDOM from 'react-dom/client';
// @ts-ignore: Suppress missing type declarations for '@tanstack/react-query'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
// Devtools import removed to avoid build error when package is unavailable
import App from './App';
import './index.css';

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 5 * 60 * 1000,
      gcTime: 10 * 60 * 1000,
      retry: 2,
      refetchOnWindowFocus: false,
    },
  },
});

const root = ReactDOM.createRoot(
  document.getElementById('root') as HTMLElement
);

root.render(
  <QueryClientProvider client={queryClient}>
    <App />
  </QueryClientProvider>
);