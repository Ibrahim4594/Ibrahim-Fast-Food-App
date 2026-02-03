import React, { useCallback, useState } from "react";
import { StyleSheet, View, FlatList, ScrollView, Pressable, TextInput } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { CartItemRow } from "@/components/CartItemRow";
import { FoodCard } from "@/components/FoodCard";
import { EmptyState } from "@/components/EmptyState";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows, Currency } from "@/constants/theme";
import { useCart } from "@/context/CartContext";
import { recommendedItems } from "@/data/mockData";
import { Feather } from "@expo/vector-icons";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

const DELIVERY_FEE = 150; // PKR

export default function CartScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();
  const { items, updateQuantity, removeFromCart, getCartTotal, placeOrder } = useCart();

  const [promoCode, setPromoCode] = useState("");
  const [promoApplied, setPromoApplied] = useState(false);
  const PROMO_DISCOUNT = promoApplied ? 100 : 0;

  const subtotal = getCartTotal();
  const total = subtotal + (items.length > 0 ? DELIVERY_FEE : 0) - PROMO_DISCOUNT;

  const handleApplyPromo = useCallback(() => {
    if (promoCode.toUpperCase() === "IBRAHIM100") {
      setPromoApplied(true);
    }
  }, [promoCode]);

  const handleCheckout = useCallback(() => {
    if (items.length === 0) return;
    placeOrder("IbrahimKhana");
    navigation.navigate("Main");
  }, [items, placeOrder, navigation]);

  const handleFoodPress = useCallback(
    (foodId: string) => {
      navigation.navigate("FoodDetail", { foodId });
    },
    [navigation]
  );

  const buttonScale = useSharedValue(1);
  const buttonAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: buttonScale.value }],
  }));

  if (items.length === 0) {
    return (
      <View
        style={[
          styles.container,
          { backgroundColor: theme.backgroundRoot },
          { paddingTop: headerHeight + Spacing.xl },
        ]}
      >
        <EmptyState
          image={require("../../assets/images/empty-cart.png")}
          title="Your cart is empty"
          message="Browse restaurants and add your favourite meals to get started"
        />
      </View>
    );
  }

  return (
    <View style={[styles.container, { backgroundColor: theme.backgroundRoot }]}>
      <FlatList
        style={styles.list}
        contentContainerStyle={[
          styles.listContent,
          {
            paddingTop: headerHeight + Spacing.xl,
            paddingBottom: 180 + insets.bottom,
          },
        ]}
        scrollIndicatorInsets={{ bottom: insets.bottom }}
        data={items}
        keyExtractor={(item) => item.id}
        renderItem={({ item, index }) => (
          <Animated.View entering={FadeInDown.delay(index * 50).springify()}>
            <CartItemRow
              item={item}
              onUpdateQuantity={(qty) => updateQuantity(item.id, qty)}
              onRemove={() => removeFromCart(item.id)}
            />
          </Animated.View>
        )}
        ListHeaderComponent={
          <View style={styles.header}>
            <ThemedText type="h3">{items.length} Items</ThemedText>
            <Pressable onPress={() => navigation.navigate("Main")}>
              <ThemedText type="body" style={{ color: theme.primary }}>
                Add more items
              </ThemedText>
            </Pressable>
          </View>
        }
        ListFooterComponent={
          <View style={styles.footer}>
            <ThemedText type="h3" style={styles.sectionTitle}>
              People also ordered
            </ThemedText>
            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
              style={styles.recommendationsContainer}
              contentContainerStyle={styles.recommendationsContent}
            >
              {recommendedItems.map((item) => (
                <FoodCard
                  key={item.id}
                  item={item}
                  compact
                  onPress={() => handleFoodPress(item.id)}
                />
              ))}
            </ScrollView>

            <View style={[styles.promoSection, { borderColor: theme.border }]}>
              <ThemedText type="h3" style={styles.sectionTitle}>
                Promo Code
              </ThemedText>
              {promoApplied ? (
                <View style={[styles.promoApplied, { backgroundColor: theme.success + "15" }]}>
                  <Feather name="check-circle" size={18} color={theme.success} />
                  <ThemedText type="small" style={{ color: theme.success, marginLeft: Spacing.sm }}>
                    IBRAHIM100 applied — Rs. 100 off
                  </ThemedText>
                </View>
              ) : (
                <View style={styles.promoInputRow}>
                  <TextInput
                    style={[styles.promoInput, { color: theme.text, borderColor: theme.border }]}
                    value={promoCode}
                    onChangeText={setPromoCode}
                    placeholder="Enter promo code"
                    placeholderTextColor={theme.textTertiary}
                    autoCapitalize="characters"
                    autoCorrect={false}
                  />
                  <Pressable
                    onPress={handleApplyPromo}
                    style={[styles.promoButton, { backgroundColor: theme.primary }]}
                  >
                    <ThemedText type="small" style={{ color: "#FFFFFF", fontWeight: "600" }}>
                      Apply
                    </ThemedText>
                  </Pressable>
                </View>
              )}
            </View>

            <View style={styles.summarySection}>
              <ThemedText type="h3" style={styles.sectionTitle}>
                Order Summary
              </ThemedText>
              <View style={styles.summaryRow}>
                <ThemedText type="body" style={{ color: theme.textSecondary }}>
                  Subtotal
                </ThemedText>
                <ThemedText type="body">{Currency}{subtotal.toLocaleString()}</ThemedText>
              </View>
              <View style={styles.summaryRow}>
                <ThemedText type="body" style={{ color: theme.textSecondary }}>
                  Delivery Fee
                </ThemedText>
                <ThemedText type="body">{Currency}{DELIVERY_FEE.toLocaleString()}</ThemedText>
              </View>
              {promoApplied ? (
                <View style={styles.summaryRow}>
                  <ThemedText type="body" style={{ color: theme.success }}>
                    Promo Discount
                  </ThemedText>
                  <ThemedText type="body" style={{ color: theme.success }}>
                    -{Currency}{PROMO_DISCOUNT.toLocaleString()}
                  </ThemedText>
                </View>
              ) : null}
              <View
                style={[styles.divider, { backgroundColor: theme.border }]}
              />
              <View style={styles.summaryRow}>
                <ThemedText type="h3">Total</ThemedText>
                <ThemedText type="h2" style={{ color: theme.primary }}>
                  {Currency}{total.toLocaleString()}
                </ThemedText>
              </View>
            </View>
          </View>
        }
        showsVerticalScrollIndicator={false}
      />

      <View
        style={[
          styles.checkoutContainer,
          {
            backgroundColor: theme.backgroundRoot,
            paddingBottom: insets.bottom + Spacing.lg,
          },
          Shadows.floatingButton,
        ]}
      >
        <AnimatedPressable
          onPress={handleCheckout}
          onPressIn={() => (buttonScale.value = withSpring(0.97))}
          onPressOut={() => (buttonScale.value = withSpring(1))}
          style={[
            styles.checkoutButton,
            { backgroundColor: theme.primary },
            buttonAnimatedStyle,
          ]}
        >
          <ThemedText type="h4" style={{ color: "#FFFFFF" }}>
            Checkout
          </ThemedText>
          <ThemedText type="h4" style={{ color: "#FFFFFF" }}>
            {Currency}{total.toLocaleString()}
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
  list: {
    flex: 1,
  },
  listContent: {
    paddingHorizontal: Spacing.lg,
  },
  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: Spacing.md,
  },
  footer: {
    marginTop: Spacing.xl,
  },
  sectionTitle: {
    marginBottom: Spacing.md,
  },
  recommendationsContainer: {
    marginHorizontal: -Spacing.lg,
    marginBottom: Spacing.xl,
  },
  recommendationsContent: {
    paddingHorizontal: Spacing.lg,
  },
  promoSection: {
    marginTop: Spacing.md,
    marginBottom: Spacing.md,
    padding: Spacing.md,
    borderRadius: BorderRadius.sm,
    borderWidth: 1,
  },
  promoInputRow: {
    flexDirection: "row",
    gap: Spacing.sm,
  },
  promoInput: {
    flex: 1,
    height: 40,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.input,
    borderWidth: 1,
    fontSize: 14,
  },
  promoButton: {
    paddingHorizontal: Spacing.lg,
    borderRadius: BorderRadius.input,
    alignItems: "center",
    justifyContent: "center",
  },
  promoApplied: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: Spacing.sm,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.xs,
  },
  summarySection: {
    marginTop: Spacing.md,
  },
  summaryRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.sm,
  },
  divider: {
    height: 1,
    marginVertical: Spacing.sm,
  },
  checkoutContainer: {
    position: "absolute",
    bottom: 0,
    left: 0,
    right: 0,
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.lg,
  },
  checkoutButton: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.xl,
    borderRadius: BorderRadius.button,
  },
});
