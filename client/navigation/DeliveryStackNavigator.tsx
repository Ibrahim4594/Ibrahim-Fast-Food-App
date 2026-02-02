import React from "react";
import { View, Pressable, StyleSheet } from "react-native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Feather } from "@expo/vector-icons";

import DeliveryScreen from "@/screens/DeliveryScreen";
import { ThemedText } from "@/components/ThemedText";
import { useScreenOptions } from "@/hooks/useScreenOptions";
import { useTheme } from "@/hooks/useTheme";
import { Spacing } from "@/constants/theme";

export type DeliveryStackParamList = {
  Delivery: undefined;
};

const Stack = createNativeStackNavigator<DeliveryStackParamList>();

function LocationHeader() {
  const { theme } = useTheme();
  
  return (
    <Pressable style={styles.locationContainer}>
      <ThemedText type="small" style={{ color: theme.primary, fontWeight: "bold" }}>
        DELIVERING TO
      </ThemedText>
      <View style={styles.locationRow}>
        <ThemedText type="h4" numberOfLines={1}>
          E-11, Islamabad
        </ThemedText>
        <Feather name="chevron-down" size={16} color={theme.text} />
      </View>
    </Pressable>
  );
}

export default function DeliveryStackNavigator() {
  const screenOptions = useScreenOptions();

  return (
    <Stack.Navigator screenOptions={screenOptions}>
      <Stack.Screen
        name="Delivery"
        component={DeliveryScreen}
        options={{
          headerTitle: () => <LocationHeader />,
        }}
      />
    </Stack.Navigator>
  );
}

const styles = StyleSheet.create({
  locationContainer: {
    alignItems: "center",
  },
  locationRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
});
