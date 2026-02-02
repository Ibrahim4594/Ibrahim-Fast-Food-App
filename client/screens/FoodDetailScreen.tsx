import React, { useState, useMemo, useCallback } from "react";
import { StyleSheet, View, Pressable, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useRoute, useNavigation, RouteProp } from "@react-navigation/native";
import { Image } from "expo-image";
import { Feather } from "@expo/vector-icons";
import Animated, {
  FadeIn,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { QuantityStepper } from "@/components/QuantityStepper";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows, Currency } from "@/constants/theme";
import { foodItems, FoodOption, FoodAddon } from "@/data/mockData";
import { useCart } from "@/context/CartContext";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type RouteParams = RouteProp<RootStackParamList, "FoodDetail">;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function OptionItem({
  option,
  isSelected,
  onPress,
}: {
  option: FoodOption;
  isSelected: boolean;
  onPress: () => void;
}) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => (scale.value = withSpring(0.98))}
      onPressOut={() => (scale.value = withSpring(1))}
      style={[
        styles.optionItem,
        { borderBottomColor: theme.border },
        animatedStyle,
      ]}
    >
      <View style={styles.optionLeft}>
        <View
          style={[
            styles.radioOuter,
            {
              borderColor: isSelected ? theme.primary : theme.textTertiary,
            },
          ]}
        >
          {isSelected ? (
            <View style={[styles.radioInner, { backgroundColor: theme.primary }]} />
          ) : null}
        </View>
        <ThemedText type="body">{option.name}</ThemedText>
      </View>
      {option.price > 0 ? (
        <ThemedText type="body" style={{ color: theme.textSecondary }}>
          +{Currency}{option.price.toLocaleString()}
        </ThemedText>
      ) : null}
    </AnimatedPressable>
  );
}

function AddonItem({
  addon,
  isSelected,
  onPress,
}: {
  addon: FoodAddon;
  isSelected: boolean;
  onPress: () => void;
}) {
  const { theme } = useTheme();
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  return (
    <AnimatedPressable
      onPress={onPress}
      onPressIn={() => (scale.value = withSpring(0.98))}
      onPressOut={() => (scale.value = withSpring(1))}
      style={[
        styles.optionItem,
        { borderBottomColor: theme.border },
        animatedStyle,
      ]}
    >
      <View style={styles.optionLeft}>
        <View
          style={[
            styles.checkbox,
            {
              borderColor: isSelected ? theme.primary : theme.textTertiary,
              backgroundColor: isSelected ? theme.primary : "transparent",
            },
          ]}
        >
          {isSelected ? <Feather name="check" size={14} color="#FFFFFF" /> : null}
        </View>
        <ThemedText type="body">{addon.name}</ThemedText>
      </View>
      <ThemedText type="body" style={{ color: theme.textSecondary }}>
        +{Currency}{addon.price.toLocaleString()}
      </ThemedText>
    </AnimatedPressable>
  );
}

