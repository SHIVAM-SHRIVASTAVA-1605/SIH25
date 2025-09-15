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

export default function CustomerPanel() {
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

  const travelOptions = [
    {
      title: 'Record Trip',
      description: 'Log your daily travel information',
      color: Colors.customer,
      icon: '🚗',
      onPress: () => Alert.alert('Feature', 'Record Trip coming soon!'),
    },
    {
      title: 'View History',
      description: 'See your travel history and patterns',
      color: Colors.primary,
      icon: '📊',
      onPress: () => Alert.alert('Feature', 'View History coming soon!'),
    },
    {
      title: 'Eco Score',
      description: 'Check your environmental impact score',
      color: Colors.success,
      icon: '🌱',
      onPress: () => Alert.alert('Feature', 'Eco Score coming soon!'),
    },
    {
      title: 'Route Suggestions',
      description: 'Get optimized route recommendations',
      color: Colors.secondary,
      icon: '🗺️',
      onPress: () => Alert.alert('Feature', 'Route Suggestions coming soon!'),
    },
  ];

  const recentTrips = [
    { date: '2024-01-15', destination: 'Office', distance: '12.5 km', mode: 'Car' },
    { date: '2024-01-14', destination: 'Mall', distance: '8.2 km', mode: 'Bus' },
    { date: '2024-01-13', destination: 'Gym', distance: '3.1 km', mode: 'Walk' },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello!</Text>
          <Text style={styles.userName}>Customer User</Text>
          <Text style={[styles.userRole, { color: Colors.customer }]}>
            Travel Tracker
          </Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Quick Actions</Text>
        
        <View style={styles.actionsContainer}>
          {travelOptions.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.actionItem}
              onPress={item.onPress}
            >
              <View style={[styles.actionIcon, { backgroundColor: item.color }]}>
                <Text style={styles.iconText}>{item.icon}</Text>
              </View>
              <View style={styles.actionContent}>
                <Text style={styles.actionTitle}>{item.title}</Text>
                <Text style={styles.actionDescription}>{item.description}</Text>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <Text style={styles.sectionTitle}>Your Stats</Text>
        
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>45</Text>
            <Text style={styles.statLabel}>Trips This Month</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>234 km</Text>
            <Text style={styles.statLabel}>Total Distance</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>85</Text>
            <Text style={styles.statLabel}>Eco Score</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Recent Trips</Text>
        
        <View style={styles.tripsContainer}>
          {recentTrips.map((trip, index) => (
            <View key={index} style={styles.tripItem}>
              <View style={styles.tripDate}>
                <Text style={styles.tripDateText}>{trip.date}</Text>
              </View>
              <View style={styles.tripDetails}>
                <Text style={styles.tripDestination}>{trip.destination}</Text>
                <Text style={styles.tripInfo}>{trip.distance} • {trip.mode}</Text>
              </View>
            </View>
          ))}
        </View>

        <TouchableOpacity style={styles.recordButton}>
          <Text style={styles.recordButtonText}>📍 Record New Trip</Text>
        </TouchableOpacity>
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
  actionsContainer: {
    marginBottom: Spacing.large,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.surface,
    padding: Spacing.medium,
    borderRadius: BorderRadius.medium,
    marginBottom: Spacing.medium,
  },
  actionIcon: {
    width: 50,
    height: 50,
    borderRadius: 25,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: Spacing.medium,
  },
  iconText: {
    fontSize: 24,
  },
  actionContent: {
    flex: 1,
  },
  actionTitle: {
    fontSize: Typography.headline.fontSize,
    fontWeight: Typography.headline.fontWeight,
    color: Colors.text,
  },
  actionDescription: {
    fontSize: Typography.caption.fontSize,
    color: Colors.textSecondary,
    marginTop: Spacing.small,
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
    fontSize: Typography.title3.fontSize,
    fontWeight: Typography.title3.fontWeight,
    color: Colors.customer,
  },
  statLabel: {
    fontSize: Typography.caption.fontSize,
    color: Colors.textSecondary,
    marginTop: Spacing.small,
    textAlign: 'center',
  },
  tripsContainer: {
    marginBottom: Spacing.large,
  },
  tripItem: {
    flexDirection: 'row',
    backgroundColor: Colors.surface,
    padding: Spacing.medium,
    borderRadius: BorderRadius.medium,
    marginBottom: Spacing.medium,
    alignItems: 'center',
  },
  tripDate: {
    width: 80,
    marginRight: Spacing.medium,
  },
  tripDateText: {
    fontSize: Typography.caption.fontSize,
    color: Colors.textSecondary,
  },
  tripDetails: {
    flex: 1,
  },
  tripDestination: {
    fontSize: Typography.headline.fontSize,
    fontWeight: Typography.headline.fontWeight,
    color: Colors.text,
  },
  tripInfo: {
    fontSize: Typography.caption.fontSize,
    color: Colors.textSecondary,
    marginTop: Spacing.small,
  },
  recordButton: {
    backgroundColor: Colors.customer,
    padding: Spacing.medium,
    borderRadius: BorderRadius.medium,
    alignItems: 'center',
    marginTop: Spacing.medium,
  },
  recordButtonText: {
    color: Colors.white,
    fontSize: Typography.headline.fontSize,
    fontWeight: Typography.headline.fontWeight,
  },
});
