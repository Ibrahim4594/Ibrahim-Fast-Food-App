import React, { useState, useCallback } from "react";
import { FlatList, View, StyleSheet, ScrollView } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { useNavigation } from "@react-navigation/native";
import { NativeStackNavigationProp } from "@react-navigation/native-stack";
import Animated, { FadeInDown } from "react-native-reanimated";

import { ThemedText } from "@/components/ThemedText";
import { SearchBar } from "@/components/SearchBar";
import { CategoryChip } from "@/components/CategoryChip";
import { RestaurantCard } from "@/components/RestaurantCard";
import { EmptyState } from "@/components/EmptyState";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";
import { categories, restaurants, foodItems } from "@/data/mockData";
import { RootStackParamList } from "@/navigation/RootStackNavigator";

type NavigationProp = NativeStackNavigationProp<RootStackParamList>;

export default function PickupScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();
  const navigation = useNavigation<NavigationProp>();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const filteredRestaurants = restaurants.filter((restaurant) => {
    const matchesSearch =
      searchQuery === "" ||
      restaurant.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      restaurant.category.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === null || restaurant.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleCategoryPress = useCallback((categoryName: string) => {
    setSelectedCategory((prev) => (prev === categoryName ? null : categoryName));
  }, []);

  const handleRestaurantPress = useCallback(
    (restaurantId: string) => {
      const restaurantFoods = foodItems.filter((f) => f.restaurantId === restaurantId);
      if (restaurantFoods.length > 0) {
        navigation.navigate("FoodDetail", { foodId: restaurantFoods[0].id });
      }
    },
    [navigation]
  );

  const renderHeader = () => (
    <View>
      <SearchBar value={searchQuery} onChangeText={setSearchQuery} />
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.categoriesContainer}
        contentContainerStyle={styles.categoriesContent}
      >
        <CategoryChip
          name="All"
          icon="list"
          isSelected={selectedCategory === null}
          onPress={() => setSelectedCategory(null)}
        />
        {categories.map((category) => (
          <CategoryChip
            key={category.id}
            name={category.name}
            icon={category.icon}
            isSelected={selectedCategory === category.name}
            onPress={() => handleCategoryPress(category.name)}
          />
        ))}
      </ScrollView>
      <ThemedText type="h2" style={styles.sectionTitle}>
        Available for Pickup
      </ThemedText>
    </View>
  );

  const renderItem = useCallback(
    ({ item, index }: { item: typeof restaurants[0]; index: number }) => (
      <Animated.View entering={FadeInDown.delay(index * 100).springify()}>
        <RestaurantCard
          restaurant={item}
          onPress={() => handleRestaurantPress(item.id)}
        />
      </Animated.View>
    ),
    [handleRestaurantPress]
  );

  const renderEmpty = () => (
    <EmptyState
      image={require("../../assets/images/empty-restaurants.png")}
      title="No pickup restaurants"
      message="Try adjusting your search or check back later"
    />
  );

  return (
    <FlatList
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing.xl,
        },
        filteredRestaurants.length === 0 && styles.emptyContent,
      ]}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
      data={filteredRestaurants}
      keyExtractor={(item) => item.id}
      renderItem={renderItem}
      ListHeaderComponent={renderHeader}
      ListEmptyComponent={renderEmpty}
      showsVerticalScrollIndicator={false}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  emptyContent: {
    flex: 1,
  },
  categoriesContainer: {
    marginBottom: Spacing.xl,
    marginHorizontal: -Spacing.lg,
  },
  categoriesContent: {
    paddingHorizontal: Spacing.lg,
  },
  sectionTitle: {
    marginBottom: Spacing.lg,
  },
});
