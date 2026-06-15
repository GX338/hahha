
const API_BASE_URL = 'http://127.0.0.1:8080/api';

const request = (url, method = 'GET', data = {}, header = {}) => {
  const token = wx.getStorageSync('token');
  if (token) {
    header.Authorization = `Bearer ${token}`;
  }

  return new Promise((resolve, reject) => {
    wx.request({
      url: `${API_BASE_URL}${url}`,
      method,
      data,
      header: {
        'content-type': 'application/json',
        ...header
      },
      success: (res) => {
        if (res.statusCode === 200) {
          resolve(res.data);
        } else {
          reject(res.data);
        }
      },
      fail: (err) => {
        reject(err);
      }
    });
  });
};

export const articleAPI = {
  getPublishedArticles: (page = 0, size = 10) => {
    return request(`/articles/public?page=${page}&size=${size}`);
  },
  getArticleById: (id) => {
    return request(`/articles/public/${id}`);
  },
  getArticlesByCategory: (categoryId, page = 0, size = 10) => {
    return request(`/articles/public/category/${categoryId}?page=${page}&size=${size}`);
  },
  getLatestArticles: () => {
    return request('/articles/public/latest');
  },
  createArticle: (data) => {
    return request('/articles', 'POST', data);
  },
  updateArticle: (id, data) => {
    return request(`/articles/${id}`, 'PUT', data);
  },
  deleteArticle: (id) => {
    return request(`/articles/${id}`, 'DELETE');
  }
};

export const categoryAPI = {
  getAllCategories: () => {
    return request('/categories/public');
  },
  getCategoryById: (id) => {
    return request(`/categories/public/${id}`);
  },
  createCategory: (data) => {
    return request('/categories', 'POST', data);
  },
  updateCategory: (id, data) => {
    return request(`/categories/${id}`, 'PUT', data);
  },
  deleteCategory: (id) => {
    return request(`/categories/${id}`, 'DELETE');
  }
};

export const authAPI = {
  login: (data) => {
    return request('/auth/login', 'POST', data);
  },
  register: (data) => {
    return request('/auth/register', 'POST', data);
  },
  getCurrentUser: () => {
    return request('/auth/me');
  }
};
