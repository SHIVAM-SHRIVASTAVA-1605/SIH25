import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/Theme';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async () => {
    if (!email || !password) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    setLoading(true);
    
    // Demo login logic without AsyncStorage
    const demoCredentials = {
      'owner@demo.com': { password: 'password123', role: 'owner' },
      'scientist@demo.com': { password: 'password123', role: 'scientist' },
      'customer@demo.com': { password: 'password123', role: 'customer' },
    };

    const user = demoCredentials[email as keyof typeof demoCredentials];
    
    if (user && user.password === password) {
      // Navigate to the appropriate panel based on user role
      setTimeout(() => {
        switch (user.role) {
          case 'owner':
            router.replace('/panels/owner');
            break;
          case 'scientist':
            router.replace('/panels/scientist');
            break;
          case 'customer':
            router.replace('/panels/customer');
            break;
          default:
            Alert.alert('Error', 'Invalid user role');
        }
        setLoading(false);
      }, 1000);
    } else {
      setLoading(false);
      Alert.alert('Error', 'Invalid credentials');
    }
  };

  const handleDemoLogin = (role: 'owner' | 'scientist' | 'customer') => {
    const demoCredentials = {
      owner: { email: 'owner@demo.com', password: 'password123' },
      scientist: { email: 'scientist@demo.com', password: 'password123' },
      customer: { email: 'customer@demo.com', password: 'password123' },
    };

    const creds = demoCredentials[role];
    setEmail(creds.email);
    setPassword(creds.password);
  };

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>Welcome Back</Text>
          <Text style={styles.subtitle}>Sign in to continue</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Email</Text>
            <TextInput
              style={styles.input}
              value={email}
              onChangeText={setEmail}
              placeholder="Enter your email"
              keyboardType="email-address"
              autoCapitalize="none"
            />
          </View>

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Password</Text>
            <TextInput
              style={styles.input}
              value={password}
              onChangeText={setPassword}
              placeholder="Enter your password"
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={[styles.button, styles.primaryButton]}
            onPress={handleLogin}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Signing In...' : 'Sign In'}
            </Text>
          </TouchableOpacity>

          <View style={styles.divider}>
            <View style={styles.dividerLine} />
            <Text style={styles.dividerText}>Demo Accounts</Text>
            <View style={styles.dividerLine} />
          </View>

          <View style={styles.demoButtons}>
            <TouchableOpacity
              style={[styles.button, styles.demoButton]}
              onPress={() => handleDemoLogin('owner')}
            >
              <Text style={styles.demoButtonText}>Demo Owner</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.demoButton]}
              onPress={() => handleDemoLogin('scientist')}
            >
              <Text style={styles.demoButtonText}>Demo Scientist</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[styles.button, styles.demoButton]}
              onPress={() => handleDemoLogin('customer')}
            >
              <Text style={styles.demoButtonText}>Demo Customer</Text>
            </TouchableOpacity>
          </View>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Don't have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/auth/register')}>
              <Text style={styles.linkText}>Sign Up</Text>
            </TouchableOpacity>
          </View>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  scrollContainer: {
    flexGrow: 1,
    justifyContent: 'center',
    paddingHorizontal: Spacing.large,
  },
  header: {
    alignItems: 'center',
    marginBottom: Spacing.extraLarge,
  },
  title: {
    fontSize: Typography.title1.fontSize,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.small,
  },
  subtitle: {
    fontSize: Typography.body.fontSize,
    color: Colors.textSecondary,
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: Spacing.large,
  },
  label: {
    fontSize: Typography.body.fontSize,
    color: Colors.text,
    marginBottom: Spacing.small,
    fontWeight: '600',
  },
  input: {
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: BorderRadius.md,
    padding: Spacing.medium,
    fontSize: Typography.body.fontSize,
    backgroundColor: Colors.surface,
    color: Colors.text,
  },
  button: {
    padding: Spacing.medium,
    borderRadius: BorderRadius.md,
    alignItems: 'center',
    marginBottom: Spacing.medium,
  },
  primaryButton: {
    backgroundColor: Colors.primary,
  },
  demoButton: {
    backgroundColor: Colors.surface,
    borderWidth: 1,
    borderColor: Colors.border,
    marginHorizontal: Spacing.small,
    flex: 1,
  },
  buttonText: {
    color: Colors.surface,
    fontSize: Typography.body.fontSize,
    fontWeight: '600',
  },
  demoButtonText: {
    color: Colors.primary,
    fontSize: Typography.caption.fontSize,
    fontWeight: '600',
  },
  divider: {
    flexDirection: 'row',
    alignItems: 'center',
    marginVertical: Spacing.large,
  },
  dividerLine: {
    flex: 1,
    height: 1,
    backgroundColor: Colors.border,
  },
  dividerText: {
    marginHorizontal: Spacing.medium,
    color: Colors.textSecondary,
    fontSize: Typography.caption.fontSize,
  },
  demoButtons: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.large,
  },
  footer: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginTop: Spacing.large,
  },
  footerText: {
    color: Colors.textSecondary,
    fontSize: Typography.body.fontSize,
  },
  linkText: {
    color: Colors.primary,
    fontSize: Typography.body.fontSize,
    fontWeight: '600',
  },
});
