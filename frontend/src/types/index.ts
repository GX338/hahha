
export interface User {
  id: number;
  username: string;
  email: string;
  avatar: string | null;
  role: string;
  createdAt: string;
}

export interface Category {
  id: number;
  name: string;
  description: string;
  createdAt: string;
}

export interface Article {
  id: number;
  title: string;
  content: string;
  summary: string;
  coverImage: string | null;
  category: Category | null;
  author: User;
  views: number;
  likes: number;
  published: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PageResponse<T> {
  content: T[];
  page: number;
  size: number;
  totalElements: number;
  totalPages: number;
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  tokenType: string;
  expiresIn: number;
}
