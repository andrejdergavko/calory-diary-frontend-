import { VStack } from '@/shared/componens/ui/vstack';
import { BodyRow } from './BodyRow';
import { tableData } from './config';
import { HeaderRow } from './HeaderRow';
import { PartOfDay } from './PartOfDay';
import { TotalRow } from './TotalRow';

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
          <BodyRow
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
      <TotalRow protein={10} fat={1} carbs={1} calories={1} />
    </VStack>
  );
};