export default function FoodDetailScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const route = useRoute<RouteParams>();
  const navigation = useNavigation();
  const { theme } = useTheme();
  const { addToCart } = useCart();

  const foodItem = foodItems.find((f) => f.id === route.params.foodId);

  const [quantity, setQuantity] = useState(1);
  const [selectedOption, setSelectedOption] = useState<FoodOption | undefined>(
    foodItem?.options?.items[0]
  );
  const [selectedAddons, setSelectedAddons] = useState<FoodAddon[]>([]);

  const totalPrice = useMemo(() => {
    if (!foodItem) return 0;
    let price = foodItem.basePrice;
    if (selectedOption) {
      price += selectedOption.price;
    }
    selectedAddons.forEach((addon) => {
      price += addon.price;
    });
    return price * quantity;
  }, [foodItem, selectedOption, selectedAddons, quantity]);

  const handleOptionPress = useCallback((option: FoodOption) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedOption(option);
  }, []);

  const handleAddonPress = useCallback((addon: FoodAddon) => {
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    setSelectedAddons((prev) => {
      const exists = prev.some((a) => a.id === addon.id);
      if (exists) {
        return prev.filter((a) => a.id !== addon.id);
      }
      return [...prev, addon];
    });
  }, []);

  const handleAddToCart = useCallback(() => {
    if (!foodItem) return;
    addToCart(foodItem, quantity, selectedOption, selectedAddons);
    navigation.goBack();
  }, [foodItem, quantity, selectedOption, selectedAddons, addToCart, navigation]);

  if (!foodItem) {
    return (
      <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
        <ThemedText>Food item not found</ThemedText>
      </View>
    );
  }

  const buttonScale = useSharedValue(1);
  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <ScrollView
        style={styles.scrollView}
        contentContainerStyle={[
          styles.scrollContent,
          { paddingBottom: 120 + insets.bottom },
        ]}
        showsVerticalScrollIndicator={false}
      >
        <Image
          source={foodItem.image}
          style={styles.heroImage}
          contentFit="cover"
          transition={200}
        />
        <Animated.View entering={FadeIn.delay(100)} style={styles.contentContainer}>
          <ThemedText type="h1">{foodItem.name}</ThemedText>
          <ThemedText
            type="body"
            style={[styles.description, { color: theme.textSecondary }]}
          >
            {foodItem.description}
          </ThemedText>

          {foodItem.options ? (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <ThemedText type="h3">{foodItem.options.title}</ThemedText>
                {foodItem.options.required ? (
                  <ThemedText type="small" style={{ color: theme.primary }}>
                    Required
                  </ThemedText>
                ) : null}
              </View>
              {foodItem.options.items.map((option) => (
                <OptionItem
                  key={option.id}
                  option={option}
                  isSelected={selectedOption?.id === option.id}
                  onPress={() => handleOptionPress(option)}
                />
              ))}
            </View>
          ) : null}

          {foodItem.addons && foodItem.addons.length > 0 ? (
            <View style={styles.section}>
              <View style={styles.sectionHeader}>
                <ThemedText type="h3">Add extras</ThemedText>
                <ThemedText type="small" style={{ color: theme.textSecondary }}>
                  Optional
                </ThemedText>
              </View>
              {foodItem.addons.map((addon) => (
                <AddonItem
                  key={addon.id}
                  addon={addon}
                  isSelected={selectedAddons.some((a) => a.id === addon.id)}
                  onPress={() => handleAddonPress(addon)}
                />
              ))}
            </View>
          ) : null}
        </Animated.View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: theme.backgroundRoot,
            paddingBottom: insets.bottom + Spacing.lg,
          },
          Shadows.floatingButton,
        ]}
      >
        <QuantityStepper
          quantity={quantity}
          onIncrease={() => setQuantity((q) => q + 1)}
          onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
        />
        <AnimatedPressable
          onPress={handleAddToCart}
          onPressIn={() => (buttonScale.value = withSpring(0.97))}
          onPressOut={() => (buttonScale.value = withSpring(1))}
          style={[
            styles.addButton,
            { backgroundColor: theme.primary },
            buttonAnimatedStyle,
          ]}
        >
          <View style={{ flex: 1 }}>
            <ThemedText type="h4" style={{ color: "#FFFFFF" }}>
              Add to Cart
            </ThemedText>
          </View>
          <ThemedText type="h4" style={{ color: "#FFFFFF" }}>
            {Currency}{totalPrice.toLocaleString()}
          </ThemedText>
        </AnimatedPressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  scrollView: {
    flex: 1,
  },
  scrollContent: {
    flexGrow: 1,
  },
  heroImage: {
    width: "100%",
    height: 300,
  },
  contentContainer: {
    padding: Spacing.lg,
  },
  description: {
    marginTop: Spacing.sm,
  },
  section: {
    marginTop: Spacing.xl,
  },
  sectionHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  optionItem: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.md,
    borderBottomWidth: 1,
  },
  optionLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  radioOuter: {
    width: 22,
    height: 22,
    borderRadius: 11,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  radioInner: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  checkbox: {
    width: 22,
    height: 22,
    borderRadius: 6,
    borderWidth: 2,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  footer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    flexDirection: "row",
    alignItems: "center",
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
    gap: Spacing.md,
  },
  addButton: {
    flex: 1,
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.button,
  },
});
