import { Image } from 'expo-image';
import { Link } from 'expo-router';
import { Heart, Star } from 'lucide-react-native';
import { useState } from 'react';
import { Pressable, View } from 'react-native';

import { Text } from '@/components/ui/text';
import type { Shop } from '@/lib/types';
import { formatPrice } from '@/lib/utils';

export function ShopCard({ shop }: { shop: Shop }) {
  const [saved, setSaved] = useState(false);

  return (
    <Link href={{ pathname: '/shop/[slug]', params: { slug: shop.slug } }} asChild>
      <Pressable className="mb-8 active:opacity-90">
        <View>
          <Image
            source={shop.cover_image_url}
            style={{ width: '100%', aspectRatio: 1.05, borderRadius: 14, backgroundColor: '#EBEBEB' }}
            contentFit="cover"
            transition={200}
          />
          <Pressable
            hitSlop={10}
            onPress={(e) => {
              e.preventDefault();
              setSaved((s) => !s);
            }}
            className="absolute right-3 top-3">
            <Heart size={26} color="#fff" fill={saved ? '#FF385C' : 'rgba(0,0,0,0.45)'} strokeWidth={2} />
          </Pressable>
        </View>

        <View className="mt-3 flex-row items-start justify-between gap-2">
          <Text className="flex-1 font-semibold" numberOfLines={1}>
            {shop.name}
          </Text>
          <View className="flex-row items-center gap-1">
            <Star size={13} color="#222" fill="#222" />
            <Text className="text-sm">{shop.rating.toFixed(2)}</Text>
          </View>
        </View>
        <Text className="text-muted-foreground" numberOfLines={1}>
          {[shop.city, shop.state].filter(Boolean).join(', ')}
        </Text>
        <Text className="text-muted-foreground">{shop.reviews_count} reviews</Text>
        <Text className="mt-1">
          <Text className="font-semibold">From {formatPrice(shop.price_from)}</Text> / service
        </Text>
      </Pressable>
    </Link>
  );
}
