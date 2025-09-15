import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/Theme';

export default function OwnerPanel() {
  const router = useRouter();

  const handleLogout = async () => {
    Alert.alert(
      'Logout',
      'Are you sure you want to logout?',
      [
        { text: 'Cancel', style: 'cancel' },
        {
          text: 'Logout',
          style: 'destructive',
          onPress: () => {
            router.replace('/auth/login');
          },
        },
      ]
    );
  };

  const menuItems = [
    {
      title: 'User Management',
      description: 'Manage users, roles and permissions',
      color: Colors.primary,
      onPress: () => Alert.alert('Feature', 'User Management coming soon!'),
    },
    {
      title: 'Data Analytics',
      description: 'View comprehensive data analytics',
      color: Colors.secondary,
      onPress: () => Alert.alert('Feature', 'Data Analytics coming soon!'),
    },
    {
      title: 'System Settings',
      description: 'Configure application settings',
      color: Colors.accent,
      onPress: () => Alert.alert('Feature', 'System Settings coming soon!'),
    },
    {
      title: 'Reports',
      description: 'Generate and view reports',
      color: Colors.success,
      onPress: () => Alert.alert('Feature', 'Reports coming soon!'),
    },
    {
      title: 'Audit Logs',
      description: 'View system audit logs',
      color: Colors.warning,
      onPress: () => Alert.alert('Feature', 'Audit Logs coming soon!'),
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome back!</Text>
          <Text style={styles.userName}>Admin User</Text>
          <Text style={[styles.userRole, { color: Colors.owner }]}>
            Owner Dashboard
          </Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Dashboard</Text>
        
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>1,234</Text>
            <Text style={styles.statLabel}>Total Users</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>456</Text>
            <Text style={styles.statLabel}>Scientists</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>778</Text>
            <Text style={styles.statLabel}>Customers</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Management</Text>
        
        <View style={styles.menuContainer}>
          {menuItems.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.menuItem}
              onPress={item.onPress}
            >
              <View style={[styles.menuIcon, { backgroundColor: item.color }]} />
              <View style={styles.menuContent}>
                <Text style={styles.menuTitle}>{item.title}</Text>
                <Text style={styles.menuDescription}>{item.description}</Text>
              </View>
              <Text style={styles.menuArrow}>›</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'flex-start',
    padding: Spacing.large,
    paddingTop: Spacing.extraLarge,
    backgroundColor: Colors.surface,
  },
  greeting: {
    fontSize: Typography.body.fontSize,
    color: Colors.textSecondary,
  },
  userName: {
    fontSize: Typography.title2.fontSize,
    fontWeight: Typography.title2.fontWeight,
    color: Colors.text,
    marginTop: Spacing.small,
  },
  userRole: {
    fontSize: Typography.headline.fontSize,
    fontWeight: Typography.headline.fontWeight,
    marginTop: Spacing.small,
  },
  logoutButton: {
    paddingHorizontal: Spacing.medium,
    paddingVertical: Spacing.small,
    backgroundColor: Colors.error,
    borderRadius: BorderRadius.medium,
  },
  logoutText: {
    color: Colors.white,
    fontSize: Typography.body.fontSize,
    fontWeight: '600',
  },
  content: {
    padding: Spacing.large,
  },
  sectionTitle: {
    fontSize: Typography.title3.fontSize,
    fontWeight: Typography.title3.fontWeight,
    color: Colors.text,
    marginBottom: Spacing.medium,
    marginTop: Spacing.medium,
  },
  statsContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: Spacing.large,
  },
  statCard: {
    backgroundColor: Colors.surface,
    padding: Spacing.medium,
    borderRadius: BorderRadius.medium,
    alignItems: 'center',
    flex: 1,
    marginHorizontal: Spacing.small,
  },
  statNumber: {
    fontSize: Typography.title2.fontSize,
    fontWeight: Typography.title2.fontWeight,
    color: Colors.primary,
  },
  statLabel: {
    fontSize: Typography.caption.fontSize,
    color: Colors.textSecondary,
    marginTop: Spacing.small,
  },
  menuContainer: {
    gap: Spacing.medium,
  },
  menuItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.medium,
    borderRadius: BorderRadius.medium,
  },
  menuIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: Spacing.medium,
  },
  menuContent: {
    flex: 1,
  },
  menuTitle: {
    fontSize: Typography.headline.fontSize,
    fontWeight: Typography.headline.fontWeight,
    color: Colors.text,
  },
  menuDescription: {
    fontSize: Typography.caption.fontSize,
    color: Colors.textSecondary,
    marginTop: Spacing.small,
  },
  menuArrow: {
    fontSize: 24,
    color: Colors.textSecondary,
  },
});
