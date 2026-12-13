import { Image } from 'expo-image';
import { router, useLocalSearchParams } from 'expo-router';
import { MapPin, Star } from 'lucide-react-native';
import { ActivityIndicator, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { EmptyState } from '@/components/empty-state';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { H1, H3, Muted, Text } from '@/components/ui/text';
import { useShop } from '@/hooks/use-shops';
import { useAuth } from '@/lib/auth';
import { formatPrice } from '@/lib/utils';

export default function ShopDetailScreen() {
  const { slug } = useLocalSearchParams<{ slug: string }>();
  const { shop, loading, error } = useShop(slug);
  const { user } = useAuth();

  if (loading) return <ActivityIndicator className="mt-32" color="#222" />;
  if (error || !shop) return <EmptyState icon={MapPin} title="Barbershop not found" description={error ?? undefined} />;

  return (
    <View className="flex-1 bg-background">
      <ScrollView contentContainerClassName="pb-32">
        <Image source={shop.cover_image_url} style={{ width: '100%', aspectRatio: 1.25, backgroundColor: '#EBEBEB' }} contentFit="cover" />

        <View className="px-6 pt-6">
          <H1 className="text-[26px] leading-8">{shop.name}</H1>
          <Text className="mt-2">
            {[shop.city, shop.state].filter(Boolean).join(', ')}
          </Text>
          <View className="mt-1 flex-row items-center gap-1">
            <Star size={14} color="#222" fill="#222" />
            <Text className="font-semibold">{shop.rating.toFixed(2)}</Text>
            <Text>·</Text>
            <Text className="font-semibold underline">{shop.reviews_count} reviews</Text>
          </View>

          <Separator className="my-6" />
          <H3>About this barbershop</H3>
          <Muted className="mt-2 text-base leading-6">{shop.description}</Muted>

          <Separator className="my-6" />
          <H3>Where you'll be</H3>
          <View className="mt-2 flex-row items-start gap-2">
            <MapPin size={18} color="#222" />
            <Text className="flex-1">{[shop.address, shop.city, shop.state].filter(Boolean).join(', ')}</Text>
          </View>

          <Separator className="my-6" />
          <H3>Services</H3>
          <Muted className="mt-2 text-base">Service menu & time slots coming soon.</Muted>
        </View>
      </ScrollView>

      {/* Sticky reserve bar */}
      <SafeAreaView edges={['bottom']} className="absolute bottom-0 left-0 right-0 border-t border-border bg-background">
        <View className="flex-row items-center justify-between px-6 py-4">
          <View>
            <Text>
              <Text className="text-lg font-semibold">From {formatPrice(shop.price_from)}</Text>
            </Text>
            <Muted className="underline">per service</Muted>
          </View>
          <Button className="px-8" onPress={() => (user ? router.push('/bookings') : router.push('/login'))}>
            <Text>Reserve</Text>
          </Button>
        </View>
      </SafeAreaView>
    </View>
  );
}
