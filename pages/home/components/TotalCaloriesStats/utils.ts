import { TodaysFoodEntriesResponse } from '@/modules/food-entry/hooks/useTodaysFoodEntries';
import {
  calculateFoodCalories,
  calculateFoodNutrient,
} from '@/shared/utils/food';

export const calculateTotals = (entries: TodaysFoodEntriesResponse[]) =>
  entries.reduce(
    (acc, entry) => {
      acc.calories += calculateFoodCalories(
        entry.proteinPer100g,
        entry.fatPer100g,
        entry.carbsPer100g,
        entry.weight,
      );
      acc.protein += calculateFoodNutrient(entry.proteinPer100g, entry.weight);
      acc.fat += calculateFoodNutrient(entry.fatPer100g, entry.weight);
      acc.carbs += calculateFoodNutrient(entry.carbsPer100g, entry.weight);
      return acc;
    },
    { calories: 0, protein: 0, fat: 0, carbs: 0 },
  );
