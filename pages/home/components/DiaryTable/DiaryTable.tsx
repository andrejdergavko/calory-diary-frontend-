import { VStack } from '@/shared/componens/ui/vstack';
import { BodyRow } from './rows/BodyRow';
import { useTodaysFoodEntries } from '@/modules/food-entry/hooks/useTotaysFoodEntries';
import { Text, ScrollView } from 'react-native';
import { useMemo } from 'react';
import { HeaderRow } from './rows/HeaderRow';
import { PartOfDay } from './rows/PartOfDay';
import { mapEntriesToTableData } from './helpers';
import { TableDataType } from './types';

export const DiaryTable = () => {
  const { data: todaysFoodEntries = [], isLoading } = useTodaysFoodEntries();

  const tableData = useMemo(
    () => mapEntriesToTableData(todaysFoodEntries),
    [todaysFoodEntries],
  );

  return (
    <VStack className="w-full flex-1">
      <HeaderRow />

      {isLoading && <Text>Loading...</Text>}

      <ScrollView
        contentContainerStyle={{ paddingBottom: 200 }}
        showsVerticalScrollIndicator
      >
        {!isLoading &&
          tableData.map((row) => {
            if (row.type === TableDataType.Category) {
              return (
                <PartOfDay
                  key={row.data.category}
                  partOfDay={row.data.label || ''}
                />
              );
            }

            return <BodyRow key={row.data.id} data={row.data} />;
          })}
      </ScrollView>
    </VStack>
  );
};
