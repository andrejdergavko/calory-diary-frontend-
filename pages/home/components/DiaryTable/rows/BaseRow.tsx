import { Box } from '@/shared/componens/ui/box';
import { Text } from '@/shared/componens/ui/text';

export const BaseRow = ({
  cells,
  rowClassName,
}: {
  cells: { data: React.ReactNode; className?: string }[];
  rowClassName?: string;
}) => {
  const commonTextStyle = 'py-2';

  return (
    <Box
      className={`flex flex-row gap-1 bg-white justify-between items-center border-b border-typography-50 ${rowClassName}`}
    >
      <Text
        className={`px-4 flex-1 w-full ${commonTextStyle} ${cells[0].className}`}
      >
        {cells[0].data}
      </Text>
      <Text className={`w-[25px] ${commonTextStyle} ${cells[1].className}`}>
        {cells[1].data}
      </Text>
      <Text className={`w-[25px] ${commonTextStyle} ${cells[2].className}`}>
        {cells[2].data}
      </Text>
      <Text className={`w-[25px] ${commonTextStyle} ${cells[3].className}`}>
        {cells[3].data}
      </Text>
      <Text className={`w-[35px] ${commonTextStyle} ${cells[4].className}`}>
        {cells[4].data}
      </Text>
    </Box>
  );
};
