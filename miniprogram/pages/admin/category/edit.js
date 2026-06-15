
const { categoryAPI } = require('../../../utils/api');

Page({
  data: {
    categoryId: null,
    isEdit: false,
    formData: {
      name: '',
      description: ''
    },
    error: '',
    loading: false
  },

  onLoad: function (options) {
    const id = options.id;
    if (id) {
      this.setData({ categoryId: id, isEdit: true });
      categoryAPI.getCategoryById(id).then((category) => {
        this.setData({
          formData: {
            name: category.name,
            description: category.description || ''
          }
        });
      }).catch(console.error);
    }
  },

  onNameInput: function (e) {
    this.setData({ 'formData.name': e.detail.value });
  },

  onDescriptionInput: function (e) {
    this.setData({ 'formData.description': e.detail.value });
  },

  handleSubmit: function () {
    if (!this.data.formData.name) {
      this.setData({ error: '请输入分类名称' });
      return;
    }

    this.setData({ loading: true, error: '' });

    const data = {
      name: this.data.formData.name,
      description: this.data.formData.description || undefined
    };

    const apiCall = this.data.isEdit 
      ? categoryAPI.updateCategory(this.data.categoryId, data)
      : categoryAPI.createCategory(data);

    apiCall.then(() => {
      wx.showToast({
        title: this.data.isEdit ? '更新成功' : '创建成功',
        icon: 'success'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }).catch((err) => {
      this.setData({ error: err.error || (this.data.isEdit ? '更新失败' : '创建失败') });
    }).finally(() => {
      this.setData({ loading: false });
    });
  },

  goBack: function () {
    wx.navigateBack();
  }
});
