import React from "react";
import { StyleSheet, View } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withTiming,
  useEffect,
} from "react-native-reanimated";

import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface SkeletonBarProps {
  width: number | string;
  height?: number;
  borderRadius?: number;
}

function SkeletonBar({ width, height = 16, borderRadius = 8 }: SkeletonBarProps) {
  const { theme } = useTheme();
  const opacity = useSharedValue(1);

  useEffect(() => {
    opacity.value = withRepeat(
      withTiming(0.4, { duration: 800 }),
      -1,
      true
    );
  }, []);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius,
          backgroundColor: theme.backgroundTertiary,
        },
        animatedStyle,
      ]}
    />
  );
}

export function RestaurantCardSkeleton() {
  return (
    <View style={styles.cardSkeleton}>
      <SkeletonBar width="100%" height={160} borderRadius={BorderRadius.card} />
      <View style={styles.skeletonContent}>
        <SkeletonBar width="60%" height={18} />
        <View style={styles.skeletonRow}>
          <SkeletonBar width={40} height={12} />
          <SkeletonBar width={70} height={12} />
          <SkeletonBar width={30} height={12} />
        </View>
      </View>
    </View>
  );
}

export function FoodCardSkeleton() {
  return (
    <View style={styles.foodSkeleton}>
      <SkeletonBar width={140} height={90} borderRadius={BorderRadius.sm} />
      <View style={styles.skeletonContent}>
        <SkeletonBar width="80%" height={14} />
        <SkeletonBar width="40%" height={12} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  cardSkeleton: {
    marginBottom: Spacing.lg,
  },
  foodSkeleton: {
    width: 140,
    marginRight: Spacing.md,
  },
  skeletonContent: {
    padding: Spacing.md,
    gap: Spacing.sm,
  },
  skeletonRow: {
    flexDirection: "row",
    gap: Spacing.md,
  },
});
