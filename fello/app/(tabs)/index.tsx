import { Image } from 'expo-image';
import { Platform, StyleSheet, TouchableOpacity } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { HelloWave } from '@/components/HelloWave';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { useAuth } from '@/contexts/AuthContext';
import { Colors } from '@/constants/Colors';

export default function HomeScreen() {
  const { session, signOut } = useAuth();
  const iconColor = Colors.light.icon;
  const dangerColor = Colors.light.danger;

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: Colors.light.primary, dark: Colors.dark.primary }}
      headerImage={
        <Image
          source={require('@/assets/images/fellologo.png')}
          style={styles.felloLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Welcome to Fello!</ThemedText>
        <HelloWave />
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Hello, {session?.user?.email}</ThemedText>
        <ThemedText>
          You're successfully logged in to Fello! This is your personalized dashboard.
        </ThemedText>
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <ThemedView style={styles.featureRow}>
          <Ionicons name="trending-up" size={24} color={iconColor} />
          <ThemedView style={styles.featureContent}>
            <ThemedText type="subtitle">Analytics & Insights</ThemedText>
            <ThemedText>
              Track your progress and get detailed insights about your activities.
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedView style={styles.featureRow}>
          <Ionicons name="settings" size={24} color={iconColor} />
          <ThemedView style={styles.featureContent}>
            <ThemedText type="subtitle">Customizable Settings</ThemedText>
            <ThemedText>
              Personalize your experience with flexible configuration options.
            </ThemedText>
          </ThemedView>
        </ThemedView>
      </ThemedView>
      
      <ThemedView style={styles.stepContainer}>
        <TouchableOpacity 
          style={[styles.signOutButton, { backgroundColor: dangerColor }]} 
          onPress={signOut}
        >
          <Ionicons name="log-out" size={20} color="#fff" style={styles.buttonIcon} />
          <ThemedText style={styles.signOutText}>Sign Out</ThemedText>
        </TouchableOpacity>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  felloLogo: {
    height: 120,
    width: 120,
    bottom: 20,
    right: 20,
    position: 'absolute',
  },
  featureRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 16,
  },
  featureContent: {
    flex: 1,
    gap: 4,
  },
  signOutButton: {
    flexDirection: 'row',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
    marginTop: 20,
    gap: 8,
  },
  buttonIcon: {
    marginRight: 4,
  },
  signOutText: {
    color: '#fff',
    fontWeight: 'bold',
  },
});
