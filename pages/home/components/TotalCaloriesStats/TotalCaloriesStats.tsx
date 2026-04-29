'use client';

import { useMemo } from 'react';

import { Box } from '@/shared/componens/ui/box';
import { Text } from '@/shared/componens/ui/text';
import { DonutChart } from '@/shared/componens/DonutChart/DonutChart';
import { calculateTotals } from './utils';
import { useTodaysFoodEntries } from '@/modules/food-entry/hooks/useTodaysFoodEntries';
import { HStack } from '@/shared/componens/ui/hstack';
import { VStack } from '@/shared/componens/ui/vstack';
import { useMacroTargets } from '@/modules/macro-targets/hooks/useMacroTargets';

const NutrientIndicator = ({
  nutrient,
  value,
  goal,
}: {
  nutrient: string;
  value: number;
  goal: number;
}) => {
  const percent = useMemo(
    () => Math.min(100, value && goal ? Math.round((value / goal) * 100) : 0),
    [value, goal],
  );

  return (
    <HStack className="gap-2">
      <DonutChart
        size={35}
        strokeWidth={3}
        progress={percent}
        color="#C6C6C6"
        backgroundColor="#3E3E3E"
      />
      <VStack className="">
        <Text className="text-2xs font-normal text-typography-100 uppercase">
          {nutrient}
        </Text>
        <Text className="text-2xs font-bold text-typography-200">
          {value} / {goal}
        </Text>
      </VStack>
    </HStack>
  );
};

export const TotalCaloriesStats = () => {
  const { data: todaysFoodEntries = [] } = useTodaysFoodEntries();
  const { data: macroTargets } = useMacroTargets();

  const totals = calculateTotals(todaysFoodEntries);
  const caloriesProgress = useMemo(
    () =>
      Math.min(
        100,
        totals.calories && macroTargets?.calories
          ? Math.round((totals.calories / macroTargets?.calories) * 100)
          : 0,
      ),
    [totals.calories, macroTargets?.calories],
  );

  const macroData = [
    {
      label: 'Белки',
      value: totals.protein,
      labelClass: 'text-blue-500',
      goal: macroTargets?.protein ?? 0,
    },
    {
      label: 'Жиры',
      value: totals.fat,
      labelClass: 'text-amber-500',
      goal: macroTargets?.fat ?? 0,
    },
    {
      label: 'Углеводы',
      value: totals.carbs,
      labelClass: 'text-emerald-500',
      goal: macroTargets?.carbs ?? 0,
    },
  ];

  return (
    <Box className="m-0 p-4 h-[236px] bg-background-900">
      <HStack className="gap-8 px-4 items-center">
        <Box className="grow items-center justify-center flex">
          <DonutChart
            size={127}
            strokeWidth={4}
            progress={caloriesProgress}
            color="#C6C6C6"
            backgroundColor="#3E3E3E"
          >
            <VStack className="items-center gap-1">
              <Text className="text-md text-typography-500 tracking-tight">
                Ккал
              </Text>
              <Text className="text-3xl font-medium text-typography-100 tracking-tight">
                {totals.calories.toLocaleString('ru-RU')}
              </Text>
              <Text className="text-xs font-bold text-typography-300 tracking-[0.25em] uppercase">
                /{macroTargets?.calories?.toLocaleString('ru-RU')}
              </Text>
            </VStack>
          </DonutChart>
        </Box>

        <VStack className="gap-3 mr-4">
          {macroData.map((macro) => (
            <NutrientIndicator
              key={macro.label}
              nutrient={macro.label}
              value={macro.value}
              goal={macro.goal}
            />
          ))}
        </VStack>
      </HStack>
    </Box>
  );
};
