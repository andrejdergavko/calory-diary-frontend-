'use client';

import { Stack } from 'expo-router';
import { LogBox, Platform, StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useEffect } from 'react';
import * as NavigationBar from 'expo-navigation-bar';

import { GluestackUIProvider } from '@/shared/componens/ui/gluestack-ui-provider';
import '@/global.css';
import { TabBar } from '@/shared/componens/TabBar/TabBar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

import { Header } from '@/shared/componens/Header/Header';
import { Box } from '@/shared/componens/ui/box';
LogBox.ignoreAllLogs();

export const queryClient = new QueryClient();

export default function RootLayout() {
  useEffect(() => {
    if (Platform.OS !== 'android') {
      return undefined;
    }
    NavigationBar.setBehaviorAsync('overlay-swipe').catch(() => undefined);
    NavigationBar.setVisibilityAsync('visible').catch(() => undefined);
    NavigationBar.setButtonStyleAsync('dark').catch(() => undefined);
    return () => {
      NavigationBar.setVisibilityAsync('visible').catch(() => undefined);
    };
  }, []);

  return (
    <GluestackUIProvider mode="light" style={{ backgroundColor: '#FFFFFF' }}>
      <QueryClientProvider client={queryClient}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          <StatusBar barStyle="dark-content" backgroundColor="#25292e" />
          <Box className="mt-[48px]">
            <Header />
          </Box>
          <Stack
            screenOptions={{
              contentStyle: { backgroundColor: '#fff' },
            }}
          >
            <Stack.Screen name="index" options={{ headerShown: false }} />
          </Stack>
          <TabBar />
        </GestureHandlerRootView>
      </QueryClientProvider>
    </GluestackUIProvider>
  );
}
