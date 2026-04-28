export const paths = {
  meal: '/meal',
  foodEntry: `/food-entry`,
  processMeal: `/meal/process`,
  getTodaysFoodEntries: `/food-entry/today`,
  macroTargets: '/macro-targets',
};

export const ROUTES = {
  processMeal: () => `${paths.processMeal}`,
  getTodaysFoodEntries: () => `${paths.getTodaysFoodEntries}`,
  updateFoodEntry: (id: number) => `${paths.foodEntry}/${id}`,
  deleteFoodEntry: (id: number) => `${paths.foodEntry}/${id}`,
  macroTargets: () => `${paths.macroTargets}`,
};
