'use client';

import { Stack } from 'expo-router';
import { LogBox, Platform } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { useEffect } from 'react';
import * as NavigationBar from 'expo-navigation-bar';

import { GluestackUIProvider } from '@/shared/componens/ui/gluestack-ui-provider';
import '@/global.css';
import { TabBar } from '@/shared/componens/TabBar/TabBar';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';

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
    <GluestackUIProvider mode="light">
      <QueryClientProvider client={queryClient}>
        <GestureHandlerRootView style={{ flex: 1 }}>
          {/* <StatusBar barStyle="light-content" backgroundColor="#25292e" /> */}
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
