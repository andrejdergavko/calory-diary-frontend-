import { PartOfDay } from '../types/diart.types';

export const PART_OF_DAY_LABELS: Record<PartOfDay, string> = {
  [PartOfDay.Breakfast]: 'Завтрак',
  [PartOfDay.Lunch]: 'Обед',
  [PartOfDay.Dinner]: 'Ужин',
};

export const PARTS_OF_DAY_ORDER: PartOfDay[] = [
  PartOfDay.Breakfast,
  PartOfDay.Lunch,
  PartOfDay.Dinner,
];
