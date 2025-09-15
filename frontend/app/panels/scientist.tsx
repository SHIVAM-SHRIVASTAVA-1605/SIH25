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

export default function ScientistPanel() {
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

  const researchAreas = [
    {
      title: 'Travel Pattern Analysis',
      description: 'Analyze customer travel behavior and patterns',
      color: Colors.scientist,
      progress: 85,
      onPress: () => Alert.alert('Research', 'Travel Pattern Analysis coming soon!'),
    },
    {
      title: 'Environmental Impact',
      description: 'Study environmental effects of travel choices',
      color: Colors.primary,
      progress: 72,
      onPress: () => Alert.alert('Research', 'Environmental Impact study coming soon!'),
    },
    {
      title: 'Route Optimization',
      description: 'Optimize travel routes for efficiency',
      color: Colors.secondary,
      progress: 60,
      onPress: () => Alert.alert('Research', 'Route Optimization coming soon!'),
    },
    {
      title: 'Data Visualization',
      description: 'Create visual representations of travel data',
      color: Colors.accent,
      progress: 90,
      onPress: () => Alert.alert('Research', 'Data Visualization coming soon!'),
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Research Dashboard</Text>
          <Text style={styles.userName}>Dr. Scientist</Text>
          <Text style={[styles.userRole, { color: Colors.scientist }]}>
            Data Scientist
          </Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <Text style={styles.logoutText}>Logout</Text>
        </TouchableOpacity>
      </View>

      <View style={styles.content}>
        <Text style={styles.sectionTitle}>Current Research</Text>
        
        <View style={styles.statsContainer}>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>2,456</Text>
            <Text style={styles.statLabel}>Data Points</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Active Studies</Text>
          </View>
          <View style={styles.statCard}>
            <Text style={styles.statNumber}>98%</Text>
            <Text style={styles.statLabel}>Accuracy</Text>
          </View>
        </View>

        <Text style={styles.sectionTitle}>Research Areas</Text>
        
        <View style={styles.researchContainer}>
          {researchAreas.map((item, index) => (
            <TouchableOpacity
              key={index}
              style={styles.researchItem}
              onPress={item.onPress}
            >
              <View style={styles.researchHeader}>
                <View style={[styles.researchIcon, { backgroundColor: item.color }]} />
                <View style={styles.researchContent}>
                  <Text style={styles.researchTitle}>{item.title}</Text>
                  <Text style={styles.researchDescription}>{item.description}</Text>
                </View>
              </View>
              <View style={styles.progressContainer}>
                <Text style={styles.progressText}>{item.progress}% Complete</Text>
                <View style={styles.progressBar}>
                  <View 
                    style={[
                      styles.progressFill, 
                      { width: `${item.progress}%`, backgroundColor: item.color }
                    ]} 
                  />
                </View>
              </View>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity style={styles.newResearchButton}>
          <Text style={styles.newResearchText}>+ Start New Research</Text>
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
    color: Colors.scientist,
  },
  statLabel: {
    fontSize: Typography.caption.fontSize,
    color: Colors.textSecondary,
    marginTop: Spacing.small,
  },
  researchContainer: {
    gap: Spacing.medium,
  },
  researchItem: {
    backgroundColor: Colors.surface,
    padding: Spacing.medium,
    borderRadius: BorderRadius.medium,
  },
  researchHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: Spacing.medium,
  },
  researchIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    marginRight: Spacing.medium,
  },
  researchContent: {
    flex: 1,
  },
  researchTitle: {
    fontSize: Typography.headline.fontSize,
    fontWeight: Typography.headline.fontWeight,
    color: Colors.text,
  },
  researchDescription: {
    fontSize: Typography.caption.fontSize,
    color: Colors.textSecondary,
    marginTop: Spacing.small,
  },
  progressContainer: {
    marginTop: Spacing.small,
  },
  progressText: {
    fontSize: Typography.caption.fontSize,
    color: Colors.textSecondary,
    marginBottom: Spacing.small,
  },
  progressBar: {
    height: 6,
    backgroundColor: Colors.border,
    borderRadius: 3,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    borderRadius: 3,
  },
  newResearchButton: {
    backgroundColor: Colors.scientist,
    padding: Spacing.medium,
    borderRadius: BorderRadius.medium,
    alignItems: 'center',
    marginTop: Spacing.large,
  },
  newResearchText: {
    color: Colors.white,
    fontSize: Typography.headline.fontSize,
    fontWeight: Typography.headline.fontWeight,
  },
});
