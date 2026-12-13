import { router, type Href } from 'expo-router';
import { ChevronRight, Info, LogOut, Shield, UserRound, type LucideIcon } from 'lucide-react-native';
import { Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Separator } from '@/components/ui/separator';
import { H1, Muted, Text } from '@/components/ui/text';
import { useAuth } from '@/lib/auth';

function Row({ icon: Icon, label, href, onPress }: { icon: LucideIcon; label: string; href?: Href; onPress?: () => void }) {
  return (
    <Pressable onPress={onPress ?? (() => href && router.push(href))} className="flex-row items-center gap-4 py-4 active:opacity-60">
      <Icon size={22} color="#222" strokeWidth={1.75} />
      <Text className="flex-1">{label}</Text>
      <ChevronRight size={20} color="#222" />
    </Pressable>
  );
}

export default function ProfileScreen() {
  const { user, signOut } = useAuth();

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-background">
      <ScrollView contentContainerClassName="px-6 pt-6 pb-10">
        <H1>Profile</H1>

        {user ? (
          <View className="mt-6 flex-row items-center gap-4">
            <View className="h-16 w-16 items-center justify-center rounded-full bg-foreground">
              <Text className="text-2xl font-semibold text-background">{user.name.charAt(0).toUpperCase()}</Text>
            </View>
            <View className="flex-1">
              <Text className="text-xl font-semibold">{user.name}</Text>
              <Muted>{user.email}</Muted>
              <View className="mt-1 flex-row gap-1">
                {user.roles.map((r) => (
                  <Badge key={r} variant="secondary">
                    <Text>{r}</Text>
                  </Badge>
                ))}
              </View>
            </View>
          </View>
        ) : (
          <View className="mt-4">
            <Muted className="text-base">Log in to start booking your next haircut.</Muted>
            <Button className="mt-6" onPress={() => router.push('/login')}>
              <Text>Log in</Text>
            </Button>
            <Text className="mt-4">
              Don't have an account?{' '}
              <Text className="font-semibold underline" onPress={() => router.push('/register')}>
                Sign up
              </Text>
            </Text>
          </View>
        )}

        <Separator className="my-6" />

        {user ? <Row icon={UserRound} label="Personal information" onPress={() => {}} /> : null}
        <Row icon={Info} label="About BarberBook" href="/about" />
        <Row icon={Shield} label="Privacy & terms" href="/about" />

        {user ? (
          <>
            <Separator className="my-2" />
            <Row icon={LogOut} label="Log out" onPress={signOut} />
          </>
        ) : null}
      </ScrollView>
    </SafeAreaView>
  );
}
