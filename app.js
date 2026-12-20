// app.js
App({
  onLaunch() {
    // 初始化本地存储
    const records = wx.getStorageSync('records') || [];
    if (records.length === 0) {
      wx.setStorageSync('records', []);
    }
    console.log('AI记账小程序启动');
  },
  globalData: {
    userInfo: null
  }
})
