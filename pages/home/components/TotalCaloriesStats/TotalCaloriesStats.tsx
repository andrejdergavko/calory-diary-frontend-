'use client';

import { useTodaysFoodEntries } from '@/modules/food-entry/hooks/useTotaysFoodEntries';
import { Box } from '@/shared/componens/ui/box';
import { Text } from '@/shared/componens/ui/text';
import { calculateTotals } from './utils';

const dailyGoal = 2330;

export const TotalCaloriesStats = () => {
  const { data: todaysFoodEntries = [] } = useTodaysFoodEntries();

  const totals = calculateTotals(todaysFoodEntries);

  const macroData = [
    {
      label: 'Белки',
      value: totals.protein,
      labelClass: 'text-blue-500',
    },
    {
      label: 'Жиры',
      value: totals.fat,
      labelClass: 'text-amber-500',
    },
    {
      label: 'Углеводы',
      value: totals.carbs,
      labelClass: 'text-emerald-500',
    },
  ];

  return (
    <Box className="px-4 py-5 flex flex-col justify-between">
      <Text className="text-[9px] font-bold uppercase tracking-[0.08em] text-slate-500">
        ПОТРЕБЛЕНО
      </Text>
      <Box className="flex flex-row justify-between items-end">
        <Box className="flex flex-col">
          <Box className="flex flex-row items-baseline gap-1.5">
            <Text className="text-[36px] font-extrabold tracking-tight text-slate-900">
              {totals.calories.toLocaleString('ru-RU')}
            </Text>
            <Text className="text-xs font-medium tracking-widest text-slate-500">
              / {dailyGoal.toLocaleString('ru-RU')}
            </Text>
          </Box>
        </Box>

        <Box>
          {macroData.map((macro) => (
            <Box
              key={macro.label}
              className="mb-1 flex flex-row justify-between gap-5"
            >
              <Text
                className={`text-[11px] font-bold uppercase ${macro.labelClass}`}
              >
                {macro.label}
              </Text>
              <Text className="text-[11px] font-bold text-slate-900 text-right">
                {`${macro.value.toLocaleString('ru-RU')}г`}
              </Text>
            </Box>
          ))}
        </Box>
      </Box>
    </Box>
  );
};
