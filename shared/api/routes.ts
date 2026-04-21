export const paths = {
  meal: '/meal',
  processMeal: `/meal/process`,
  getTodaysFoodEntries: `/food-entry/today`,
};

export const ROUTES = {
  processMeal: () => `${paths.processMeal}`,
  getTodaysFoodEntries: () => `${paths.getTodaysFoodEntries}`,
};
