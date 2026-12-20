const storage = require('../../utils/storage.js');
const parser = require('../../utils/parser.js');

Page({
  data: {
    totalAssets: '0.00',
    todayExpense: '0.00',
    monthIncome: '0.00',
    monthExpense: '0.00',
    recent: []
  },

  onShow() {
    this.loadData();
  },

  loadData() {
    const records = storage.getRecords();
    const today = parser.getToday();
    const now = new Date();
    const ym = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;

    let todayExp = 0, monInc = 0, monExp = 0;
    records.forEach(r => {
      if (r.date === today && r.type === 'expense') todayExp += r.amount;
      if (r.date.startsWith(ym)) {
        if (r.type === 'income') monInc += r.amount;
        else monExp += r.amount;
      }
    });

    const recent = records.slice(0, 10).map(r => ({
      ...r,
      amount: Number(r.amount).toFixed(2)
    }));

    this.setData({
      totalAssets: storage.getBalance().toFixed(2),
      todayExpense: todayExp.toFixed(2),
      monthIncome: monInc.toFixed(2),
      monthExpense: monExp.toFixed(2),
      recent
    });
  },

  goAdd() {
    wx.switchTab({ url: '/pages/add/add' });
  },

  goAI() {
    wx.switchTab({ url: '/pages/add/add' });
  },

  viewDetail(e) {
    // 可扩展详情
    wx.showToast({ title: '点击了账单', icon: 'none' });
  }
});
