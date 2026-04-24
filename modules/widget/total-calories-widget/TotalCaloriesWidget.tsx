'use no memo';
import React from 'react';
import { FlexWidget } from 'react-native-android-widget';
import { initialTotals } from './helpers';
import { Totals } from './types';
import WNutrientIndicator from './components/WNutrientIndicator';
import WCaloriesIndicator from './components/WCaloriesIndicator';
import WAddMealButton from './components/WAddMealButton';
import { WIDGET_HOME_URI, WIDGET_OPEN_URI_ACTION } from '../constants';

const dailyGoal = 2330;
const macroGoal = 100;

const nutrientMap = [
  { label: 'Белки', key: 'protein' },
  { label: 'Жиры', key: 'fat' },
  { label: 'Углеводы', key: 'carbs' },
] as const;

const calculatePercentage = (value: number, goal: number) =>
  Math.min(100, Math.round((goal > 0 ? value / goal : 0) * 100));

export interface TotalCaloriesWidgetProps {
  totals?: Totals;
}

export function TotalCaloriesWidget({
  totals = initialTotals,
}: TotalCaloriesWidgetProps) {
  const macroRows = nutrientMap.map((nutrient) => {
    const value = totals[nutrient.key];
    const percent = calculatePercentage(value, macroGoal);
    return {
      ...nutrient,
      value,
      percent,
    };
  });

  return (
    <FlexWidget
      clickAction={WIDGET_OPEN_URI_ACTION}
      clickActionData={{ uri: WIDGET_HOME_URI }}
      style={{
        height: 'match_parent',
        width: 'match_parent',
        padding: 6,
        borderRadius: 24,
        backgroundColor: '#02040A',
        flexDirection: 'row',
        justifyContent: 'flex-start',
      }}
    >
      <FlexWidget
        style={{
          flexDirection: 'column',
          height: 'match_parent',
          justifyContent: 'space-between',
        }}
      >
        {macroRows.map((row) => (
          <WNutrientIndicator
            key={row.label}
            label={row.label}
            value={row.value}
            goal={macroGoal}
          />
        ))}
      </FlexWidget>

      <FlexWidget
        style={{
          flex: 1,
          flexDirection: 'column',
          height: 'match_parent',
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <WCaloriesIndicator calories={totals.calories} goal={dailyGoal} />
      </FlexWidget>

      <WAddMealButton />
    </FlexWidget>
  );
}
