import { Box } from '@/shared/componens/ui/box';
import { TotalCaloriesStats } from './TotalCaloriesStats/TotalCaloriesStats';
// import { TotalCaloriesWidget } from '@/modules/widget/total-calories-widget/TotalCaloriesWidget';
// import { WidgetPreview } from 'react-native-android-widget';
import { DiaryTable } from './DiaryTable/DiaryTable';

export const HomePage = () => {
  return (
    <Box className="h-full flex flex-col">
      <Box className="mt-2">
        <TotalCaloriesStats />
      </Box>

      <Box className="flex-1 mt-[-80px] bg-white shadow">
        <DiaryTable />
        {/* <WidgetPreview
          renderWidget={() => (
            <TotalCaloriesWidget
              totals={{
                calories: 100,
                protein: 10,
                fat: 10,
                carbs: 10,
              }}
            />
          )}
          width={350}
          height={100}
        /> */}
      </Box>
    </Box>
  );
};
