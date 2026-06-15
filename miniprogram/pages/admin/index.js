const { authAPI } = require('../../utils/api');

Page({
  data: {
    loggedIn: false,
    username: '',
    password: '',
    error: '',
    loading: false
  },

  onLoad: function () {
    this.checkLoginStatus();
  },

  checkLoginStatus: function () {
    const token = wx.getStorageSync('token');
    const userInfo = wx.getStorageSync('userInfo');
    if (token && userInfo) {
      this.setData({ loggedIn: true });
    } else {
      this.setData({ loggedIn: false });
    }
  },

  onUsernameInput: function (e) {
    this.setData({ username: e.detail.value });
  },

  onPasswordInput: function (e) {
    this.setData({ password: e.detail.value });
  },

  handleLogin: function () {
    if (!this.data.username || !this.data.password) {
      this.setData({ error: '请输入用户名和密码' });
      return;
    }

    this.setData({ loading: true, error: '' });

    authAPI.login({
      username: this.data.username,
      password: this.data.password
    }).then((res) => {
      wx.setStorageSync('token', res.token);
      return authAPI.getCurrentUser();
    }).then((userInfo) => {
      wx.setStorageSync('userInfo', userInfo);
      this.setData({ loggedIn: true, username: '', password: '' });
      wx.showToast({ title: '登录成功', icon: 'success' });
    }).catch((err) => {
      this.setData({ error: err.error || '登录失败' });
    }).finally(() => {
      this.setData({ loading: false });
    });
  },

  handleLogout: function () {
    wx.removeStorageSync('token');
    wx.removeStorageSync('userInfo');
    this.setData({ loggedIn: false });
  },

  goToCreateArticle: function () {
    wx.navigateTo({
      url: '/pages/admin/article/create'
    });
  },

  goToArticleList: function () {
    wx.navigateTo({
      url: '/pages/admin/article/list'
    });
  },

  goToCategoryList: function () {
    wx.navigateTo({
      url: '/pages/admin/category/list'
    });
  },

  goToRegister: function () {
    wx.navigateTo({
      url: '/pages/register/index'
    });
  }
});