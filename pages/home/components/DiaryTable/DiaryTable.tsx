import { VStack } from '@/shared/componens/ui/vstack';
import { Text } from 'react-native';
import { useMemo } from 'react';
import { HeaderRow } from './rows/HeaderRow';
import { mapEntriesToTableData } from './helpers';
import { DiaryTableView } from './DiaryTableView';
import { useTodaysFoodEntries } from '@/modules/food-entry/hooks/useTotaysFoodEntries';

export const DiaryTable = () => {
  const { data: todaysFoodEntries = [], isLoading } = useTodaysFoodEntries();

  const tableData = useMemo(
    () => mapEntriesToTableData(todaysFoodEntries),
    [todaysFoodEntries],
  );

  return (
    <VStack className="w-full flex-1">
      <HeaderRow />

      {isLoading ? (
        <Text>Loading...</Text>
      ) : (
        <DiaryTableView
          data={tableData}
          onDelete={() => {
            alert('delete');
          }}
        />
      )}
    </VStack>
  );
};
