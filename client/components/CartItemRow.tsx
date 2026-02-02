import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { Image } from "expo-image";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Currency } from "@/constants/theme";
import { CartItem } from "@/data/mockData";

interface CartItemRowProps {
  item: CartItem;
  onUpdateQuantity: (quantity: number) => void;
  onRemove: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function QuantityButton({
  icon,
  onPress,
  color,
}: {
  icon: "minus" | "plus";
  onPress: () => void;
  color: string;
}) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => (scale.value = withSpring(0.9))}
      onPressOut={() => (scale.value = withSpring(1))}
      style={[styles.quantityButton, { borderColor: color }, animatedStyle]}
    >
      <Feather name={icon} size={16} color={color} />
    </AnimatedPressable>
  );
}

export function CartItemRow({ item, onUpdateQuantity, onRemove }: CartItemRowProps) {
  const { theme } = useTheme();

  const customizations: string[] = [];
  if (item.selectedOption) {
    customizations.push(item.selectedOption.name);
  }
  item.selectedAddons.forEach((addon) => {
    customizations.push(addon.name);
  });

  return (
    <View style={[styles.container, { borderBottomColor: theme.border }]}>
      <Image
        source={item.foodItem.image}
        style={styles.image}
        contentFit="cover"
        transition={200}
      />
      <View style={styles.content}>
        <View style={styles.header}>
          <ThemedText type="h4" numberOfLines={1} style={styles.name}>
            {item.foodItem.name}
          </ThemedText>
          <Pressable onPress={onRemove} hitSlop={8}>
            <Feather name="x" size={18} color={theme.textTertiary} />
          </Pressable>
        </View>
        {customizations.length > 0 ? (
          <ThemedText
            type="small"
            numberOfLines={1}
            style={{ color: theme.textSecondary }}
          >
            {customizations.join(", ")}
          </ThemedText>
        ) : null}
        <View style={styles.footer}>
          <View style={styles.quantityContainer}>
            <QuantityButton
              icon="minus"
              onPress={() => onUpdateQuantity(item.quantity - 1)}
              color={theme.primary}
            />
            <ThemedText type="body" style={styles.quantityText}>
              {item.quantity}
            </ThemedText>
            <QuantityButton
              icon="plus"
              onPress={() => onUpdateQuantity(item.quantity + 1)}
              color={theme.primary}
            />
          </View>
          <ThemedText type="h4" style={{ color: theme.text }}>
            {Currency}{item.totalPrice.toLocaleString()}
          </ThemedText>
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    paddingVertical: Spacing.lg,
    borderBottomWidth: 1,
  },
  image: {
    width: 70,
    height: 70,
    borderRadius: BorderRadius.xs,
  },
  content: {
    flex: 1,
    marginLeft: Spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  name: {
    flex: 1,
    marginRight: Spacing.sm,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginTop: Spacing.sm,
  },
  quantityContainer: {
    flexDirection: "row",
    alignItems: "center",
  },
  quantityButton: {
    width: 28,
    height: 28,
    borderRadius: 14,
    borderWidth: 1.5,
    alignItems: "center",
    justifyContent: "center",
  },
  quantityText: {
    minWidth: 30,
    textAlign: "center",
    fontWeight: "600",
  },
});
