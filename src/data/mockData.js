export const categories = [
  { id: 'all', name: '全部', icon: 'Coffee' },
  { id: 'milk-tea', name: '奶茶', icon: 'Wine' },
  { id: 'fruit-tea', name: '果茶', icon: 'Apple' },
  { id: 'special', name: '特调', icon: 'Sparkles' },
  { id: 'snacks', name: '小吃', icon: 'Cookie' },
];

export const products = [
  {
    id: 1,
    name: '经典珍珠奶茶',
    category: 'milk-tea',
    price: 12,
    description: '浓郁奶香搭配Q弹珍珠',
    image: 'https://picsum.photos/id/100/400/400',
    options: {
      sugar: ['无糖', '三分糖', '五分糖', '七分糖', '全糖'],
      ice: ['热', '温', '少冰', '正常冰'],
    }
  },
  {
    id: 2,
    name: '芋泥波波奶茶',
    category: 'milk-tea',
    price: 16,
    description: '香甜芋泥配波波球',
    image: 'https://picsum.photos/id/119/400/400',
    options: {
      sugar: ['无糖', '三分糖', '五分糖', '七分糖', '全糖'],
      ice: ['热', '温', '少冰', '正常冰'],
    }
  },
  {
    id: 3,
    name: '抹茶拿铁',
    category: 'milk-tea',
    price: 18,
    description: '日式抹茶与鲜奶的完美融合',
    image: 'https://picsum.photos/id/292/400/400',
    options: {
      sugar: ['无糖', '三分糖', '五分糖', '七分糖', '全糖'],
      ice: ['热', '温', '少冰', '正常冰'],
    }
  },
  {
    id: 4,
    name: '杨枝甘露',
    category: 'fruit-tea',
    price: 20,
    description: '芒果西柚西米露经典港式甜品',
    image: 'https://picsum.photos/id/312/400/400',
    options: {
      sugar: ['无糖', '三分糖', '五分糖', '七分糖', '全糖'],
      ice: ['温', '少冰', '正常冰'],
    }
  },
  {
    id: 5,
    name: '满杯橙子',
    category: 'fruit-tea',
    price: 16,
    description: '新鲜橙子现榨',
    image: 'https://picsum.photos/id/107/400/400',
    options: {
      sugar: ['无糖', '三分糖', '五分糖', '七分糖', '全糖'],
      ice: ['少冰', '正常冰'],
    }
  },
  {
    id: 6,
    name: '草莓芝士奶盖',
    category: 'fruit-tea',
    price: 18,
    description: '新鲜草莓配香浓芝士奶盖',
    image: 'https://picsum.photos/id/129/400/400',
    options: {
      sugar: ['无糖', '三分糖', '五分糖', '七分糖', '全糖'],
      ice: ['热', '温', '少冰', '正常冰'],
    }
  },
  {
    id: 7,
    name: '焦糖玛奇朵',
    category: 'special',
    price: 22,
    description: '焦糖与咖啡的邂逅',
    image: 'https://picsum.photos/id/431/400/400',
    options: {
      sugar: ['无糖', '三分糖', '五分糖', '七分糖', '全糖'],
      ice: ['热', '温', '少冰', '正常冰'],
    }
  },
  {
    id: 8,
    name: '芝士奶盖红茶',
    category: 'special',
    price: 16,
    description: '醇香红茶配咸香芝士',
    image: 'https://picsum.photos/id/325/400/400',
    options: {
      sugar: ['无糖', '三分糖', '五分糖', '七分糖', '全糖'],
      ice: ['热', '温', '少冰', '正常冰'],
    }
  },
  {
    id: 9,
    name: '黄金薯条',
    category: 'snacks',
    price: 10,
    description: '酥脆金黄薯条',
    image: 'https://picsum.photos/id/493/400/400',
    options: {
      flavor: ['原味', '番茄味', '芝士味', '烧烤味'],
    }
  },
  {
    id: 10,
    name: '鸡米花',
    category: 'snacks',
    price: 12,
    description: '外酥里嫩的鸡肉丁',
    image: 'https://picsum.photos/id/106/400/400',
    options: {
      flavor: ['原味', '香辣味', '蜂蜜芥末味'],
    }
  },
  {
    id: 11,
    name: '紫薯芋圆',
    category: 'snacks',
    price: 8,
    description: 'Q弹紫薯芋圆',
    image: 'https://picsum.photos/id/342/400/400',
    options: {
      sugar: ['无糖', '三分糖', '五分糖', '全糖'],
    }
  },
  {
    id: 12,
    name: '红豆奶茶',
    category: 'milk-tea',
    price: 14,
    description: '香甜红豆配奶茶',
    image: 'https://picsum.photos/id/366/400/400',
    options: {
      sugar: ['无糖', '三分糖', '五分糖', '七分糖', '全糖'],
      ice: ['热', '温', '少冰', '正常冰'],
    }
  },
];
