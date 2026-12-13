import { CalendarCheck, Scissors, ShieldCheck, Star, type LucideIcon } from 'lucide-react-native';
import { ScrollView, View } from 'react-native';

import { Card, CardContent } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { H1, H3, Muted, Text } from '@/components/ui/text';
import Constants from 'expo-constants';

const features: { icon: LucideIcon; title: string; body: string }[] = [
  { icon: Scissors, title: 'Find great barbers', body: 'Browse barbershops near you with real photos, prices and ratings.' },
  { icon: CalendarCheck, title: 'Book in seconds', body: 'Pick a service and a time slot that suits you — no phone calls.' },
  { icon: Star, title: 'Honest reviews', body: 'Ratings come from customers who actually got the cut.' },
  { icon: ShieldCheck, title: 'Secure by design', body: 'Your account and bookings are protected end to end.' },
];

export default function AboutScreen() {
  return (
    <ScrollView className="flex-1 bg-background" contentContainerClassName="px-6 pb-12 pt-4">
      <H1>Your next cut, sorted.</H1>
      <Muted className="mt-3 text-base leading-6">
        BarberBook connects you with the best barbershops in town. Search by city, compare prices and reviews, and
        reserve your seat — all from your phone.
      </Muted>

      <View className="mt-8 gap-4">
        {features.map(({ icon: Icon, title, body }) => (
          <Card key={title}>
            <CardContent className="flex-row gap-4 pt-5">
              <Icon size={28} color="#FF385C" strokeWidth={1.75} />
              <View className="flex-1">
                <H3>{title}</H3>
                <Muted className="mt-1 text-base">{body}</Muted>
              </View>
            </CardContent>
          </Card>
        ))}
      </View>

      <Separator className="my-8" />
      <H3>For barbershop owners</H3>
      <Muted className="mt-2 text-base leading-6">
        List your shop, manage services and handle reservations from the BarberBook admin panel.
      </Muted>
      <Text className="mt-8 text-center text-xs text-muted-foreground">Version {Constants.expoConfig?.version}</Text>
    </ScrollView>
  );
}
