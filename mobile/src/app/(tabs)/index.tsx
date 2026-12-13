import { router, useLocalSearchParams } from 'expo-router';
import { SearchX, WifiOff } from 'lucide-react-native';
import { ActivityIndicator, FlatList, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { CityTabs } from '@/components/city-tabs';
import { EmptyState } from '@/components/empty-state';
import { SearchPill } from '@/components/search-pill';
import { ShopCard } from '@/components/shop-card';
import { Button } from '@/components/ui/button';
import { Text } from '@/components/ui/text';
import { useCities, useShops } from '@/hooks/use-shops';

/** Home / Explore: Airbnb-style search pill, city tabs and listing feed. */
export default function ExploreScreen() {
  const { q, city } = useLocalSearchParams<{ q?: string; city?: string }>();
  const cities = useCities();
  const { shops, loading, error, reload } = useShops({ q, city });

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <View className="border-b border-border bg-background shadow-sm shadow-black/5">
        <View className="px-5 pb-3 pt-2">
          <SearchPill q={q} city={city} />
        </View>
        <CityTabs cities={cities} selected={city || undefined} onSelect={(c) => router.setParams({ city: c ?? '' })} />
      </View>

      {loading ? (
        <ActivityIndicator className="mt-16" color="#222" />
      ) : error ? (
        <EmptyState icon={WifiOff} title="Couldn't load barbershops" description={error}>
          <Button variant="outline" onPress={reload}>
            <Text>Try again</Text>
          </Button>
        </EmptyState>
      ) : (
        <FlatList
          data={shops}
          keyExtractor={(s) => String(s.id)}
          renderItem={({ item }) => <ShopCard shop={item} />}
          contentContainerClassName="px-5 pt-5"
          ListHeaderComponent={
            <Text className="mb-4 text-sm text-muted-foreground">
              {shops.length} barbershop{shops.length === 1 ? '' : 's'}
              {city ? ` in ${city}` : ''}
            </Text>
          }
          ListEmptyComponent={
            <EmptyState icon={SearchX} title="No exact matches" description="Try changing or removing some of your filters.">
              <Button variant="outline" onPress={() => router.setParams({ q: '', city: '' })}>
                <Text>Clear filters</Text>
              </Button>
            </EmptyState>
          }
        />
      )}
    </SafeAreaView>
  );
}
