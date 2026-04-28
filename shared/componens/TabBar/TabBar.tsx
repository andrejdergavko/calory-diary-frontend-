'use client';
import React, { useCallback, useState } from 'react';
import { Box } from '@/shared/componens/ui/box';
import { Pressable } from '@/shared/componens/ui/pressable';
import { usePathname, RelativePathString, router } from 'expo-router';
import { Icon } from '@/shared/componens/ui/icon';
import {
  NotebookPen,
  ChartNoAxesColumn,
  Plus,
  User,
  Settings,
} from 'lucide-react-native';
import { AddMealDrawer } from '../AddMealDrawer/AddMealDrawer';
import { ButtonSpinner } from '../ui/button';
import { useWidgetAddMealDeepLink } from '@/shared/hooks/useWidgetAddMealDeepLink';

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
      className={`w-[60px] flex flex-col items-center justify-center active:scale-95 transition-transforms`}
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
  const [isProcessingMeal, setIsProcessingMeal] = useState(false);
  const openAddMealDrawer = useCallback(() => {
    setShowAddMealDrawer(true);
  }, []);

  useWidgetAddMealDeepLink(openAddMealDrawer);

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
      id: 'settings',
      path: '/settings',
      icon: Settings,
      handlePress: () => router.push('/settings' as RelativePathString),
    },
  ];

  return (
    <>
      <Box className="absolute  bg-background-0 bottom-[60px] left-[50%] translate-x-[-50%] border border-typography-50 p-2.5 rounded-[22px] z-50 flex flex-row">
        <Pressable
          className={`w-[100px] p-3 mr-3 flex flex-row items-center justify-center gap-2 bg-background-900 rounded-[18px]`}
          onPress={openAddMealDrawer}
        >
          {isProcessingMeal ? (
            <ButtonSpinner className="text-typography-100" />
          ) : (
            <Icon as={Plus} size="xl" className={`text-typography-100`} />
          )}
        </Pressable>

        {tabBarItems.map((item) => (
          <TabBarItem
            key={item.id}
            {...item}
            isActive={currentPathname === item.path}
          />
        ))}
      </Box>
      <AddMealDrawer
        showDrawer={showAddMealDrawer}
        setShowDrawer={setShowAddMealDrawer}
        setIsProcessingMeal={setIsProcessingMeal}
        isProcessingMeal={isProcessingMeal}
      />
    </>
  );
};
