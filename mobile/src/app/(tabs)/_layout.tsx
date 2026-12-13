import { Tabs } from 'expo-router';
import { CalendarDays, Search, UserCircle } from 'lucide-react-native';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#FF385C',
        tabBarInactiveTintColor: '#717171',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '500' },
        tabBarStyle: { borderTopColor: '#EBEBEB' },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Explore', tabBarIcon: ({ color }) => <Search size={24} color={color} /> }} />
      <Tabs.Screen name="bookings" options={{ title: 'Bookings', tabBarIcon: ({ color }) => <CalendarDays size={24} color={color} /> }} />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: ({ color }) => <UserCircle size={24} color={color} /> }} />
    </Tabs>
  );
}
