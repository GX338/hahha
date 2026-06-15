
const { articleAPI, categoryAPI } = require('../../../utils/api');

Page({
  data: {
    articleId: null,
    formData: {
      title: '',
      content: '',
      summary: '',
      coverImage: '',
      categoryId: null,
      published: false
    },
    categories: [],
    categoryNames: [],
    selectedCategory: '',
    error: '',
    loading: true,
    submitLoading: false
  },

  onLoad: function (options) {
    const id = options.id;
    if (id) {
      this.setData({ articleId: id });
      Promise.all([
        articleAPI.getArticleById(id),
        categoryAPI.getAllCategories()
      ]).then(([article, categories]) => {
        this.setData({
          formData: {
            title: article.title,
            content: article.content,
            summary: article.summary || '',
            coverImage: article.coverImage || '',
            categoryId: article.category?.id || null,
            published: article.published
          },
          categories: categories,
          categoryNames: categories,
          selectedCategory: article.category?.name || '',
          loading: false
        });
      }).catch((err) => {
        console.error(err);
        this.setData({ loading: false });
      });
    }
  },

  onTitleInput: function (e) {
    this.setData({ 'formData.title': e.detail.value });
  },

  onSummaryInput: function (e) {
    this.setData({ 'formData.summary': e.detail.value });
  },

  onContentInput: function (e) {
    this.setData({ 'formData.content': e.detail.value });
  },

  onCoverImageInput: function (e) {
    this.setData({ 'formData.coverImage': e.detail.value });
  },

  onCategoryChange: function (e) {
    const index = e.detail.value;
    const category = this.data.categories[index];
    this.setData({ 
      'formData.categoryId': category.id,
      selectedCategory: category.name
    });
  },

  togglePublished: function () {
    this.setData({ 'formData.published': !this.data.formData.published });
  },

  handleSubmit: function () {
    if (!this.data.formData.title || !this.data.formData.content) {
      this.setData({ error: '请填写标题和内容' });
      return;
    }

    this.setData({ submitLoading: true, error: '' });

    const data = {
      title: this.data.formData.title,
      content: this.data.formData.content,
      summary: this.data.formData.summary || undefined,
      coverImage: this.data.formData.coverImage || undefined,
      categoryId: this.data.formData.categoryId || undefined,
      published: this.data.formData.published
    };

    articleAPI.updateArticle(this.data.articleId, data).then(() => {
      wx.showToast({
        title: '更新成功',
        icon: 'success'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }).catch((err) => {
      this.setData({ error: err.error || '更新失败' });
    }).finally(() => {
      this.setData({ submitLoading: false });
    });
  },

  goBack: function () {
    wx.navigateBack();
  }
});
