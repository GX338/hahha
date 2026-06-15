
import axios from 'axios';
import { Article, Category, PageResponse, LoginRequest, LoginResponse, User } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || '/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  login: (data: LoginRequest): Promise<LoginResponse> =>
    api.post('/auth/login', data).then((res) => res.data),
  
  register: (data: { username: string; password: string; email: string }): Promise<User> =>
    api.post('/auth/register', data).then((res) => res.data),
  
  getCurrentUser: (): Promise<User> =>
    api.get('/auth/me').then((res) => res.data),
};

export const articleAPI = {
  getPublishedArticles: (page: number = 0, size: number = 10): Promise<PageResponse<Article>> =>
    api.get('/articles/public', { params: { page, size } }).then((res) => res.data),
  
  getArticleById: (id: number): Promise<Article> =>
    api.get(`/articles/public/${id}`).then((res) => res.data),
  
  getArticlesByCategory: (categoryId: number, page: number = 0, size: number = 10): Promise<PageResponse<Article>> =>
    api.get(`/articles/public/category/${categoryId}`, { params: { page, size } }).then((res) => res.data),
  
  getLatestArticles: (): Promise<Article[]> =>
    api.get('/articles/public/latest').then((res) => res.data),
  
  createArticle: (data: { title: string; content: string; summary?: string; coverImage?: string; categoryId?: number; published?: boolean }): Promise<Article> =>
    api.post('/articles', data).then((res) => res.data),
  
  updateArticle: (id: number, data: { title: string; content: string; summary?: string; coverImage?: string; categoryId?: number; published?: boolean }): Promise<Article> =>
    api.put(`/articles/${id}`, data).then((res) => res.data),
  
  deleteArticle: (id: number): Promise<void> =>
    api.delete(`/articles/${id}`).then((res) => res.data),
};

export const categoryAPI = {
  getAllCategories: (): Promise<Category[]> =>
    api.get('/categories/public').then((res) => res.data),
  
  getCategoryById: (id: number): Promise<Category> =>
    api.get(`/categories/public/${id}`).then((res) => res.data),
  
  createCategory: (data: { name: string; description?: string }): Promise<Category> =>
    api.post('/categories', data).then((res) => res.data),
  
  updateCategory: (id: number, data: { name: string; description?: string }): Promise<Category> =>
    api.put(`/categories/${id}`, data).then((res) => res.data),
  
  deleteCategory: (id: number): Promise<void> =>
    api.delete(`/categories/${id}`).then((res) => res.data),
};

export default api;
