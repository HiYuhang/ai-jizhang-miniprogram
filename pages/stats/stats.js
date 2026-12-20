const storage = require('../../utils/storage.js');

Page({
  data: {
    monthIncome: '0.00',
    monthExpense: '0.00',
    balance: '0.00',
    expenseCats: []
  },

  onShow() {
    this.load();
  },

  load() {
    const records = storage.getRecords();
    const now = new Date();
    const ym = `${now.getFullYear()}-${String(now.getMonth()+1).padStart(2,'0')}`;

    let inc = 0, exp = 0;
    const catMap = {};

    records.forEach(r => {
      if (!r.date.startsWith(ym)) return;
      if (r.type === 'income') inc += r.amount;
      else {
        exp += r.amount;
        catMap[r.category] = (catMap[r.category] || 0) + r.amount;
      }
    });

    const colors = ['#ff5252','#ff9800','#ffc107','#4caf50','#2196f3','#9c27b0','#607d8b'];
    const expenseCats = Object.entries(catMap)
      .map(([name, amount], i) => ({
        name,
        amount: amount.toFixed(2),
        percent: exp > 0 ? Math.round(amount / exp * 100) : 0,
        color: colors[i % colors.length]
      }))
      .sort((a,b) => b.amount - a.amount);

    this.setData({
      monthIncome: inc.toFixed(2),
      monthExpense: exp.toFixed(2),
      balance: (inc - exp).toFixed(2),
      expenseCats
    });
  }
});
