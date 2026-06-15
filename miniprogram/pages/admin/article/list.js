
const { articleAPI } = require('../../../utils/api');

Page({
  data: {
    articles: [],
    loading: true
  },

  onLoad: function () {
    this.checkLogin();
  },

  checkLogin: function () {
    const token = wx.getStorageSync('token');
    if (!token) {
      wx.showToast({
        title: '请先登录',
        icon: 'none'
      });
      setTimeout(() => {
        wx.navigateTo({
          url: '/pages/admin/index'
        });
      }, 1500);
      return;
    }
    this.loadArticles();
  },

  onShow: function () {
    this.loadArticles();
  },

  loadArticles: function () {
    this.setData({ loading: true });
    articleAPI.getPublishedArticles(0, 20).then((res) => {
      this.setData({ articles: res.content });
    }).catch(console.error).finally(() => {
      this.setData({ loading: false });
    });
  },

  goToCreate: function () {
    wx.navigateTo({
      url: '/pages/admin/article/create'
    });
  },

  goToEdit: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/admin/article/edit?id=${id}`
    });
  },

  handleDelete: function (e) {
    const id = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这篇文章吗？',
      success: (res) => {
        if (res.confirm) {
          articleAPI.deleteArticle(id).then(() => {
            wx.showToast({
              title: '删除成功',
              icon: 'success'
            });
            this.loadArticles();
          }).catch((err) => {
            wx.showToast({
              title: '删除失败',
              icon: 'none'
            });
          });
        }
      }
    });
  },

  formatDate: function (dateString) {
    const date = new Date(dateString);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
});
