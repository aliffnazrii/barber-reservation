import { router } from 'expo-router';
import { CalendarDays } from 'lucide-react-native';
import { ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { Button } from '@/components/ui/button';
import { H1, Text } from '@/components/ui/text';
import { useAuth } from '@/lib/auth';

/** Placeholder — booking flow will be designed with the business domain. */
export default function BookingsScreen() {
  const { user } = useAuth();

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <ScrollView contentContainerClassName="px-6 pt-6">
        <H1>Bookings</H1>
        {user ? (
          <EmptyState icon={CalendarDays} title="No bookings... yet!" description="Time for a fresh cut? Find a barber near you.">
            <Button onPress={() => router.navigate('/')}>
              <Text>Start searching</Text>
            </Button>
          </EmptyState>
        ) : (
          <EmptyState icon={CalendarDays} title="Log in to see your bookings" description="Once you log in, your upcoming and past appointments will appear here.">
            <Button onPress={() => router.push('/login')}>
              <Text>Log in</Text>
            </Button>
          </EmptyState>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}
