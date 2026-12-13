import { router } from 'expo-router';
import { X } from 'lucide-react-native';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FieldError, Label } from '@/components/ui/label';
import { Separator } from '@/components/ui/separator';
import { H2, Muted, Text } from '@/components/ui/text';
import { ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth';

export default function LoginScreen() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<ApiError | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      await signIn(email.trim(), password);
      router.back();
    } catch (e) {
      setError(e instanceof ApiError ? e : new ApiError((e as Error).message, 0));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-row items-center border-b border-border px-5 py-3">
        <Pressable onPress={() => router.back()} hitSlop={10}>
          <X size={20} color="#222" />
        </Pressable>
        <Text className="flex-1 text-center font-semibold">Log in or sign up</Text>
        <View className="w-5" />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
        <ScrollView contentContainerClassName="px-6 pt-6" keyboardShouldPersistTaps="handled">
          <H2>Welcome to BarberBook</H2>

          <View className="mt-6 gap-4">
            <View>
              <Label>Email</Label>
              <Input
                value={email}
                onChangeText={setEmail}
                placeholder="you@example.com"
                autoCapitalize="none"
                autoComplete="email"
                keyboardType="email-address"
                invalid={!!error?.field('email')}
              />
              <FieldError>{error?.field('email')}</FieldError>
            </View>
            <View>
              <Label>Password</Label>
              <Input
                value={password}
                onChangeText={setPassword}
                placeholder="Password"
                secureTextEntry
                autoComplete="password"
                onSubmitEditing={submit}
                invalid={!!error?.field('password')}
              />
              <FieldError>{error?.field('password')}</FieldError>
            </View>
          </View>

          {error && !Object.keys(error.errors).length ? <FieldError>{error.message}</FieldError> : null}

          <Button className="mt-6" onPress={submit} loading={submitting}>
            <Text>Continue</Text>
          </Button>

          <View className="my-6 flex-row items-center gap-3">
            <Separator className="flex-1" />
            <Muted>or</Muted>
            <Separator className="flex-1" />
          </View>

          <Button variant="outline" onPress={() => router.replace('/register')}>
            <Text>Create an account</Text>
          </Button>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
