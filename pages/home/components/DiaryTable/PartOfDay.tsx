import { Text } from '@/shared/componens/ui/text';

export const PartOfDay = ({ partOfDay }: { partOfDay: string }) => {
  return (
    <Text className="w-full h-[20px] px-4 py-1 text-[10px] uppercase tracking-[0.36em] text-primary/70 bg-background-50">
      {partOfDay}
    </Text>
  );
};
