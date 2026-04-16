import { Text } from '@/components/ui/text';
import { VStack } from '@/components/ui/vstack';
import { Row } from './Row';
import { tableData } from './config';
import { HeaderRow } from './HeaderRow';
import { PartOfDay } from './PartOfDay';

export const DiaryTable = () => {
  return (
    <VStack className="w-full">
      <HeaderRow />

      {tableData.map((row) => {
        if (row.type === 'category') {
          return (
            <PartOfDay
              key={row.data.category}
              partOfDay={row.data.category || ''}
            />
          );
        }

        return (
          <Row
            key={row.data.id || row.data.name}
            id={row.data.id || 0}
            name={row.data.name || ''}
            protein={row.data.protein || 0}
            fat={row.data.fat || 0}
            carbs={row.data.carbs || 0}
            calories={row.data.calories || 0}
          />
        );
      })}
    </VStack>
  );
};
