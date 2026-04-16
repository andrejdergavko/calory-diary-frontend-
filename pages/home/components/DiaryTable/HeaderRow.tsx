import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';

export const HeaderRow = () => {
  const commonTextStyle =
    'text-typography-300 text-2xs font-semibold uppercase';

  return (
    <Box className="flex flex-row justify-between items-center">
      <Text className={`px-4 py-3 flex-1 ${commonTextStyle}  `}>Продукт</Text>
      <Text className={`px-1 py-2 ${commonTextStyle}`}>Б</Text>
      <Text className={`px-1 py-2 ${commonTextStyle}`}>Ж</Text>
      <Text className={`px-1 py-2 ${commonTextStyle}`}>У</Text>
      <Text className={`px-4 py-2 ${commonTextStyle}`}>ККАЛ</Text>
    </Box>
  );
};
