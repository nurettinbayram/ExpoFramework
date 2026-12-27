import { View, Pressable, StyleSheet } from "react-native";

import { UI } from "../../constants/UI";

export default function AppCard({
  children,
  onPress,
  backgroundColor = UI.colors.surface,
  padding = 16,
  radius = UI.radius.lg,
  borderColor = UI.colors.border,
  elevation = 2,
  style,
  ...props
}) {
  const Component = onPress ? Pressable : View;

  return (
    <Component
      {...(onPress
        ? {
            onPress,
            accessibilityRole: "button",
          }
        : {})}
      style={
        onPress
          ? ({ pressed }) => [
              styles.card,
              {
                backgroundColor,
                padding,
                borderRadius: radius,
                borderColor,
                elevation,
                opacity: pressed ? 0.85 : 1,
              },
              style,
            ]
          : [
              styles.card,
              {
                backgroundColor,
                padding,
                borderRadius: radius,
                borderColor,
                elevation,
              },
              style,
            ]
      }
      {...props}
    >
      {children}
    </Component>
  );
}

const styles = StyleSheet.create({
  card: {
    borderWidth: 1,
    shadowColor: "#000",
    shadowOffset: {
      width: 0,
      height: 3,
    },
    shadowOpacity: 0.06,
    shadowRadius: 8,
  },
});
