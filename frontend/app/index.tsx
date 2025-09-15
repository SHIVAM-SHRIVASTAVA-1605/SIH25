import React, { useEffect } from 'react';
import { useRouter } from 'expo-router';
import { View, ActivityIndicator } from 'react-native';
import { Colors } from '@/constants/Theme';

export default function IndexScreen() {
  const router = useRouter();

  useEffect(() => {
    // Simple navigation to onboarding for now
    const timer = setTimeout(() => {
      router.replace('/onboarding');
    }, 1000);

    return () => clearTimeout(timer);
  }, [router]);

  // Show loading while redirecting
  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: Colors.background }}>
      <ActivityIndicator size="large" color={Colors.primary} />
    </View>
  );
}
