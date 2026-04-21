import { VStack } from '@/shared/componens/ui/vstack';
import { Text } from 'react-native';
import { useMemo } from 'react';
import { HeaderRow } from './rows/HeaderRow';
import { mapEntriesToTableData } from './helpers';
import { DiaryTableView } from './DiaryTableView';
import { useTodaysFoodEntries } from '@/modules/food-entry/hooks/useTotaysFoodEntries';
import { useDeleteFoodEntry } from '@/modules/food-entry/hooks/useDeleteFoodEntry';
import { FoodTableData } from './types';

export const DiaryTable = () => {
  const { data: todaysFoodEntries = [], isLoading } = useTodaysFoodEntries();
  const { mutate: deleteFoodEntry, isPending: isDeleting } =
    useDeleteFoodEntry();

  const tableData = useMemo(
    () => mapEntriesToTableData(todaysFoodEntries),
    [todaysFoodEntries],
  );

  const handleDelete = (entry: FoodTableData) => {
    deleteFoodEntry(entry.data.id);
  };

  return (
    <VStack className="w-full flex-1">
      <HeaderRow />

      {isLoading ? (
        <Text>Loading...</Text>
      ) : (
        <DiaryTableView
          data={tableData}
          onDelete={handleDelete}
          isDeleting={isDeleting}
          // isEditing={isEditing}
        />
      )}
    </VStack>
  );
};
