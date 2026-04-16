export const COLUMNS = [
  {
    label: 'Продукт',
    key: 'name',
    style: { paddingLeft: '16px', paddingRight: '16px' },
  },
  {
    label: 'Б',
    key: 'protein',
    style: { paddingLeft: '4px', paddingRight: '4px' },
  },
  {
    label: 'Ж',
    key: 'fat',
    style: { paddingLeft: '4px', paddingRight: '4px' },
  },
  {
    label: 'У',
    key: 'carbs',
    style: { paddingLeft: '4px', paddingRight: '4px' },
  },
  {
    label: 'ККАЛ',
    key: 'calories',
    style: { paddingLeft: '16px', paddingRight: '16px' },
  },
];

export const tableData = [
  {
    type: 'category',
    data: {
      category: 'Завтрак',
    },
  },
  {
    type: 'food',
    data: {
      id: 2,
      name: 'Греческий йогурт',
      weight: 200,
      protein: 10,
      fat: 10,
      carbs: 10,
      calories: 100,
    },
  },
  {
    type: 'food',
    data: {
      id: 3,
      name: 'Гуляш из лося',
      weight: 150,
      protein: 10,
      fat: 10,
      carbs: 10,
      calories: 100,
    },
  },
  {
    type: 'food',
    data: {
      id: 4,
      name: 'Молоко',
      weight: 250,
      protein: 10,
      fat: 10,
      carbs: 10,
      calories: 100,
    },
  },
];
