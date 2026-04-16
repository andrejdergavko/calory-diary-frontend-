'use client';

import { Box } from '@/components/ui/box';
import { Text } from '@/components/ui/text';
import { DiaryTable } from '@/pages/home/components/DiaryTable/DiaryTable';
import { TotalCaloriesStats } from '@/pages/home/components/TotalCaloriesStats';

export default function Home() {
  return (
    <Box className=" mt-10">
      <TotalCaloriesStats />

      <Text className="px-4 pt-3 text-primary uppercase tracking-widest text-2xs font-bold">
        Дневник питания
      </Text>

      <DiaryTable />
    </Box>
  );
}
