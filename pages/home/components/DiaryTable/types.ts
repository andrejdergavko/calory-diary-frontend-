import { PartOfDay } from '@/shared/types/diart.types';

export enum TableDataType {
  Category = 'category',
  Food = 'food',
}

export interface CategoryTableData {
  type: TableDataType.Category;
  data: {
    category: PartOfDay;
    label: string;
  };
}

export interface FoodTableData {
  type: TableDataType.Food;
  data: {
    id: number;
    name: string;
    protein: number;
    fat: number;
    carbs: number;
    calories: number;
    weight: number;
  };
}

export type TableData = CategoryTableData | FoodTableData;
