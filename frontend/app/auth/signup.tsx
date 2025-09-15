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
import { useRouter, useLocalSearchParams } from 'expo-router';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/Theme';

export default function SignupScreen() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const { role } = useLocalSearchParams<{ role: 'scientist' | 'customer' }>();

  const handleSignup = async () => {
    if (!name || !email || !password || !confirmPassword) {
      Alert.alert('Error', 'Please fill in all fields');
      return;
    }

    if (password !== confirmPassword) {
      Alert.alert('Error', 'Passwords do not match');
      return;
    }

    if (password.length < 6) {
      Alert.alert('Error', 'Password must be at least 6 characters long');
      return;
    }

    setLoading(true);
    
    // Demo signup logic
    setTimeout(() => {
      setLoading(false);
      Alert.alert('Success', 'Account created successfully!', [
        {
          text: 'OK',
          onPress: () => {
            // Navigate to the appropriate panel based on role
            if (role === 'scientist') {
              router.replace('/panels/scientist');
            } else if (role === 'customer') {
              router.replace('/panels/customer');
            } else {
              router.replace('/auth/login');
            }
          },
        },
      ]);
    }, 1000);
  };

  const getRoleInfo = () => {
    if (role === 'scientist') {
      return {
        title: 'Join as Data Scientist',
        description: 'Analyze travel patterns and contribute to research',
        color: Colors.scientist,
      };
    } else if (role === 'customer') {
      return {
        title: 'Join as Customer',
        description: 'Share your travel data and help improve cities',
        color: Colors.customer,
      };
    }
    return {
      title: 'Create Account',
      description: 'Join our community',
      color: Colors.primary,
    };
  };

  const roleInfo = getRoleInfo();

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : 'height'}
    >
      <ScrollView contentContainerStyle={styles.scrollContainer}>
        <View style={styles.header}>
          <Text style={styles.title}>{roleInfo.title}</Text>
          <Text style={styles.subtitle}>{roleInfo.description}</Text>
        </View>

        <View style={styles.form}>
          <View style={styles.inputGroup}>
            <Text style={styles.label}>Full Name</Text>
            <TextInput
              style={styles.input}
              value={name}
              onChangeText={setName}
              placeholder="Enter your full name"
              autoCapitalize="words"
            />
          </View>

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

          <View style={styles.inputGroup}>
            <Text style={styles.label}>Confirm Password</Text>
            <TextInput
              style={styles.input}
              value={confirmPassword}
              onChangeText={setConfirmPassword}
              placeholder="Confirm your password"
              secureTextEntry
            />
          </View>

          <TouchableOpacity
            style={[styles.button, { backgroundColor: roleInfo.color }]}
            onPress={handleSignup}
            disabled={loading}
          >
            <Text style={styles.buttonText}>
              {loading ? 'Creating Account...' : 'Create Account'}
            </Text>
          </TouchableOpacity>

          <View style={styles.footer}>
            <Text style={styles.footerText}>Already have an account? </Text>
            <TouchableOpacity onPress={() => router.push('/auth/login')}>
              <Text style={styles.linkText}>Sign In</Text>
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
    marginBottom: Spacing.large,
  },
  title: {
    fontSize: Typography.title1.fontSize,
    fontWeight: 'bold',
    color: Colors.text,
    marginBottom: Spacing.small,
    textAlign: 'center',
  },
  subtitle: {
    fontSize: Typography.body.fontSize,
    color: Colors.textSecondary,
    textAlign: 'center',
  },
  form: {
    width: '100%',
  },
  inputGroup: {
    marginBottom: Spacing.medium,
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
  buttonText: {
    color: Colors.surface,
    fontSize: Typography.body.fontSize,
    fontWeight: '600',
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
