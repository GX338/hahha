
const { categoryAPI } = require('../../../utils/api');

Page({
  data: {
    categories: [],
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
    this.loadCategories();
  },

  onShow: function () {
    this.loadCategories();
  },

  loadCategories: function () {
    this.setData({ loading: true });
    categoryAPI.getAllCategories().then((categories) => {
      this.setData({ categories: categories });
    }).catch(console.error).finally(() => {
      this.setData({ loading: false });
    });
  },

  goToCreate: function () {
    wx.navigateTo({
      url: '/pages/admin/category/edit'
    });
  },

  goToEdit: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/admin/category/edit?id=${id}`
    });
  },

  handleDelete: function (e) {
    const id = e.currentTarget.dataset.id;
    
    wx.showModal({
      title: '确认删除',
      content: '确定要删除这个分类吗？',
      success: (res) => {
        if (res.confirm) {
          categoryAPI.deleteCategory(id).then(() => {
            wx.showToast({
              title: '删除成功',
              icon: 'success'
            });
            this.loadCategories();
          }).catch((err) => {
            wx.showToast({
              title: '删除失败',
              icon: 'none'
            });
          });
        }
      }
    });
  }
});
