
const { articleAPI, categoryAPI } = require('../../../utils/api');

Page({
  data: {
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
    loading: false
  },

  onLoad: function () {
    this.loadCategories();
  },

  loadCategories: function () {
    categoryAPI.getAllCategories().then((categories) => {
      this.setData({ 
        categories: categories,
        categoryNames: categories
      });
    }).catch(console.error);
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

    this.setData({ loading: true, error: '' });

    const data = {
      title: this.data.formData.title,
      content: this.data.formData.content,
      summary: this.data.formData.summary || undefined,
      coverImage: this.data.formData.coverImage || undefined,
      categoryId: this.data.formData.categoryId || undefined,
      published: this.data.formData.published
    };

    articleAPI.createArticle(data).then(() => {
      wx.showToast({
        title: '创建成功',
        icon: 'success'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }).catch((err) => {
      this.setData({ error: err.error || '创建失败' });
    }).finally(() => {
      this.setData({ loading: false });
    });
  },

  goBack: function () {
    wx.navigateBack();
  }
});
