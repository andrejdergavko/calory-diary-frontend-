import { BaseRow } from './BaseRow';

export const HeaderRow = () => {
  const commonTextStyle =
    'text-typography-300 text-2xs font-semibold uppercase';

  return (
    <BaseRow
      cells={[
        { data: 'Продукт', className: commonTextStyle },
        { data: 'Б', className: commonTextStyle },
        { data: 'Ж', className: commonTextStyle },
        { data: 'У', className: commonTextStyle },
        { data: 'ККАЛ', className: commonTextStyle },
      ]}
    />
  );
};
