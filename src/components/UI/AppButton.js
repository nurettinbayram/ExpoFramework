import { Pressable, Text, ActivityIndicator, StyleSheet } from "react-native";

import { UI } from "../../constants/UI";

export default function AppButton({
  title,
  onPress,
  variant = "primary",
  size = "md",
  color,
  textColor,
  radius = UI.radius.md,
  disabled = false,
  loading = false,
  fullWidth = false,
  style,
  textStyle,
  ...props
}) {
  const height = UI.sizes[size] ?? UI.sizes.md;

  const isOutline = variant === "outline";
  const isGhost = variant === "ghost";

  const backgroundColor =
    color ??
    (variant === "secondary" ? UI.colors.secondary : UI.colors.primary);

  const finalBackground =
    isOutline || isGhost ? "transparent" : backgroundColor;

  const finalTextColor =
    textColor ?? (isOutline || isGhost ? backgroundColor : "#FFFFFF");

  const isDisabled = disabled || loading;

  return (
    <Pressable
      onPress={onPress}
      disabled={isDisabled}
      accessibilityRole="button"
      accessibilityState={{
        disabled: isDisabled,
        busy: loading,
      }}
      style={({ pressed }) => [
        styles.button,
        {
          height,
          borderRadius: radius,
          backgroundColor: finalBackground,
          borderWidth: isOutline ? 1.5 : 0,
          borderColor: backgroundColor,
          paddingHorizontal: size === "sm" ? 14 : 22,
          opacity: isDisabled ? 0.5 : pressed ? 0.8 : 1,
        },
        fullWidth && { alignSelf: "stretch" },
        style,
      ]}
      {...props}
    >
      {loading ? (
        <ActivityIndicator color={finalTextColor} />
      ) : (
        <Text
          style={[
            styles.text,
            {
              color: finalTextColor,
              fontSize: size === "sm" ? 13 : size === "lg" ? 17 : 15,
            },
            textStyle,
          ]}
        >
          {title}
        </Text>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    alignItems: "center",
    justifyContent: "center",
    flexDirection: "row",
  },

  text: {
    fontWeight: "600",
    textAlign: "center",
  },
});
