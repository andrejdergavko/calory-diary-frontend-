import React from 'react';
import {
  WidgetTaskHandlerProps,
  requestWidgetUpdate,
} from 'react-native-android-widget';
import { TotalCaloriesWidget } from './TotalCaloriesWidget';
import { TOTAL_CALORIES_WIDGET_NAME } from '../constants';
import apiClient from '@/shared/lib/axiosClient';
import { ROUTES } from '@/shared/api/routes';
import type { TodaysFoodEntriesResponse } from '@/modules/food-entry/hooks/useTotaysFoodEntries';
import { Totals } from './types';
import { Platform } from 'react-native';

export const renderTotalCaloriesWidget = async (
  props: WidgetTaskHandlerProps,
) => {
  props.renderWidget(<TotalCaloriesWidget totals={initialTotals} loading />);

  const totals = await fetchTotals();

  props.renderWidget(<TotalCaloriesWidget totals={totals} />);
};

export async function refreshTotalCaloriesWidget() {
  try {
    const totals = await fetchTotals();

    await requestWidgetUpdate({
      widgetName: TOTAL_CALORIES_WIDGET_NAME,
      renderWidget: () => <TotalCaloriesWidget totals={totals} />,
      widgetNotFound: () => {
        console.info('[Widget] No TotalCalories widget found to refresh');
      },
    });
  } catch (error) {
    console.warn('[Widget] Failed to refresh TotalCalories widget', error);
  }
}

export const initialTotals: Totals = {
  calories: 0,
  protein: 0,
  fat: 0,
  carbs: 0,
};

export const totalsFromEntries = (
  entries: TodaysFoodEntriesResponse[],
): Totals =>
  entries.reduce(
    (acc, entry) => ({
      calories: acc.calories + entry.calories,
      protein: acc.protein + entry.protein,
      fat: acc.fat + entry.fat,
      carbs: acc.carbs + entry.carbs,
    }),
    { ...initialTotals },
  );

export const fetchTotals = async (): Promise<Totals> => {
  try {
    const response = await apiClient.get<TodaysFoodEntriesResponse[]>(
      ROUTES.getTodaysFoodEntries(),
    );

    if (response.status !== 200) {
      console.warn('[Widget] Failed to fetch totals', response.status);
      return initialTotals;
    }

    return totalsFromEntries(response.data);
  } catch (error) {
    console.warn('[Widget] Failed to fetch totals', error);
    return initialTotals;
  }
};

export const requestTotalCaloriesWidgetRefresh = async () => {
  if (Platform.OS !== 'android') {
    return;
  }

  try {
    const { refreshTotalCaloriesWidget } =
      await import('@/modules/widget/total-calories-widget/helpers');

    await refreshTotalCaloriesWidget();
  } catch (error) {
    console.warn('[Widget] Failed to refresh TotalCalories widget', error);
  }
};
