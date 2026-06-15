const { authAPI } = require('../../utils/api');

Page({
  data: {
    username: '',
    password: '',
    confirmPassword: '',
    email: '',
    error: '',
    loading: false
  },

  onUsernameInput: function (e) {
    this.setData({ username: e.detail.value });
  },

  onPasswordInput: function (e) {
    this.setData({ password: e.detail.value });
  },

  onConfirmPasswordInput: function (e) {
    this.setData({ confirmPassword: e.detail.value });
  },

  onEmailInput: function (e) {
    this.setData({ email: e.detail.value });
  },

  handleRegister: function () {
    const { username, password, confirmPassword, email } = this.data;

    if (!username || !password || !confirmPassword || !email) {
      this.setData({ error: '请填写所有字段' });
      return;
    }

    if (password !== confirmPassword) {
      this.setData({ error: '两次输入的密码不一致' });
      return;
    }

    if (password.length < 6) {
      this.setData({ error: '密码长度至少6位' });
      return;
    }

    this.setData({ loading: true, error: '' });

    authAPI.register({
      username: username,
      password: password,
      email: email
    }).then(() => {
      wx.showToast({
        title: '注册成功',
        icon: 'success'
      });
      setTimeout(() => {
        wx.navigateBack();
      }, 1500);
    }).catch((err) => {
      this.setData({ error: err.error || '注册失败' });
    }).finally(() => {
      this.setData({ loading: false });
    });
  },

  goToLogin: function () {
    wx.navigateBack();
  }
});
