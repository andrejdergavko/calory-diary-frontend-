'use client';
import React from 'react';
import { Box } from '@/components/ui/box';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Pressable } from '@/components/ui/pressable';
import { View } from 'react-native';
import { AntDesign, Ionicons, MaterialIcons } from '@expo/vector-icons';
import { useRouter, usePathname, RelativePathString } from 'expo-router';
import type { MaterialCommunityIcons as MCIType } from '@expo/vector-icons';
import { VStack } from '@/components/ui/vstack';
import { Icon } from '@/components/ui/icon';

const TabBarItem = ({
  icon,
  handlePress,
}: {
  icon: React.ReactNode;
  handlePress: () => void;
}) => {
  return (
    <Pressable
      className="w-14 flex flex-col items-center justify-center  active:scale-95 transition-transform"
      onPress={handlePress}
    >
      {icon}
    </Pressable>
  );
};

export const TabBar = () => {
  const router = useRouter();
  const currentPathname = usePathname();

  // const isActive = (route: RelativePathString) => {
  //   return currentPathname === route;
  // };

  const handlePress = (id: string) => {
    if (id === 'diary') {
      router.push('/pages/diary' as RelativePathString);
    } else if (id === 'stats') {
      router.push('/pages/stats' as RelativePathString);
    } else if (id === 'add') {
      router.push('/pages/add' as RelativePathString);
    } else if (id === 'settings') {
      router.push('/pages/settings' as RelativePathString);
    } else if (id === 'profile') {
      router.push('/pages/profile' as RelativePathString);
    }
  };

  return (
    <Box className="fixed bottom-0 left-0 right-0 z-50 h-[100px]">
      <Box className="mt-1 flex flex-row w-full justify-between items-center px-4">
        <TabBarItem
          icon={
            <MaterialIcons
              name="edit-note"
              size={32}
              color={
                currentPathname === '/pages/diary' ? 'primary.500' : 'gray.500'
              }
            />
          }
          handlePress={() => router.push('/pages/diary' as RelativePathString)}
        />

        <TabBarItem
          icon={<Ionicons name="stats-chart" size={24} color="black" />}
          handlePress={() => router.push('/pages/stats' as RelativePathString)}
        />

        <TabBarItem
          icon={<AntDesign name="plus" size={24} color="black" />}
          handlePress={() => alert('add')}
        />

        <TabBarItem
          icon={<Ionicons name="settings-sharp" size={24} color="black" />}
          handlePress={() =>
            router.push('/pages/settings' as RelativePathString)
          }
        />

        <TabBarItem
          icon={<Ionicons name="settings-sharp" size={24} color="black" />}
          handlePress={() =>
            router.push('/pages/profile' as RelativePathString)
          }
        />
      </Box>
    </Box>
  );
};
