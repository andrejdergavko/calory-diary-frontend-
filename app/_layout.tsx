'use client';

import { Stack } from 'expo-router';
import { LogBox, Platform, StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useEffect } from 'react';
import * as NavigationBar from 'expo-navigation-bar';

import { GluestackUIProvider } from '@/shared/componens/ui/gluestack-ui-provider';
import '@/global.css';
import { TabBar } from '@/shared/componens/TabBar/TabBar';
import { QueryClientProvider } from '@tanstack/react-query';
import { queryClient } from '@/shared/lib/query-client';
import { KeyboardProvider } from 'react-native-keyboard-controller';

import { Header } from '@/shared/componens/Header/Header';
import { Box } from '@/shared/componens/ui/box';
LogBox.ignoreAllLogs();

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
      <KeyboardProvider>
        <QueryClientProvider client={queryClient}>
          <GestureHandlerRootView style={{ flex: 1 }}>
            <StatusBar barStyle="dark-content" />
            <Box className="mt-[40px]">
              <Header />
            </Box>
            <Stack
              screenOptions={{
                contentStyle: { backgroundColor: '#FFFFFF' },
              }}
            >
              <Stack.Screen name="index" options={{ headerShown: false }} />
              <Stack.Screen name="settings" options={{ headerShown: false }} />
            </Stack>
            <TabBar />
          </GestureHandlerRootView>
        </QueryClientProvider>
      </KeyboardProvider>
    </GluestackUIProvider>
  );
}
