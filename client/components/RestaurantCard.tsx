import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { Image } from "expo-image";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import { Feather } from "@expo/vector-icons";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";
import { Restaurant } from "@/data/mockData";

interface RestaurantCardProps {
  restaurant: Restaurant;
  onPress: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function RestaurantCard({ restaurant, onPress }: RestaurantCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.98);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        { backgroundColor: theme.backgroundRoot },
        Shadows.card,
        animatedStyle,
      ]}
    >
      <View style={styles.imageContainer}>
        <Image
          source={restaurant.image}
          style={styles.image}
          contentFit="cover"
          transition={200}
        />
        
        {/* Pro Badge with Premium Color */}
        {restaurant.isPro ? (
          <View style={[styles.proBadge, { backgroundColor: theme.premium }]}>
            <ThemedText type="small" style={styles.proText}>PRO</ThemedText>
          </View>
        ) : null}
      </View>

      <View style={styles.content}>
        <ThemedText type="h3" numberOfLines={1}>
          {restaurant.name}
        </ThemedText>
        <View style={styles.infoRow}>
          <View style={styles.ratingContainer}>
            <Feather name="star" size={14} color={theme.ratingStar} />
            <ThemedText type="small" style={styles.ratingText}>
              {restaurant.rating}
            </ThemedText>
          </View>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {restaurant.deliveryTime}
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.textTertiary }}>
            {restaurant.priceRange}
          </ThemedText>
        </View>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.card,
    overflow: "hidden",
    marginBottom: Spacing.lg,
    position: "relative",
  },
  imageContainer: {
    width: "100%",
    height: 160,
    position: "relative",
  },
  image: {
    width: "100%",
    height: "100%",
  },
  proBadge: {
    position: "absolute",
    top: Spacing.sm,
    left: Spacing.sm,
    paddingHorizontal: Spacing.sm,
    paddingVertical: 2,
    borderRadius: 4,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
    elevation: 2,
  },
  proText: {
    color: "#1A1A1A",
    fontWeight: "bold",
    fontSize: 10,
  },
  content: {
    padding: Spacing.md,
  },
  infoRow: {
    flexDirection: "row",
    alignItems: "center",
    marginTop: Spacing.xs,
    gap: Spacing.md,
  },
  ratingContainer: {
    flexDirection: "row",
    alignItems: "center",
    gap: 4,
  },
  ratingText: {
    fontWeight: "600",
  },
});
