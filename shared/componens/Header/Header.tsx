import { Text } from '@/shared/componens/ui/text';
import { Box } from '@/shared/componens/ui/box';
import {
  Avatar,
  AvatarFallbackText,
  AvatarImage,
} from '@/shared/componens/ui/avatar';
import { VStack } from '../ui/vstack';
import { HStack } from '../ui/hstack';
import { Heading } from '../ui/heading';
import { MenuIcon } from 'lucide-react-native';
import {
  Menu,
  MenuItem,
  MenuItemLabel,
  MenuSeparator,
} from '@/shared/componens/ui/menu';
import { Button, ButtonIcon } from '../ui/button';
import { RelativePathString, router } from 'expo-router';

export const Header = () => {
  return (
    <Box className="flex flex-row justify-between items-center px-4 ">
      <Box className="w-full flex flex-row justify-between gap-2">
        <HStack className="flex flex-row items-center gap-3">
          <Avatar className="bg-background-900">
            {/* <AvatarImage
              source={{
                uri: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=687&q=80',
              }}
              className=" rounded-full"
            /> */}
            <AvatarFallbackText className="text-white">
              Arlene McCoy
            </AvatarFallbackText>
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
        <Box className="py-3 px-1">
          <Menu
            offset={10}
            placement="bottom right"
            trigger={({ ...triggerProps }) => {
              return (
                <Button {...triggerProps} variant="link">
                  <ButtonIcon as={MenuIcon} />
                </Button>
              );
            }}
          >
            <MenuItem
              key="Help Center"
              textValue="Help Center"
              className="p-2"
              onPress={() => router.push('/settings' as RelativePathString)}
            >
              <MenuItemLabel size="lg">Настройки</MenuItemLabel>
            </MenuItem>
            <MenuSeparator />
            <MenuItem key="Logout" textValue="Logout" className="p-2">
              <MenuItemLabel size="lg">Выйти</MenuItemLabel>
            </MenuItem>
          </Menu>
        </Box>
      </Box>
    </Box>
  );
};
