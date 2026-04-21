import { Box } from '@/shared/componens/ui/box';
import { Text } from '@/shared/componens/ui/text';

export const BaseRow = ({
  cells,
  rowClassName,
}: {
  cells: { data: React.ReactNode; className?: string }[];
  rowClassName?: string;
}) => {
  return (
    <Box
      className={`flex flex-row gap-1 justify-between items-center ${rowClassName}`}
    >
      <Text className={`px-4 py-2 flex-1 w-full ${cells[0].className}`}>
        {cells[0].data}
      </Text>
      <Text className={`w-[22px] py-2 ${cells[1].className}`}>
        {cells[1].data}
      </Text>
      <Text className={`w-[22px] py-2 ${cells[2].className}`}>
        {cells[2].data}
      </Text>
      <Text className={`w-[22px] py-2 ${cells[3].className}`}>
        {cells[3].data}
      </Text>
      <Text className={`w-[32px] py-2 ${cells[4].className}`}>
        {cells[4].data}
      </Text>
    </Box>
  );
};
