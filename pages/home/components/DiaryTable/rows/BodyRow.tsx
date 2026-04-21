import { Text } from 'react-native';
import { BaseRow } from './BaseRow';
import { Box } from '@/shared/componens/ui/box';
import { FoodData } from '../types';

const NameCell = ({ name, weight }: { name: string; weight: number }) => {
  return (
    <Box className="flex flex-colgap-1 items-start justify-end">
      <Text className="text-md font-semibold text-typography-950">{name}</Text>
      <Text className="text-2xs text-typography-500">{weight}g</Text>
    </Box>
  );
};

export const BodyRow = ({ data }: { data: FoodData }) => {
  const commonTextStyle = 'text-xs font-semibold text-typography-950';
  return (
    <BaseRow
      cells={[
        {
          data: <NameCell name={data.name} weight={data.weight} />,
          className: commonTextStyle,
        },
        { data: data.protein, className: commonTextStyle },
        { data: data.fat, className: commonTextStyle },
        { data: data.carbs, className: commonTextStyle },
        { data: data.calories, className: commonTextStyle },
      ]}
    />
  );
};
