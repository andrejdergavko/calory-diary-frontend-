export const calculateFoodCaloriesPer100g = (
  proteinPer100g: number,
  fatPer100g: number,
  carbsPer100g: number,
) => {
  return Math.round(proteinPer100g * 4 + fatPer100g * 9 + carbsPer100g * 4);
};

export const calculateFoodCalories = (
  proteinPer100g: number,
  fatPer100g: number,
  carbsPer100g: number,
  weight: number,
) => {
  const caloriesPer100g = calculateFoodCaloriesPer100g(
    proteinPer100g,
    fatPer100g,
    carbsPer100g,
  );
  return Math.round((caloriesPer100g * weight) / 100);
};

export const calculateFoodNutrient = (
  nutrientPer100g: number,
  weight: number,
) => {
  return Math.round((nutrientPer100g * weight) / 100);
};
