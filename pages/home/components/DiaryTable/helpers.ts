import { TodaysFoodEntriesResponse } from '@/modules/food-entry/hooks/useTotaysFoodEntries';
import {
  PART_OF_DAY_LABELS,
  PARTS_OF_DAY_ORDER,
} from '@/shared/constants/diary.constants';
import { PartOfDay } from '@/shared/types/diart.types';
import { FoodTableData, TableData, TableDataType } from './types';
import { getPartOfDay } from '../../utils';

const buildFoodRow = (entry: TodaysFoodEntriesResponse): FoodTableData => ({
  type: TableDataType.Food,
  data: {
    id: entry.id,
    name: entry.name,
    protein: entry.protein,
    fat: entry.fat,
    carbs: entry.carbs,
    calories: entry.calories,
    weight: entry.quantity,
  },
});

export const mapEntriesToTableData = (
  entries: TodaysFoodEntriesResponse[] = [],
): TableData[] => {
  const groupedEntries: Record<PartOfDay, TodaysFoodEntriesResponse[]> = {
    [PartOfDay.Breakfast]: [],
    [PartOfDay.Lunch]: [],
    [PartOfDay.Dinner]: [],
  };

  entries.forEach((entry) => {
    const partOfDay = getPartOfDay(entry.createdAt);
    groupedEntries[partOfDay].push(entry);
  });

  const rows: TableData[] = [];

  PARTS_OF_DAY_ORDER.forEach((part) => {
    const partEntries = groupedEntries[part];
    if (!partEntries.length) {
      return;
    }

    rows.push({
      type: TableDataType.Category,
      data: {
        category: part,
        label: PART_OF_DAY_LABELS[part],
      },
    });

    partEntries.forEach((entry) => {
      rows.push(buildFoodRow(entry));
    });
  });

  return rows;
};
