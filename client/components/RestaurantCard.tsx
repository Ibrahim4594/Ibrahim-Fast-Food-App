import React from "react";
import { StyleSheet, View, Pressable, Image } from "react-native";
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
          resizeMode="cover"
        />
        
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
          {restaurant.isPro ? (
            <View style={[styles.freeDeliveryBadge, { backgroundColor: theme.success + "18" }]}>
              <Feather name="truck" size={11} color={theme.success} />
              <ThemedText type="small" style={{ color: theme.success, fontWeight: "600", fontSize: 11 }}>
                Free
              </ThemedText>
            </View>
          ) : (
            <ThemedText type="small" style={{ color: theme.textTertiary }}>
              {restaurant.priceRange}
            </ThemedText>
          )}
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
    backgroundColor: "#E8ECEF",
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
  freeDeliveryBadge: {
    flexDirection: "row",
    alignItems: "center",
    gap: 3,
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 6,
  },
});
