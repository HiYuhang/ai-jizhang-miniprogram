// utils/parser.js 自然语言解析
const expenseKeywords = {
  '餐饮': ['饭', '餐', '吃', '早餐', '午饭', '晚饭', '咖啡', '奶茶', '点心', '水果', '外卖'],
  '交通': ['打车', '地铁', '公交', '出租', '滴滴', '高铁', '油费', '加油', '交通'],
  '购物': ['买', '购物', '淘宝', '京东', '超市', '衣服', '鞋'],
  '娱乐': ['电影', '游戏', '娱乐', 'KTV', '游玩', '游戏'],
  '居住': ['房租', '水电', '物业', '家具'],
  '医疗': ['医院', '药', '医疗', '看病'],
  '教育': ['书', '培训', '学费', '教育']
};

const incomeKeywords = ['工资', '薪水', '奖金', '收入', '红包', '收到', '投资'];

function parseText(text) {
  if (!text || !text.trim()) return null;
  const result = {
    amount: 0,
    category: '其他',
    type: 'expense',
    note: text.trim(),
    date: getToday(),
    success: false
  };

  // 金额
  const amountMatch = text.match(/(\d+(?:\.\d+)?)\s*[元块毛]?/);
  if (!amountMatch) return null;
  result.amount = parseFloat(amountMatch[1]);
  result.success = true;

  // 收支类型
  if (incomeKeywords.some(k => text.includes(k))) {
    result.type = 'income';
    result.category = '其他收入';
  }

  // 分类
  for (const [cat, kws] of Object.entries(expenseKeywords)) {
    if (kws.some(kw => text.includes(kw))) {
      result.category = cat;
      break;
    }
  }
  if (result.type === 'income' && text.includes('工资')) result.category = '工资';

  // 时间
  if (text.includes('昨天')) {
    const d = new Date();
    d.setDate(d.getDate() - 1);
    result.date = formatDate(d);
  } else if (text.includes('前天') || text.includes('前天')) {
    const d = new Date();
    d.setDate(d.getDate() - 2);
    result.date = formatDate(d);
  }

  return result;
}

function getToday() {
  return formatDate(new Date());
}

function formatDate(d) {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

module.exports = { parseText, getToday, formatDate };
