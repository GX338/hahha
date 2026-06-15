
App({
  onLaunch: function () {
    console.log('Blog App Launch')
  },
  onShow: function () {
    console.log('App Show')
  },
  onHide: function () {
    console.log('App Hide')
  },
  globalData: {
    userInfo: null,
    token: null
  }
})
