import { router, useLocalSearchParams } from 'expo-router';
import { MapPin, Search, X } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { H2, Text } from '@/components/ui/text';
import { useCities } from '@/hooks/use-shops';
import { cn } from '@/lib/utils';

/** Full-screen "Where to?" search modal, Airbnb style. */
export default function SearchModal() {
  const params = useLocalSearchParams<{ q?: string; city?: string }>();
  const [q, setQ] = useState(params.q ?? '');
  const [city, setCity] = useState(params.city ?? '');
  const cities = useCities();

  const apply = () => router.dismissTo({ pathname: '/', params: { q: q.trim(), city } });

  return (
    <SafeAreaView className="flex-1 bg-secondary">
      <View className="flex-row items-center px-5 py-2">
        <Pressable onPress={() => router.back()} className="h-9 w-9 items-center justify-center rounded-full border border-border bg-background">
          <X size={18} color="#222" />
        </Pressable>
      </View>

      <ScrollView contentContainerClassName="gap-4 px-5 pb-6" keyboardShouldPersistTaps="handled">
        <Card className="p-5 shadow-lg shadow-black/10">
          <H2>Where to?</H2>
          <View className="mt-4 justify-center">
            <Input
              autoFocus
              value={q}
              onChangeText={setQ}
              onSubmitEditing={apply}
              returnKeyType="search"
              placeholder="Search barbershops or areas"
              className="pl-11"
            />
            <View pointerEvents="none" className="absolute left-4">
              <Search size={18} color="#222" />
            </View>
          </View>

          <Text className="mb-3 mt-6 font-semibold">Popular cities</Text>
          <View className="flex-row flex-wrap gap-2">
            {cities.map((c) => {
              const active = c === city;
              return (
                <Pressable
                  key={c}
                  onPress={() => setCity(active ? '' : c)}
                  className={cn(
                    'flex-row items-center gap-1.5 rounded-full border px-4 py-2',
                    active ? 'border-foreground bg-foreground' : 'border-border bg-background',
                  )}>
                  <MapPin size={14} color={active ? '#fff' : '#222'} />
                  <Text className={cn('text-sm', active && 'text-background')}>{c}</Text>
                </Pressable>
              );
            })}
          </View>
        </Card>
      </ScrollView>

      <View className="flex-row items-center justify-between border-t border-border bg-background px-5 py-4">
        <Text
          className="font-semibold underline"
          onPress={() => {
            setQ('');
            setCity('');
          }}>
          Clear all
        </Text>
        <Button onPress={apply} className="px-6">
          <Search size={18} color="#fff" strokeWidth={2.5} />
          <Text>Search</Text>
        </Button>
      </View>
    </SafeAreaView>
  );
}
