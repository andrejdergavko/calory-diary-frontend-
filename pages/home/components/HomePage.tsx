import { Box } from '@/shared/componens/ui/box';
import { TotalCaloriesStats } from './TotalCaloriesStats/TotalCaloriesStats';
import { DiaryTable } from './DiaryTable/DiaryTable';

export const HomePage = () => {
  return (
    <Box className="h-full flex flex-col">
      <Box className="mt-2">
        <TotalCaloriesStats />
      </Box>

      <Box className="flex-1 mt-[-80px] bg-white shadow">
        <DiaryTable />
      </Box>
    </Box>
  );
};
