import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

export const Row = ({
  id,
  name,
  protein,
  fat,
  carbs,
  calories,
}: {
  id: number;
  name: string;
  protein: number;
  fat: number;
  carbs: number;
  calories: number;
}) => {
  const commonTextStyle = 'text-2xs font-semibold text-typography-950';
  return (
    <Box className="flex flex-row justify-between items-center">
      <Text className={`px-4 py-3 flex-1 ${commonTextStyle} `}>{name}</Text>
      <Text className={`px-1 py-2 text-center ${commonTextStyle} `}>
        {protein}
      </Text>
      <Text className={`px-1 py-2 text-center ${commonTextStyle} `}>{fat}</Text>
      <Text className={`px-1 py-2 text-center ${commonTextStyle} `}>
        {carbs}
      </Text>
      <Text className={`px-4 py-2 text-right ${commonTextStyle} `}>
        {calories}
      </Text>
    </Box>
  );
};
