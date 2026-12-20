// utils/parser.js - 自然语言AI解析工具
const categories = {
  '餐饮': ['饭', '餐', '吃', '早餐', '午饭', '晚饭', '咖啡', '奶茶', '点心', '水果'],
  '交通': ['打车', '地铁', '公交', '出租', '滴滴', '高铁', '油费', '加油'],
  '购物': ['买', '购物', '淘宝', '京东', '超市', '衣服'],
  '娱乐': ['电影', '游戏', '娱乐', 'KTV', '游玩'],
  '居住': ['房租', '水电', '物业', '家具'],
  '收入': ['工资', '薪水', '奖金', '收入', '红包']
};

function parseNaturalLanguage(text) {
  if (!text) return null;
  
  const result = {
    amount: 0,
    category: '其他',
    type: 'expense', // expense or income
    note: text,
    success: false
  };

  // 提取金额：匹配数字，支持小数
  const amountMatch = text.match(/(\d+(\.\d+)?)\s*[元块毛]?/);
  if (amountMatch) {
    result.amount = parseFloat(amountMatch[1]);
    result.success = true;
  } else {
    return null;
  }

  // 判断收入还是支出
  if (/收入|工资|薪水|奖金|红包|收到/.test(text)) {
    result.type = 'income';
    result.category = '收入';
  }

  // 智能分类
  for (const [cat, keywords] of Object.entries(categories)) {
    if (keywords.some(kw => text.includes(kw))) {
      result.category = cat;
      break;
    }
  }

  return result;
}

module.exports = {
  parseNaturalLanguage
};
