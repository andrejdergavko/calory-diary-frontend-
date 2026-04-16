'use client';

import { Box } from '@/components/ui/box';
import { TotalCaloriesStats } from '@/pages/home/components/TotalCaloriesStats';

export default function Home() {
  return (
    <Box className="mt-10">
      <TotalCaloriesStats />
    </Box>
  );
}
