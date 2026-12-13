import { router } from 'expo-router';
import { Search, SlidersHorizontal } from 'lucide-react-native';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/text';

type Props = { q?: string; city?: string };

/** Airbnb-style rounded search bar that opens the full-screen search modal. */
export function SearchPill({ q, city }: Props) {
  const title = q || city || 'Where to?';
  const subtitle = q && city ? city : 'Any barber · Any time';

  return (
    <View className="flex-row items-center gap-3">
      <Pressable
        onPress={() => router.push({ pathname: '/search', params: { q: q ?? '', city: city ?? '' } })}
        className="flex-1 flex-row items-center gap-3 rounded-full border border-border bg-background px-5 py-3 shadow-md shadow-black/10 active:opacity-90">
        <Search size={20} color="#222" strokeWidth={2.5} />
        <View className="flex-1">
          <Text className="text-sm font-semibold" numberOfLines={1}>
            {title}
          </Text>
          <Text className="text-xs text-muted-foreground" numberOfLines={1}>
            {subtitle}
          </Text>
        </View>
      </Pressable>
      <Pressable
        onPress={() => router.push({ pathname: '/search', params: { q: q ?? '', city: city ?? '' } })}
        className="h-11 w-11 items-center justify-center rounded-full border border-border bg-background">
        <SlidersHorizontal size={18} color="#222" />
      </Pressable>
    </View>
  );
}
