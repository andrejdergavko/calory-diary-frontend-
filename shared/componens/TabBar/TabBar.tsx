'use client';
import React from 'react';
import { Box } from '@/components/ui/box';
import { HStack } from '@/components/ui/hstack';
import { Text } from '@/components/ui/text';
import { Pressable } from '@/components/ui/pressable';
import { View } from 'react-native';
import { MaterialCommunityIcons, MaterialIcons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';
import type { MaterialCommunityIcons as MCIType } from '@expo/vector-icons';

interface NavItem {
  id: string;
  label: string;
  icon: keyof typeof MCIType.glyphMap;
  route: string;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'garden', label: 'САД', icon: 'leaf', route: '/pages/garden' },
  { id: 'diary', label: 'ДНЕВНИК', icon: 'book-open', route: '/pages/diary' },
  { id: 'settings', label: 'НАСТРОЙКИ', icon: 'cog', route: '/pages/settings' },
  { id: 'profile', label: 'ПРОФИЛЬ', icon: 'account', route: '/pages/profile' },
];

export const TabBar = () => {
  const router = useRouter();
  const pathname = usePathname();

  return (
    <Box className="fixed bottom-0 left-0 right-0 z-50 h-[60px]">
      <Box className="flex flex-row w-full justify-between items-center px-4">
        <Pressable className="flex flex-col items-center justify-center w-14 active:scale-95 transition-transform">
          <MaterialIcons name="edit-note" size={24} color="black" />
          <Text
            className={`text-[8px] font-bold uppercase tracking-tighter mt-0.5 ${1}`}
          >
            Дневник
          </Text>
        </Pressable>

        <Pressable className="flex flex-col items-center justify-center w-14 transition-transform">
          <MaterialIcons name="edit-note" size={24} color="black" />
          <Text
            className={`text-[8px] font-bold uppercase tracking-tighter mt-0.5 ${1}`}
          >
            Сад
          </Text>
        </Pressable>
      </Box>
    </Box>
  );
};
