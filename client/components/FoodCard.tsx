import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { Image } from "expo-image";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows, Currency } from "@/constants/theme";
import { FoodItem } from "@/data/mockData";

interface FoodCardProps {
  item: FoodItem;
  onPress: () => void;
  compact?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function FoodCard({ item, onPress, compact = false }: FoodCardProps) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePressIn = () => {
    scale.value = withSpring(0.97);
  };

  const handlePressOut = () => {
    scale.value = withSpring(1);
  };

  const handlePress = () => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  if (compact) {
    return (
      <AnimatedPressable
        onPress={handlePress}
        onPressIn={handlePressIn}
        onPressOut={handlePressOut}
        style={[
          styles.compactCard,
          { backgroundColor: theme.backgroundRoot },
          Shadows.cardLight,
          animatedStyle,
        ]}
      >
        <Image
          source={item.image}
          style={styles.compactImage}
          contentFit="cover"
          transition={200}
        />
        <View style={styles.compactContent}>
          <ThemedText type="small" numberOfLines={1}>
            {item.name}
          </ThemedText>
          <ThemedText type="small" style={{ color: theme.primary, fontWeight: "600" }}>
            {Currency}{item.basePrice.toLocaleString()}
          </ThemedText>
        </View>
      </AnimatedPressable>
    );
  }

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
      <Image
        source={item.image}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.content}>
        <ThemedText type="h3" numberOfLines={1}>
          {item.name}
        </ThemedText>
        <ThemedText
          type="small"
          numberOfLines={2}
          style={{ color: theme.textSecondary, marginTop: 2 }}
        >
          {item.description}
        </ThemedText>
        <ThemedText
          type="h3"
          style={{ color: theme.primary, marginTop: Spacing.sm }}
        >
          {Currency}{item.basePrice.toLocaleString()}
        </ThemedText>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.card,
    overflow: "hidden",
    marginBottom: Spacing.lg,
  },
  image: {
    width: "100%",
    height: 160,
  },
  content: {
    padding: Spacing.md,
  },
  compactCard: {
    width: 140,
    borderRadius: BorderRadius.sm,
    overflow: "hidden",
    marginRight: Spacing.md,
  },
  compactImage: {
    width: "100%",
    height: 90,
  },
  compactContent: {
    padding: Spacing.sm,
  },
});
