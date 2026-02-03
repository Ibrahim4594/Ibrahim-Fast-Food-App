import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows, Currency } from "@/constants/theme";
import { Order } from "@/data/mockData";

interface OrderCardProps {
  order: Order;
  onPress?: () => void;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function StatusBadge({ status }: { status: Order["status"] }) {
  const { theme } = useTheme();

  const getStatusColor = () => {
    switch (status) {
      case "delivered":
        return theme.success;
      case "in_progress":
        return theme.warning;
      case "cancelled":
        return theme.error;
    }
  };

  const getStatusText = () => {
    switch (status) {
      case "delivered":
        return "Delivered";
      case "in_progress":
        return "In Progress";
      case "cancelled":
        return "Cancelled";
    }
  };

  return (
    <View style={[styles.badge, { backgroundColor: getStatusColor() + "20" }]}>
      <ThemedText
        type="small"
        style={[styles.badgeText, { color: getStatusColor() }]}
      >
        {getStatusText()}
      </ThemedText>
    </View>
  );
}

export function OrderCard({ order, onPress }: OrderCardProps) {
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

  const itemCount = order.items.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={handlePressIn}
      onPressOut={handlePressOut}
      style={[
        styles.card,
        { backgroundColor: theme.backgroundRoot },
        Shadows.cardLight,
        animatedStyle,
      ]}
    >
      <View style={styles.header}>
        <View>
          <ThemedText type="small" style={{ color: theme.textSecondary }}>
            {order.date}
          </ThemedText>
          <ThemedText type="h4">{order.restaurantName}</ThemedText>
        </View>
        <StatusBadge status={order.status} />
      </View>
      <View style={[styles.divider, { backgroundColor: theme.border }]} />
      <View style={styles.itemsList}>
        {order.items.slice(0, 3).map((item, index) => (
          <ThemedText
            key={index}
            type="small"
            style={{ color: theme.textSecondary }}
          >
            {item.quantity}x {item.foodItem.name}
          </ThemedText>
        ))}
        {order.items.length > 3 ? (
          <ThemedText type="small" style={{ color: theme.textTertiary }}>
            +{order.items.length - 3} more
          </ThemedText>
        ) : null}
      </View>
      <View style={[styles.divider, { backgroundColor: theme.border }]} />
      <View style={styles.footer}>
        <ThemedText type="small" style={{ color: theme.textSecondary }}>
          {itemCount} {itemCount === 1 ? "item" : "items"} {order.orderNumber}
        </ThemedText>
        <ThemedText type="h4" style={{ color: theme.primary }}>
          {Currency}{order.totalPrice.toLocaleString()}
        </ThemedText>
      </View>
    </AnimatedPressable>
  );
}

const styles = StyleSheet.create({
  card: {
    borderRadius: BorderRadius.card,
    padding: Spacing.lg,
    marginBottom: Spacing.md,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "flex-start",
  },
  divider: {
    height: 1,
    marginVertical: Spacing.md,
  },
  itemsList: {
    paddingVertical: Spacing.xs,
    gap: 2,
  },
  footer: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  badge: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: Spacing.xs,
    borderRadius: BorderRadius.xs,
  },
  badgeText: {
    fontWeight: "600",
  },
});
