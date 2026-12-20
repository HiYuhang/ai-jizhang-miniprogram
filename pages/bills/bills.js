const storage = require('../../utils/storage.js');

Page({
  data: {
    keyword: '',
    typeFilter: 'all',
    typeFilterText: '全部',
    filtered: []
  },

  onShow() {
    this.load();
  },

  load() {
    let records = storage.getRecords();
    const { keyword, typeFilter } = this.data;

    if (keyword) {
      const kw = keyword.toLowerCase();
      records = records.filter(r => 
        (r.note && r.note.toLowerCase().includes(kw)) ||
        (r.category && r.category.includes(kw))
      );
    }
    if (typeFilter !== 'all') {
      records = records.filter(r => r.type === typeFilter);
    }

    this.setData({
      filtered: records.map(r => ({ ...r, amount: Number(r.amount).toFixed(2) }))
    });
  },

  onSearch(e) {
    this.setData({ keyword: e.detail.value });
    this.load();
  },

  onTypeFilter(e) {
    const opts = ['all', 'expense', 'income'];
    const texts = ['全部', '支出', '收入'];
    const idx = e.detail.value;
    this.setData({
      typeFilter: opts[idx],
      typeFilterText: texts[idx]
    });
    this.load();
  },

  delete(e) {
    const id = e.currentTarget.dataset.id;
    wx.showModal({
      title: '确认删除',
      content: '删除后不可恢复',
      success: res => {
        if (res.confirm) {
          storage.deleteRecord(id);
          this.load();
          wx.showToast({ title: '已删除', icon: 'success' });
        }
      }
    });
  }
});
