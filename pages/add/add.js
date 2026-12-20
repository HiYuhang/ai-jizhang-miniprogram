const storage = require('../../utils/storage.js');
const parser = require('../../utils/parser.js');
const app = getApp();

Page({
  data: {
    aiText: '',
    parsed: null,
    form: {
      type: 'expense',
      amount: '',
      category: '',
      date: parser.getToday(),
      note: ''
    },
    categories: [],
    catIndex: 0
  },

  onLoad() {
    this.updateCategories();
  },

  updateCategories() {
    const cats = this.data.form.type === 'income' 
      ? app.globalData.categories.income 
      : app.globalData.categories.expense;
    this.setData({ categories: cats, 'form.category': cats[0] || '' });
  },

  onAIInput(e) {
    this.setData({ aiText: e.detail.value });
  },

  parseAI() {
    const result = parser.parseText(this.data.aiText);
    if (!result || !result.success) {
      wx.showToast({ title: '无法识别，请包含金额', icon: 'none' });
      return;
    }
    this.setData({
      parsed: result,
      form: {
        type: result.type,
        amount: result.amount.toString(),
        category: result.category,
        date: result.date,
        note: result.note
      }
    });
    this.updateCategories();
    wx.showToast({ title: '识别成功', icon: 'success' });
  },

  onTypeChange(e) {
    this.setData({ 'form.type': e.detail.value });
    this.updateCategories();
  },

  onAmountInput(e) {
    this.setData({ 'form.amount': e.detail.value });
  },

  onCatChange(e) {
    const idx = e.detail.value;
    this.setData({
      catIndex: idx,
      'form.category': this.data.categories[idx]
    });
  },

  onDateChange(e) {
    this.setData({ 'form.date': e.detail.value });
  },

  onNoteInput(e) {
    this.setData({ 'form.note': e.detail.value });
  },

  submit() {
    const { form } = this.data;
    const amount = parseFloat(form.amount);
    if (!amount || amount <= 0) {
      wx.showToast({ title: '请输入有效金额', icon: 'none' });
      return;
    }
    if (!form.category) {
      wx.showToast({ title: '请选择分类', icon: 'none' });
      return;
    }

    storage.addRecord({
      type: form.type,
      amount,
      category: form.category,
      date: form.date,
      note: form.note || form.category
    });

    wx.showToast({ title: '记账成功', icon: 'success' });
    setTimeout(() => {
      wx.switchTab({ url: '/pages/index/index' });
    }, 800);

    // 清空
    this.setData({
      aiText: '',
      parsed: null,
      form: { type: 'expense', amount: '', category: '', date: parser.getToday(), note: '' }
    });
  }
});
