import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { Feather } from "@expo/vector-icons";
import Animated, {
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";
import * as Haptics from "expo-haptics";

import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius } from "@/constants/theme";

interface QuantityStepperProps {
  quantity: number;
  onIncrease: () => void;
  onDecrease: () => void;
  minQuantity?: number;
}

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

function StepperButton({
  icon,
  onPress,
  disabled,
  backgroundColor,
  iconColor,
}: {
  icon: "minus" | "plus";
  onPress: () => void;
  disabled?: boolean;
  backgroundColor: string;
  iconColor: string;
}) {
  const scale = useSharedValue(1);

  const animatedStyle = useAnimatedStyle(() => ({
    transform: [{ scale: scale.value }],
  }));

  const handlePress = () => {
    if (disabled) return;
    Haptics.impactAsync(Haptics.ImpactFeedbackStyle.Light);
    onPress();
  };

  return (
    <AnimatedPressable
      onPress={handlePress}
      onPressIn={() => !disabled && (scale.value = withSpring(0.9))}
      onPressOut={() => (scale.value = withSpring(1))}
      disabled={disabled}
      style={[
        styles.button,
        { backgroundColor, opacity: disabled ? 0.5 : 1 },
        animatedStyle,
      ]}
    >
      <Feather name={icon} size={20} color={iconColor} />
    </AnimatedPressable>
  );
}

export function QuantityStepper({
  quantity,
  onIncrease,
  onDecrease,
  minQuantity = 1,
}: QuantityStepperProps) {
  const { theme } = useTheme();

  return (
    <View style={styles.container}>
      <StepperButton
        icon="minus"
        onPress={onDecrease}
        disabled={quantity <= minQuantity}
        backgroundColor={theme.backgroundDefault}
        iconColor={theme.text}
      />
      <ThemedText type="h3" style={styles.quantity}>
        {quantity}
      </ThemedText>
      <StepperButton
        icon="plus"
        onPress={onIncrease}
        backgroundColor={theme.primary}
        iconColor="#FFFFFF"
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: "row",
    alignItems: "center",
  },
  button: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
  },
  quantity: {
    minWidth: 50,
    textAlign: "center",
  },
});
