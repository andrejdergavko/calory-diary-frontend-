'use no memo';
import React from 'react';
import { FlexWidget } from 'react-native-android-widget';
import { initialMacroTargets, initialTotals } from './helpers';
import { Totals } from './types';
import WNutrientIndicator from './components/WNutrientIndicator';
import WCaloriesIndicator from './components/WCaloriesIndicator';
import WAddMealButton from './components/WAddMealButton';
import { WIDGET_HOME_URI, WIDGET_OPEN_URI_ACTION } from '../constants';
import { MacroTargets } from '@/modules/macro-targets/types';

const nutrientMap = [
  { label: 'Белки', key: 'protein' },
  { label: 'Жиры', key: 'fat' },
  { label: 'Углеводы', key: 'carbs' },
] as const;

const calculatePercentage = (value: number, goal: number) =>
  Math.min(100, Math.round((goal > 0 ? value / goal : 0) * 100));

export interface TotalCaloriesWidgetProps {
  totals?: Partial<Totals>;
  macroTargets?: Partial<MacroTargets>;
}

export function TotalCaloriesWidget({
  totals = initialTotals,
  macroTargets = initialMacroTargets,
}: TotalCaloriesWidgetProps) {
  const macroRows = nutrientMap.map((nutrient) => {
    const value = totals?.[nutrient.key] ?? 0;
    const percent = calculatePercentage(
      value ?? 0,
      macroTargets?.[nutrient.key] ?? 0,
    );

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
            value={row.value ?? 0}
            goal={macroTargets?.[row.key] ?? 0}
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
        <WCaloriesIndicator
          calories={totals?.['calories'] ?? 0}
          goal={macroTargets?.['calories'] ?? 0}
        />
      </FlexWidget>

      <WAddMealButton />
    </FlexWidget>
  );
}
