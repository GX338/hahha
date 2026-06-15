
const { categoryAPI } = require('../../utils/api');

Page({
  data: {
    categories: [],
    loading: true
  },

  onLoad: function () {
    this.loadCategories();
  },

  onShow: function () {
    this.loadCategories();
  },

  loadCategories: function () {
    this.setData({ loading: true });
    categoryAPI.getAllCategories().then((categories) => {
      this.setData({ categories: categories });
    }).catch((err) => {
      console.error(err);
    }).finally(() => {
      this.setData({ loading: false });
    });
  },

  goToCategoryArticles: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/article/list?categoryId=${id}`
    });
  }
});
