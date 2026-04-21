'use client';
import React, { useState } from 'react';
import { Box } from '@/shared/componens/ui/box';
import { Pressable } from '@/shared/componens/ui/pressable';
import { usePathname, RelativePathString, router } from 'expo-router';
import { Icon } from '@/shared/componens/ui/icon';
import {
  NotebookPen,
  ChartNoAxesColumn,
  Plus,
  Settings,
  User,
} from 'lucide-react-native';
import { AddMealDrawer } from '../AddMealDrawer/AddMealDrawer';

const TabBarItem = ({
  id,
  icon,
  handlePress,
  isActive = false,
}: {
  id: string;
  icon: React.ElementType<any>;
  handlePress: () => void;
  isActive?: boolean;
}) => {
  return (
    <Pressable
      className={`p-3 w-14 flex flex-col items-center justify-center active:scale-95 transition-transform `}
      onPress={handlePress}
    >
      <Icon
        as={icon}
        size="xl"
        className={`${
          isActive ? 'text-typography-900' : 'text-typography-400'
        }`}
      />
    </Pressable>
  );
};

export const TabBar = () => {
  const currentPathname = usePathname();
  const [showAddMealDrawer, setShowAddMealDrawer] = useState(false);

  const tabBarItems = [
    {
      id: 'diary',
      path: '/',
      icon: NotebookPen,
      handlePress: () => router.push('/' as RelativePathString),
    },

    {
      id: 'statistics',
      path: '/statistics',
      icon: ChartNoAxesColumn,
      handlePress: () => router.push('/statistics' as RelativePathString),
    },
    {
      id: 'add',
      path: '/add',
      icon: Plus,
      handlePress: () => setShowAddMealDrawer(true),
    },
    {
      id: 'settings',
      path: '/settings',
      icon: Settings,
      handlePress: () => router.push('/settings' as RelativePathString),
    },
    {
      id: 'profile',
      path: '/profile',
      icon: User,
      handlePress: () => router.push('/profile' as RelativePathString),
    },
  ];

  return (
    <>
      <Box className="fixed bottom-0 left-0 right-0 z-50 h-[110px]">
        <Box className="mt-2 flex flex-row w-full justify-between items-center px-4">
          {tabBarItems.map((item) => (
            <TabBarItem
              key={item.id}
              {...item}
              isActive={currentPathname === item.path}
            />
          ))}
        </Box>
      </Box>
      <AddMealDrawer
        showDrawer={showAddMealDrawer}
        setShowDrawer={setShowAddMealDrawer}
      />
    </>
  );
};
