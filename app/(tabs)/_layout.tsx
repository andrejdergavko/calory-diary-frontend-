import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerStyle: {
          backgroundColor: '#25292e',
        },
        headerTintColor: '#fff',
        headerShadowVisible: false,

        tabBarStyle: {
          backgroundColor: '#25292e',
        },
        tabBarActiveTintColor: '#C1C1C1',
        tabBarInactiveTintColor: '#747474',
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerTitle: 'Home',
          headerShown: true,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="home" color={color} size={size} />
          ),
        }}
      />
      <Tabs.Screen
        name="about"
        options={{
          headerTitle: 'About',
          headerShown: true,
          tabBarIcon: ({ color, size }) => (
            <Ionicons name="information-circle" color={color} size={size} />
          ),
        }}
      />
    </Tabs>
  );
}
