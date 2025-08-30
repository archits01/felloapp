import { Image } from 'expo-image';
import { Platform, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';

import { Collapsible } from '@/components/Collapsible';
import { ExternalLink } from '@/components/ExternalLink';
import ParallaxScrollView from '@/components/ParallaxScrollView';
import { ThemedText } from '@/components/ThemedText';
import { ThemedView } from '@/components/ThemedView';
import { Colors } from '@/constants/Colors';

export default function TabTwoScreen() {
  const iconColor = Colors.light.icon;
  const colors = Colors.light;
  
  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: colors.card, dark: Colors.dark.card }}
      headerImage={
        <Ionicons
          name="compass"
          size={120}
          color={colors.secondary}
          style={styles.headerImage}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <Ionicons name="compass" size={28} color={iconColor} />
        <ThemedText type="title">Explore</ThemedText>
      </ThemedView>
      <ThemedText>Discover the powerful features and capabilities of Fello.</ThemedText>
      <Collapsible title="File-based routing">
        <ThemedView style={styles.featureHeader}>
          <Ionicons name="code-slash" size={20} color={colors.accent} />
          <ThemedText type="subtitle" style={styles.featureTitle}>Smart Navigation</ThemedText>
        </ThemedView>
        <ThemedText>
          Built with Expo Router for seamless navigation between{' '}
          <ThemedText type="defaultSemiBold">Home</ThemedText> and{' '}
          <ThemedText type="defaultSemiBold">Explore</ThemedText> sections.
        </ThemedText>
        <ExternalLink href="https://docs.expo.dev/router/introduction">
          <ThemedView style={styles.linkContainer}>
            <Ionicons name="open" size={16} color={colors.accent} />
            <ThemedText type="link">Learn more about routing</ThemedText>
          </ThemedView>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Cross-platform compatibility">
        <ThemedView style={styles.featureHeader}>
          <Ionicons name="phone-portrait" size={20} color={colors.accent} />
          <ThemedText type="subtitle" style={styles.featureTitle}>Universal Access</ThemedText>
        </ThemedView>
        <ThemedText>
          Experience Fello across all your devices - Android, iOS, and web platforms with consistent performance and design.
        </ThemedText>
      </Collapsible>
      <Collapsible title="Rich media support">
        <ThemedView style={styles.featureHeader}>
          <Ionicons name="image" size={20} color={colors.accent} />
          <ThemedText type="subtitle" style={styles.featureTitle}>Optimized Assets</ThemedText>
        </ThemedView>
        <ThemedText>
          High-quality images and media optimized for different screen densities and device capabilities.
        </ThemedText>
        <Image source={require('@/assets/images/fellologo.png')} style={styles.centeredImage} />
        <ExternalLink href="https://reactnative.dev/docs/images">
          <ThemedView style={styles.linkContainer}>
            <Ionicons name="open" size={16} color={colors.accent} />
            <ThemedText type="link">Learn about image optimization</ThemedText>
          </ThemedView>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Typography system">
        <ThemedView style={styles.featureHeader}>
          <Ionicons name="text" size={20} color={colors.accent} />
          <ThemedText type="subtitle" style={styles.featureTitle}>Beautiful Text</ThemedText>
        </ThemedView>
        <ThemedText>
          Professional typography with custom fonts like{' '}
          <ThemedText style={{ fontFamily: 'SpaceMono' }}>
            SpaceMono for code and emphasis.
          </ThemedText>
        </ThemedText>
        <ExternalLink href="https://docs.expo.dev/versions/latest/sdk/font">
          <ThemedView style={styles.linkContainer}>
            <Ionicons name="open" size={16} color={colors.accent} />
            <ThemedText type="link">Explore font system</ThemedText>
          </ThemedView>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Adaptive theming">
        <ThemedView style={styles.featureHeader}>
          <Ionicons name="color-palette" size={20} color={colors.accent} />
          <ThemedText type="subtitle" style={styles.featureTitle}>Smart Themes</ThemedText>
        </ThemedView>
        <ThemedText>
          Intelligent theme adaptation that responds to system preferences with professional color palettes and smooth transitions.
        </ThemedText>
        <ExternalLink href="https://docs.expo.dev/develop/user-interface/color-themes/">
          <ThemedView style={styles.linkContainer}>
            <Ionicons name="open" size={16} color={colors.accent} />
            <ThemedText type="link">Discover theming system</ThemedText>
          </ThemedView>
        </ExternalLink>
      </Collapsible>
      <Collapsible title="Smooth animations">
        <ThemedView style={styles.featureHeader}>
          <Ionicons name="flash" size={20} color={colors.accent} />
          <ThemedText type="subtitle" style={styles.featureTitle}>Fluid Interactions</ThemedText>
        </ThemedView>
        <ThemedText>
          Delightful micro-interactions and smooth transitions powered by{' '}
          <ThemedText type="defaultSemiBold">react-native-reanimated</ThemedText>{' '}
          for enhanced user experience.
        </ThemedText>
        {Platform.select({
          ios: (
            <ThemedText>
              Features like parallax scrolling create immersive, native-feeling interfaces.
            </ThemedText>
          ),
        })}
      </Collapsible>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  headerImage: {
    bottom: 40,
    right: 40,
    position: 'absolute',
  },
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  featureHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 8,
  },
  featureTitle: {
    fontSize: 16,
  },
  linkContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginTop: 8,
  },
  centeredImage: {
    alignSelf: 'center',
    width: 80,
    height: 80,
    marginVertical: 16,
  },
});
