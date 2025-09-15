import React, { useState } from 'react';
import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  ScrollView,
  Dimensions,
} from 'react-native';
import { useRouter } from 'expo-router';
import { Colors, Spacing, Typography, BorderRadius } from '@/constants/Theme';

const { width } = Dimensions.get('window');

interface OnboardingSlide {
  id: number;
  title: string;
  description: string;
  emoji: string;
}

const slides: OnboardingSlide[] = [
  {
    id: 1,
    title: 'Track Your Journey',
    description: 'Monitor your daily travel patterns and contribute to sustainable transportation research.',
    emoji: '🚶‍♂️',
  },
  {
    id: 2,
    title: 'Data for Science',
    description: 'Scientists use your anonymized data to study travel patterns and improve urban planning.',
    emoji: '📊',
  },
  {
    id: 3,
    title: 'Make Impact',
    description: 'Your daily travel data helps create smarter, more sustainable cities for everyone.',
    emoji: '🌍',
  },
];

export default function OnboardingScreen() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const router = useRouter();

  const handleNext = () => {
    if (currentSlide < slides.length - 1) {
      setCurrentSlide(currentSlide + 1);
    } else {
      router.push('/auth/login');
    }
  };

  const handleSkip = () => {
    router.push('/auth/login');
  };

  const handleGetStarted = () => {
    router.push('/auth/login');
  };

  const currentSlideData = slides[currentSlide];

  return (
    <View style={styles.container}>
      {/* Skip Button */}
      <TouchableOpacity style={styles.skipButton} onPress={handleSkip}>
        <Text style={styles.skipText}>Skip</Text>
      </TouchableOpacity>

      {/* Content */}
      <ScrollView contentContainerStyle={styles.content}>
        <View style={styles.slideContainer}>
          <Text style={styles.emoji}>{currentSlideData.emoji}</Text>
          <Text style={styles.title}>{currentSlideData.title}</Text>
          <Text style={styles.description}>{currentSlideData.description}</Text>
        </View>

        {/* Pagination Dots */}
        <View style={styles.pagination}>
          {slides.map((_, index) => (
            <View
              key={index}
              style={[
                styles.dot,
                currentSlide === index ? styles.activeDot : styles.inactiveDot,
              ]}
            />
          ))}
        </View>

        {/* Navigation Button */}
        <View style={styles.buttonContainer}>
          {currentSlide === slides.length - 1 ? (
            <TouchableOpacity style={styles.getStartedButton} onPress={handleGetStarted}>
              <Text style={styles.getStartedText}>Get Started</Text>
            </TouchableOpacity>
          ) : (
            <TouchableOpacity style={styles.nextButton} onPress={handleNext}>
              <Text style={styles.nextText}>Next</Text>
            </TouchableOpacity>
          )}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  skipButton: {
    position: 'absolute',
    top: 50,
    right: 20,
    zIndex: 1,
    paddingHorizontal: Spacing.medium,
    paddingVertical: Spacing.small,
  },
  skipText: {
    fontSize: Typography.body.fontSize,
    color: Colors.textSecondary,
    fontWeight: '600',
  },
  content: {
    flexGrow: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: Spacing.large,
  },
  slideContainer: {
    alignItems: 'center',
    paddingVertical: Spacing.extraLarge,
    width: '100%',
    maxWidth: 300,
  },
  emoji: {
    fontSize: 80,
    marginBottom: Spacing.large,
  },
  title: {
    fontSize: Typography.title1.fontSize,
    fontWeight: Typography.title1.fontWeight,
    color: Colors.text,
    textAlign: 'center',
    marginBottom: Spacing.medium,
  },
  description: {
    fontSize: Typography.body.fontSize,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 24,
  },
  pagination: {
    flexDirection: 'row',
    justifyContent: 'center',
    alignItems: 'center',
    marginVertical: Spacing.large,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
    marginHorizontal: 5,
  },
  activeDot: {
    backgroundColor: Colors.primary,
  },
  inactiveDot: {
    backgroundColor: Colors.border,
  },
  buttonContainer: {
    alignItems: 'center',
    paddingBottom: Spacing.extraLarge,
  },
  nextButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.extraLarge,
    paddingVertical: Spacing.medium,
    borderRadius: BorderRadius.lg,
    minWidth: 120,
    alignItems: 'center',
  },
  nextText: {
    color: Colors.surface,
    fontSize: Typography.headline.fontSize,
    fontWeight: Typography.headline.fontWeight,
  },
  getStartedButton: {
    backgroundColor: Colors.primary,
    paddingHorizontal: Spacing.extraLarge,
    paddingVertical: Spacing.medium,
    borderRadius: BorderRadius.lg,
    minWidth: 160,
    alignItems: 'center',
  },
  getStartedText: {
    color: Colors.surface,
    fontSize: Typography.headline.fontSize,
    fontWeight: Typography.headline.fontWeight,
  },
});
