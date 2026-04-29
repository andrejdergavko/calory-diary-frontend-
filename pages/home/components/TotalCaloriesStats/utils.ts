import { TodaysFoodEntriesResponse } from '@/modules/food-entry/hooks/useTodaysFoodEntries';

export const calculateTotals = (entries: TodaysFoodEntriesResponse[]) =>
  entries.reduce(
    (acc, entry) => {
      acc.calories += entry.calories;
      acc.protein += entry.protein;
      acc.fat += entry.fat;
      acc.carbs += entry.carbs;
      return acc;
    },
    { calories: 0, protein: 0, fat: 0, carbs: 0 },
  );
