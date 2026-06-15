const { articleAPI, categoryAPI } = require('../../utils/api');

Page({
  data: {
    articles: [],
    categories: [],
    currentTab: 0,
    loading: true,
    searchText: '',
    totalViews: 0
  },

  onLoad: function () {
    this.loadData();
  },

  onShow: function () {
    this.loadData();
  },

  loadData: function () {
    this.setData({ loading: true });
    
    Promise.all([
      categoryAPI.getAllCategories(),
      articleAPI.getPublishedArticles(0, 10)
    ]).then(([categories, articles]) => {
      const totalViews = articles.content.reduce((sum, article) => sum + (article.views || 0), 0);
      this.setData({
        categories: categories,
        articles: articles.content,
        totalViews: totalViews
      });
    }).catch((err) => {
      console.error(err);
    }).finally(() => {
      this.setData({ loading: false });
    });
  },

  switchTab: function (e) {
    const index = parseInt(e.currentTarget.dataset.index);
    this.setData({ currentTab: index });
    
    if (index === 0) {
      this.loadArticles();
    } else {
      this.loadArticlesByCategory(index);
    }
  },

  loadArticles: function () {
    this.setData({ loading: true });
    articleAPI.getPublishedArticles(0, 10).then((res) => {
      const totalViews = res.content.reduce((sum, article) => sum + (article.views || 0), 0);
      this.setData({ 
        articles: res.content,
        totalViews: totalViews
      });
    }).catch(console.error).finally(() => {
      this.setData({ loading: false });
    });
  },

  loadArticlesByCategory: function (categoryId) {
    this.setData({ loading: true });
    articleAPI.getArticlesByCategory(categoryId, 0, 10).then((res) => {
      const totalViews = res.content.reduce((sum, article) => sum + (article.views || 0), 0);
      this.setData({ 
        articles: res.content,
        totalViews: totalViews
      });
    }).catch(console.error).finally(() => {
      this.setData({ loading: false });
    });
  },

  onSearchInput: function (e) {
    const searchText = e.detail.value;
    this.setData({ searchText });
    
    if (!searchText.trim()) {
      this.loadArticles();
      return;
    }
    
    this.setData({ loading: true });
    articleAPI.searchArticles(searchText).then((res) => {
      const totalViews = res.content.reduce((sum, article) => sum + (article.views || 0), 0);
      this.setData({ 
        articles: res.content,
        totalViews: totalViews
      });
    }).catch(console.error).finally(() => {
      this.setData({ loading: false });
    });
  },

  goToArticle: function (e) {
    const id = e.currentTarget.dataset.id;
    wx.navigateTo({
      url: `/pages/article/detail?id=${id}`
    });
  },

  goToAdmin: function () {
    wx.navigateTo({
      url: '/pages/admin/index'
    });
  },

  formatDate: function (dateString) {
    const date = new Date(dateString);
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
  }
});
