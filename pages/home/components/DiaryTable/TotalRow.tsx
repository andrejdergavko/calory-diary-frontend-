import { BaseRow } from './BaseRow';

export const TotalRow = ({
  protein,
  fat,
  carbs,
  calories,
}: {
  protein: number;
  fat: number;
  carbs: number;
  calories: number;
}) => {
  const commonTextStyle =
    'text-typography-900 text-2xs font-semibold uppercase';
  return (
    <BaseRow
      cells={[
        {
          data: 'Итого за день',
          className: `${commonTextStyle} tracking-[0.36em]`,
        },
        {
          data: protein,
          className: `${commonTextStyle} overflow-hidden `,
        },
        {
          data: fat,
          className: `${commonTextStyle} overflow-hidden`,
        },
        {
          data: carbs,
          className: `${commonTextStyle} overflow-hidden`,
        },
        {
          data: calories,
          className: `${commonTextStyle} overflow-hidden`,
        },
      ]}
      rowClassName="gap-1 border-t border-typography-200"
    />
  );
};
