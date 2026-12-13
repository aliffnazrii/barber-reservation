import { router } from 'expo-router';
import { ChevronLeft } from 'lucide-react-native';
import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { FieldError, Label } from '@/components/ui/label';
import { H2, Muted, Text } from '@/components/ui/text';
import { ApiError } from '@/lib/api';
import { useAuth } from '@/lib/auth';

const fields = [
  { key: 'name', label: 'Full name', props: { autoComplete: 'name' } },
  { key: 'email', label: 'Email', props: { autoCapitalize: 'none', keyboardType: 'email-address', autoComplete: 'email' } },
  { key: 'phone', label: 'Phone (optional)', props: { keyboardType: 'phone-pad', autoComplete: 'tel' } },
  { key: 'password', label: 'Password', props: { secureTextEntry: true, autoComplete: 'new-password' } },
  { key: 'password_confirmation', label: 'Confirm password', props: { secureTextEntry: true } },
] as const;

type FormKey = (typeof fields)[number]['key'];

export default function RegisterScreen() {
  const { signUp } = useAuth();
  const [form, setForm] = useState<Record<FormKey, string>>({
    name: '',
    email: '',
    phone: '',
    password: '',
    password_confirmation: '',
  });
  const [error, setError] = useState<ApiError | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const submit = async () => {
    setSubmitting(true);
    setError(null);
    try {
      await signUp({ ...form, email: form.email.trim(), phone: form.phone || undefined });
      router.dismissAll();
    } catch (e) {
      setError(e instanceof ApiError ? e : new ApiError((e as Error).message, 0));
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <View className="flex-row items-center border-b border-border px-5 py-3">
        <Pressable onPress={() => router.replace('/login')} hitSlop={10}>
          <ChevronLeft size={22} color="#222" />
        </Pressable>
        <Text className="flex-1 text-center font-semibold">Finish signing up</Text>
        <View className="w-5" />
      </View>

      <KeyboardAvoidingView behavior={Platform.OS === 'ios' ? 'padding' : undefined} className="flex-1">
        <ScrollView contentContainerClassName="px-6 pt-6 pb-10" keyboardShouldPersistTaps="handled">
          <H2>Create your account</H2>
          <Muted className="mt-1 text-base">Book appointments and keep track of your visits.</Muted>

          <View className="mt-6 gap-4">
            {fields.map(({ key, label, props }) => (
              <View key={key}>
                <Label>{label}</Label>
                <Input
                  value={form[key]}
                  onChangeText={(v) => setForm((f) => ({ ...f, [key]: v }))}
                  invalid={!!error?.field(key)}
                  {...props}
                />
                <FieldError>{error?.field(key)}</FieldError>
              </View>
            ))}
          </View>

          {error && !Object.keys(error.errors).length ? <FieldError>{error.message}</FieldError> : null}

          <Muted className="mt-6 text-xs">
            By selecting Agree and continue, I agree to BarberBook's Terms of Service and Privacy Policy.
          </Muted>
          <Button className="mt-4" onPress={submit} loading={submitting}>
            <Text>Agree and continue</Text>
          </Button>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
