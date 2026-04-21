import { BaseRow } from './BaseRow';

export const BodyRow = ({
  id,
  name,
  protein,
  fat,
  carbs,
  calories,
}: {
  id: number;
  name: string;
  protein: number;
  fat: number;
  carbs: number;
  calories: number;
}) => {
  const commonTextStyle = 'text-2xs font-semibold text-typography-950';
  return (
    <BaseRow
      cells={[
        { data: name, className: commonTextStyle },
        { data: protein, className: commonTextStyle },
        { data: fat, className: commonTextStyle },
        { data: carbs, className: commonTextStyle },
        { data: calories, className: commonTextStyle },
      ]}
    />
  );
};
