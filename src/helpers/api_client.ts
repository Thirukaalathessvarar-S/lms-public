import axios, { type AxiosRequestConfig } from 'axios';
import { API_BASE_URL, AUTH } from './url_helper';
import type { AuthHandlers, ApiBody } from '../interfaces/types';

// Get base URL from environment or fallback
const baseURL = import.meta.env.VITE_BACKEND_URL || API_BASE_URL;

// Create Axios instance
const apiClient = axios.create({
  baseURL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Set once by store.ts , so this file never imports the store (that would be a circular import)
let authHandlers: AuthHandlers | null = null;

export const setupAuthRefresh = (handlers: AuthHandlers) => {
  authHandlers = handlers;
};

// the interceptor below returns response.data , so each call resolves to the body
// The backend has no refresh route (a login lasts JWT_EXPIRES_IN_SECONDS) , so a 401 outside /auth ends the session
apiClient.interceptors.response.use(
  (response) => response.data,
  (error) => {
    const request = error.config;
    const isAuthCall = request?.url?.startsWith(`/${AUTH}/`);   // a 401 here means a wrong password
    if (error.response?.status === 401 && !isAuthCall && authHandlers?.getAccessToken()) {
      authHandlers.signOut();
    }
    return Promise.reject(error);
  }
);

// GET
export const get = (
  url: string,
  config: AxiosRequestConfig = {}
) => apiClient.get(url, config) as unknown as Promise<ApiBody>;

// POST
export const post = (
  url: string,
  data?: any,
  config: AxiosRequestConfig = {}
) => apiClient.post(url, data, config) as unknown as Promise<ApiBody>;

// PUT
export const put = (
  url: string,
  data?: any,
  config: AxiosRequestConfig = {}
) => apiClient.put(url, data, config) as unknown as Promise<ApiBody>;

// PATCH
export const patch = (
  url: string,
  data?: any,
  config: AxiosRequestConfig = {}
) => apiClient.patch(url, data, config) as unknown as Promise<ApiBody>;

// DELETE
export const del = (
  url: string,
  config: AxiosRequestConfig = {}
) => apiClient.delete(url, config) as unknown as Promise<ApiBody>;

// the storage bucket is another server , so its links get their own instance with no api base url and no token
const uploadClient = axios.create();

// PUT a file to a signed upload link , the content type must be the one the api signed
export const putFile = (
  url: string,
  file: File,
  contentType: string
) => uploadClient.put(url, file, { headers: { 'Content-Type': contentType } });

// GET a signed link as text (a csv table)
export const getText = async (
  url: string
) => {
  const response = await uploadClient.get(url, { responseType: 'text' });
  return response.data as string;
};

// FILE (a pdf download , the interceptor gives back the blob)
export const getFile = (
  url: string,
  config: AxiosRequestConfig = {}
) => apiClient.get(url, { ...config, responseType: 'blob' }) as unknown as Promise<Blob>;
