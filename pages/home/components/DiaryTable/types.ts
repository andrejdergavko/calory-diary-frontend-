import { PartOfDay } from '@/shared/types/diart.types';

export enum TableDataType {
  Category = 'category',
  Food = 'food',
}

export interface CategoryData {
  category: PartOfDay;
  label: string;
}

export interface FoodData {
  id: number;
  name: string;
  protein: number;
  fat: number;
  carbs: number;
  calories: number;
  weight: number;
}
export interface CategoryTableData {
  type: TableDataType.Category;
  data: CategoryData;
}

export interface FoodTableData {
  type: TableDataType.Food;
  data: FoodData;
}

export type TableData = CategoryTableData | FoodTableData;
