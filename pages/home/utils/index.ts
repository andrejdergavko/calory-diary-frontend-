import { PartOfDay } from '@/shared/types/diart.types';

export const getPartOfDay = (time: string): PartOfDay => {
  const parsedDate = new Date(time);
  const hour = parsedDate.getHours();

  if (hour >= 5 && hour < 11) {
    return PartOfDay.Breakfast;
  }

  if (hour >= 11 && hour < 17) {
    return PartOfDay.Lunch;
  }

  return PartOfDay.Dinner;
};
