import { Text } from '@/shared/componens/ui/text';
import { Box } from '@/shared/componens/ui/box';
import { Avatar, AvatarImage } from '@/shared/componens/ui/avatar';
import { VStack } from '../ui/vstack';
import { HStack } from '../ui/hstack';
import { Heading } from '../ui/heading';

export const Header = () => {
  return (
    <Box className="flex flex-row justify-between items-center px-4 ">
      <Box className="flex flex-row items-center gap-2">
        <HStack className="flex flex-row items-center gap-3">
          <Avatar className="bg-orange-600">
            <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
              }}
              className=" rounded-2xl"
            />
            {/* <AvatarFallbackText className="text-white">
              Arlene McCoy
            </AvatarFallbackText> */}
          </Avatar>
          <VStack>
            <Text className="text-sm font-light text-typography-400">
              Отличный день!
            </Text>
            <Heading className="font-normal text-typography-900">
              Andrei Dergavko
            </Heading>
          </VStack>
        </HStack>
      </Box>
    </Box>
  );
};
