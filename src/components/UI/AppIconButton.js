import { Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";

import { UI } from "../../constants/UI";

export default function AppIconButton({
  icon,
  onPress,
  size = "md",
  iconSize,
  color = UI.colors.primary,
  backgroundColor = "transparent",
  radius = UI.radius.md,
  disabled = false,
  style,
  ...props
}) {
  const buttonSize = UI.sizes[size] ?? UI.sizes.md;

  return (
    <Pressable
      onPress={onPress}
      disabled={disabled}
      accessibilityRole="button"
      accessibilityLabel={props.accessibilityLabel ?? icon}
      style={({ pressed }) => [
        styles.button,
        {
          width: buttonSize,
          height: buttonSize,
          borderRadius: radius,
          backgroundColor,
          opacity: disabled ? 0.4 : pressed ? 0.6 : 1,
        },
        style,
      ]}
      {...props}
    >
      <Ionicons name={icon} size={iconSize ?? buttonSize * 0.5} color={color} />
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
  },
});
