export const paths = {
  meal: '/meal',
  foodEntry: `/food-entry`,
  processMeal: `/meal/process`,
  getTodaysFoodEntries: `/food-entry/today`,
};

export const ROUTES = {
  processMeal: () => `${paths.processMeal}`,
  getTodaysFoodEntries: () => `${paths.getTodaysFoodEntries}`,
  deleteFoodEntry: (id: number) => `${paths.foodEntry}/${id}`,
};
