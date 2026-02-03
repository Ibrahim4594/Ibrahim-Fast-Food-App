import React from "react";
import { StyleSheet, View, Pressable } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useHeaderHeight } from "@react-navigation/elements";
import { useBottomTabBarHeight } from "@react-navigation/bottom-tabs";
import { Feather } from "@expo/vector-icons";
import Animated, {
  FadeInDown,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
} from "react-native-reanimated";

import { KeyboardAwareScrollViewCompat } from "@/components/KeyboardAwareScrollViewCompat";
import { ThemedText } from "@/components/ThemedText";
import { useTheme } from "@/hooks/useTheme";
import { Spacing, BorderRadius, Shadows } from "@/constants/theme";

const AnimatedPressable = Animated.createAnimatedComponent(Pressable);

interface SettingsRowProps {
  icon: string;
  title: string;
  onPress?: () => void;
  showArrow?: boolean;
  textColor?: string;
}

function SettingsRow({
  icon,
  title,
  onPress,
  showArrow = true,
  textColor,
}: SettingsRowProps) {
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
      style={[styles.settingsRow, { borderBottomColor: theme.border }, animatedStyle]}
    >
      <View style={styles.settingsRowLeft}>
        <View
          style={[
            styles.iconContainer,
            { backgroundColor: theme.backgroundDefault },
          ]}
        >
          <Feather
            name={icon as any}
            size={18}
            color={textColor || theme.text}
          />
        </View>
        <ThemedText
          type="body"
          style={{ color: textColor || theme.text }}
        >
          {title}
        </ThemedText>
      </View>
      {showArrow ? (
        <Feather name="chevron-right" size={20} color={theme.textTertiary} />
      ) : null}
    </AnimatedPressable>
  );
}

export default function AccountScreen() {
  const insets = useSafeAreaInsets();
  const headerHeight = useHeaderHeight();
  const tabBarHeight = useBottomTabBarHeight();
  const { theme } = useTheme();

  return (
    <KeyboardAwareScrollViewCompat
      style={[styles.container, { backgroundColor: theme.backgroundRoot }]}
      contentContainerStyle={[
        styles.content,
        {
          paddingTop: headerHeight + Spacing.xl,
          paddingBottom: tabBarHeight + Spacing.xl,
        },
      ]}
      scrollIndicatorInsets={{ bottom: insets.bottom }}
    >
      <Animated.View entering={FadeInDown.delay(0).springify()}>
        <View style={styles.avatarSection}>
          <View
            style={[
              styles.avatar,
              { backgroundColor: theme.primary },
            ]}
          >
            <Feather name="user" size={40} color="#FFFFFF" />
          </View>
          <ThemedText type="h2" style={styles.userName}>
            Guest User
          </ThemedText>
          <ThemedText type="body" style={{ color: theme.textSecondary }}>
            Set up your profile to get started
          </ThemedText>
        </View>
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(100).springify()}
        style={[
          styles.settingsCard,
          { backgroundColor: theme.backgroundRoot },
          Shadows.cardLight,
        ]}
      >
        <ThemedText
          type="small"
          style={[styles.sectionLabel, { color: theme.textSecondary }]}
        >
          ACCOUNT
        </ThemedText>
        <SettingsRow icon="map-pin" title="Delivery Addresses" />
        <SettingsRow icon="credit-card" title="Payment Methods" />
        <SettingsRow icon="bell" title="Notifications" />
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(200).springify()}
        style={[
          styles.settingsCard,
          { backgroundColor: theme.backgroundRoot },
          Shadows.cardLight,
        ]}
      >
        <ThemedText
          type="small"
          style={[styles.sectionLabel, { color: theme.textSecondary }]}
        >
          PREFERENCES
        </ThemedText>
        <SettingsRow icon="moon" title="Dark Mode" />
        <SettingsRow icon="globe" title="Language" />
        <SettingsRow icon="help-circle" title="Help & Support" />
        <SettingsRow icon="info" title="About" />
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(300).springify()}
        style={[
          styles.settingsCard,
          { backgroundColor: theme.backgroundRoot },
          Shadows.cardLight,
        ]}
      >
        <SettingsRow
          icon="log-out"
          title="Log Out"
          showArrow={false}
          textColor={theme.error}
        />
      </Animated.View>

      <Animated.View
        entering={FadeInDown.delay(400).springify()}
      >
        <View style={[styles.versionCard, { backgroundColor: theme.backgroundDefault }]}>
          <View style={styles.versionRow}>
            <Feather name="info" size={14} color={theme.textTertiary} />
            <ThemedText type="small" style={{ color: theme.textTertiary }}>
              IbrahimKhana v1.1.0
            </ThemedText>
          </View>
          <ThemedText type="small" style={{ color: theme.textTertiary }}>
            Built with React Native & Expo
          </ThemedText>
        </View>
      </Animated.View>
    </KeyboardAwareScrollViewCompat>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  content: {
    paddingHorizontal: Spacing.lg,
  },
  avatarSection: {
    alignItems: "center",
    marginBottom: Spacing["2xl"],
  },
  avatar: {
    width: 100,
    height: 100,
    borderRadius: 50,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: Spacing.lg,
  },
  userName: {
    marginBottom: Spacing.xs,
  },
  settingsCard: {
    borderRadius: BorderRadius.card,
    marginBottom: Spacing.lg,
    overflow: "hidden",
  },
  sectionLabel: {
    paddingHorizontal: Spacing.lg,
    paddingTop: Spacing.md,
    paddingBottom: Spacing.sm,
    fontWeight: "600",
    letterSpacing: 0.5,
  },
  settingsRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingVertical: Spacing.md,
    paddingHorizontal: Spacing.lg,
    borderBottomWidth: 0.5,
  },
  settingsRowLeft: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    width: 36,
    height: 36,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    marginRight: Spacing.md,
  },
  versionCard: {
    alignItems: "center",
    paddingVertical: Spacing.lg,
    paddingHorizontal: Spacing.md,
    borderRadius: BorderRadius.card,
    marginTop: Spacing.sm,
    gap: Spacing.xs,
  },
  versionRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: Spacing.xs,
  },
});
