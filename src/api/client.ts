// Using a lightweight fetch-based client instead of axios to avoid dependency issues

interface RequestConfig extends RequestInit {
  params?: Record<string, string | number | boolean | null | undefined>;
}

const BASE_URL = 'https://jsonplaceholder.typicode.com';
export const buildUrl = (url: string, params?: RequestConfig['params']) => {
  const fullUrl = url.startsWith('http') ? url : `${BASE_URL}${url}`;
  if (!params) return fullUrl;

  const searchParams = new URLSearchParams();
  Object.entries(params).forEach(([key, value]) => {
    if (value !== null && value !== undefined) {
      searchParams.append(key, String(value));
    }
  });

  const queryString = searchParams.toString();
  return queryString ? `${fullUrl}?${queryString}` : fullUrl;
};

export const withTimeout = (promise: Promise<Response>, timeout: number) => {
  return new Promise<Response>((resolve, reject) => {
    const timer = setTimeout(() => {
      reject({ message: 'Network timeout. Please try again.' });
    }, timeout);

    promise
      .then((res) => {
        clearTimeout(timer);
        resolve(res);
      })
      .catch((err) => {
        clearTimeout(timer);
        reject(err);
      });
  });
};

import axios from 'axios';

export const apiClient = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});
