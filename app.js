// app.js
App({
  onLaunch() {
    if (!wx.getStorageSync('records')) {
      wx.setStorageSync('records', []);
    }
    console.log('AI智能记账小程序启动');
  },
  globalData: {
    categories: {
      expense: ['餐饮', '交通', '购物', '娱乐', '居住', '医疗', '教育', '其他'],
      income: ['工资', '奖金', '投资', '红包', '其他收入']
    }
  }
});
