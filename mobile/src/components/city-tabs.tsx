import { Building2, MapPin } from 'lucide-react-native';
import { Pressable, ScrollView, View } from 'react-native';

import { Text } from '@/components/ui/text';
import { cn } from '@/lib/utils';

type Props = { cities: string[]; selected?: string; onSelect: (city: string | undefined) => void };

/** Horizontal icon tabs, like Airbnb's category bar. */
export function CityTabs({ cities, selected, onSelect }: Props) {
  const items = [undefined, ...cities];

  return (
    <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-7 px-5">
      {items.map((city) => {
        const active = city === selected;
        const Icon = city ? MapPin : Building2;
        return (
          <Pressable key={city ?? 'all'} onPress={() => onSelect(city)} className="items-center pb-3 pt-1">
            <Icon size={22} color={active ? '#222' : '#717171'} />
            <Text className={cn('mt-1.5 text-xs', active ? 'font-semibold text-foreground' : 'text-muted-foreground')}>
              {city ?? 'All'}
            </Text>
            <View className={cn('absolute bottom-0 h-0.5 w-full rounded-full', active ? 'bg-foreground' : 'bg-transparent')} />
          </Pressable>
        );
      })}
    </ScrollView>
  );
}
