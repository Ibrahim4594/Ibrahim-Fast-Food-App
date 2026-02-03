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
import { Spacing, BorderRadius, Shadows, Currency } from "@/constants/theme";
import { FoodItem } from "@/data/mockData";
import { useFavorites } from "@/context/FavoritesContext";

interface FoodCardProps {
  item: FoodItem;
  onPress: () => void;
  compact?: boolean;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

export function FoodCard({ item, onPress, compact = false }: FoodCardProps) {
  const { theme } = useTheme();
  const { isFavorite, toggleFavorite } = useFavorites();
  const scale = useSharedValue(1);
  const favorited = isFavorite(item.id);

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
          resizeMode="cover"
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
      <View style={styles.imageWrapper}>
        <Image
          source={item.image}
          style={styles.image}
          resizeMode="cover"
        />
        <Pressable
          onPress={() => toggleFavorite(item.id)}
          hitSlop={8}
          style={styles.heartButton}
        >
          <Feather
            name="heart"
            size={22}
            color={favorited ? "#E53935" : "#FFFFFF"}
            fill={favorited ? "#E53935" : "transparent"}
          />
        </Pressable>
      </View>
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
  imageWrapper: {
    position: "relative",
  },
  image: {
    width: "100%",
    height: 160,
    backgroundColor: "#E8ECEF",
  },
  heartButton: {
    position: "absolute",
    top: Spacing.sm,
    right: Spacing.sm,
    width: 36,
    height: 36,
    borderRadius: 18,
    backgroundColor: "rgba(0,0,0,0.35)",
    alignItems: "center",
    justifyContent: "center",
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
    backgroundColor: "#E8ECEF",
  },
  compactContent: {
    padding: Spacing.sm,
  },
});
