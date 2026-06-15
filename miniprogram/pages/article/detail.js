
const { articleAPI } = require('../../utils/api');

Page({
  data: {
    article: {},
    loading: true
  },

  onLoad: function (options) {
    const id = options.id;
    if (id) {
      this.loadArticle(id);
    }
  },

  loadArticle: function (id) {
    this.setData({ loading: true });
    articleAPI.getArticleById(id).then((article) => {
      this.setData({ article: article });
    }).catch((err) => {
      console.error(err);
      wx.showToast({
        title: '文章加载失败',
        icon: 'none'
      });
    }).finally(() => {
      this.setData({ loading: false });
    });
  },

  formatDate: function (dateString) {
    const date = new Date(dateString);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
});
