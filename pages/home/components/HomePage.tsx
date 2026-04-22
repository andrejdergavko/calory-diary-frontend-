import { Box } from '@/shared/componens/ui/box';
import { TotalCaloriesStats } from './TotalCaloriesStats/TotalCaloriesStats';
// import { DiaryTable } from './DiaryTable/DiaryTable';
// import { Text } from '@/shared/componens/ui/text';

export const HomePage = () => {
  return (
    <Box className="h-full flex flex-col">
      <Box className="mt-5">
        <TotalCaloriesStats />
      </Box>

      {/* <Text className="px-4 pt-3 text-primary uppercase tracking-widest text-2xs font-bold">
        Дневник питания
      </Text>
      <DiaryTable /> */}
    </Box>
  );
};
