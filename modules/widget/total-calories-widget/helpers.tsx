import React from 'react';
import {
  WidgetTaskHandlerProps,
  requestWidgetUpdate,
} from 'react-native-android-widget';
import { TotalCaloriesWidget } from './TotalCaloriesWidget';
import { TOTAL_CALORIES_WIDGET_NAME } from '../constants';
import apiClient from '@/shared/lib/axiosClient';
import { ROUTES } from '@/shared/api/routes';
import type { TodaysFoodEntriesResponse } from '@/modules/food-entry/hooks/useTodaysFoodEntries';
import { Totals } from './types';
import { Platform } from 'react-native';
import { MacroTargets } from '@/modules/macro-targets/types';
import {
  calculateFoodCalories,
  calculateFoodNutrient,
} from '@/shared/utils/food';

export const renderTotalCaloriesWidget = async (
  props: WidgetTaskHandlerProps,
) => {
  props.renderWidget(<TotalCaloriesWidget totals={initialTotals} />);

  const totals = await fetchTotalsAndMacros();

  props.renderWidget(
    <TotalCaloriesWidget
      totals={totals?.totals}
      macroTargets={totals?.macroTargets}
    />,
  );
};

export async function refreshTotalCaloriesWidget() {
  try {
    const totals = await fetchTotalsAndMacros();

    await requestWidgetUpdate({
      widgetName: TOTAL_CALORIES_WIDGET_NAME,
      renderWidget: () => (
        <TotalCaloriesWidget
          totals={totals?.totals}
          macroTargets={totals?.macroTargets}
        />
      ),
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

export const initialMacroTargets: MacroTargets = {
  calories: 0,
  protein: 0,
  carbs: 0,
  fat: 0,
};

export const totalsFromEntries = (
  entries: TodaysFoodEntriesResponse[],
): Totals =>
  entries.reduce(
    (acc, entry) => ({
      calories:
        acc.calories +
        calculateFoodCalories(
          entry.proteinPer100g,
          entry.fatPer100g,
          entry.carbsPer100g,
          entry.weight,
        ),
      protein:
        acc.protein + calculateFoodNutrient(entry.proteinPer100g, entry.weight),
      fat: acc.fat + calculateFoodNutrient(entry.fatPer100g, entry.weight),
      carbs:
        acc.carbs + calculateFoodNutrient(entry.carbsPer100g, entry.weight),
    }),
    { ...initialTotals },
  );

export const fetchTotalsAndMacros = async (): Promise<{
  totals?: Totals;
  macroTargets?: MacroTargets;
}> => {
  try {
    const [totalsResponse, macroTargetsResponse] = await Promise.all([
      apiClient.get<TodaysFoodEntriesResponse[]>(ROUTES.getTodaysFoodEntries()),
      apiClient.get<MacroTargets>(ROUTES.macroTargets()),
    ]);

    if (
      ![200, 201].includes(totalsResponse.status) ||
      ![200, 201].includes(macroTargetsResponse.status)
    ) {
      console.warn('[Widget] Failed to fetch totals and macros');
      return {};
    }

    return {
      totals: totalsFromEntries(totalsResponse.data),
      macroTargets: macroTargetsResponse.data,
    };
  } catch (error) {
    console.warn('[Widget] Failed to fetch totals', error);
    return {};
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
