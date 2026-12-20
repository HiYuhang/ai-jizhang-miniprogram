// utils/storage.js
const KEY = 'records';

function getRecords() {
  return wx.getStorageSync(KEY) || [];
}

function saveRecords(records) {
  wx.setStorageSync(KEY, records);
}

function addRecord(record) {
  const records = getRecords();
  record.id = Date.now().toString();
  record.timestamp = Date.now();
  records.unshift(record);
  saveRecords(records);
  return record;
}

function deleteRecord(id) {
  let records = getRecords();
  records = records.filter(r => r.id !== id);
  saveRecords(records);
}

function getBalance() {
  const records = getRecords();
  return records.reduce((sum, r) => sum + (r.type === 'income' ? r.amount : -r.amount), 0);
}

module.exports = {
  getRecords,
  saveRecords,
  addRecord,
  deleteRecord,
  getBalance
};
