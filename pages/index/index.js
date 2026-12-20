const app = getApp();

Page({
  data: {
    records: [],
    monthExpense: 0,
    monthIncome: 0
  },

  onShow() {
    this.loadRecords();
  },

  loadRecords() {
    const records = wx.getStorageSync('records') || [];
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    let monthExpense = 0;
    let monthIncome = 0;

    const recent = records
      .sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))
      .slice(0, 20)
      .map(item => {
        const d = new Date(item.timestamp);
        if (d.getMonth() === currentMonth && d.getFullYear() === currentYear) {
          if (item.type === 'expense') monthExpense += item.amount;
          else monthIncome += item.amount;
        }
        return {
          ...item,
          date: `${d.getMonth()+1}/${d.getDate()}`
        };
      });

    this.setData({
      records: recent,
      monthExpense: monthExpense.toFixed(2),
      monthIncome: monthIncome.toFixed(2)
    });
  }
});
