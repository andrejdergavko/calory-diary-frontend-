import { Text } from '@/shared/componens/ui/text';

export const PartOfDay = ({ partOfDay }: { partOfDay: string }) => {
  return (
    <Text className="w-full h-[20px] px-4 py-1 text-[10px] font-medium bg-background-200 uppercase tracking-[0.36em] text-typography-600">
      {partOfDay}
    </Text>
  );
};
