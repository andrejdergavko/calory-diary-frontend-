import { VStack } from '@/shared/componens/ui/vstack';
import { Text } from 'react-native';
import { useMemo, useState } from 'react';
import { HeaderRow } from './rows/HeaderRow';
import { mapEntriesToTableData } from './helpers';
import { DiaryTableView } from './DiaryTableView';
import { useTodaysFoodEntries } from '@/modules/food-entry/hooks/useTodaysFoodEntries';
import { useDeleteFoodEntry } from '@/modules/food-entry/hooks/useDeleteFoodEntry';
import { FoodData, FoodTableData } from './types';
import EditFoodEntryModal from '@/modules/food-entry/components/EditFoodEntryModal';

export const DiaryTable = () => {
  const { data: todaysFoodEntries = [], isLoading } = useTodaysFoodEntries();
  const { mutate: deleteFoodEntry, isPending: isDeleting } =
    useDeleteFoodEntry();
  const [editingFoodEntry, setEditingFoodEntry] = useState<FoodData | null>(
    null,
  );

  const tableData = useMemo(
    () => mapEntriesToTableData(todaysFoodEntries),
    [todaysFoodEntries],
  );

  const handleDelete = (entry: FoodTableData) => {
    deleteFoodEntry(entry.data.id);
  };

  const handleEdit = (entry: FoodTableData) => {
    setEditingFoodEntry(entry.data);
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
          onEdit={handleEdit}
          isDeleting={isDeleting}
          // isEditing={isEditing}
        />
      )}
      {editingFoodEntry && (
        <EditFoodEntryModal
          onClose={() => setEditingFoodEntry(null)}
          foodEntry={editingFoodEntry}
        />
      )}
    </VStack>
  );
};
