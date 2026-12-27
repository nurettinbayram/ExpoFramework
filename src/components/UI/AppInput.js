import { useState } from "react";

import { View, Text, TextInput, StyleSheet } from "react-native";

import { UI } from "../../constants/UI";

export default function AppInput({
  label,
  value,
  onChangeText,
  placeholder,
  error,
  size = "md",
  color = UI.colors.primary,
  backgroundColor = UI.colors.surface,
  radius = UI.radius.md,
  disabled = false,
  style,
  inputStyle,
  ...props
}) {
  const [focused, setFocused] = useState(false);

  const height = UI.sizes[size] ?? UI.sizes.md;

  const borderColor = error
    ? UI.colors.danger
    : focused
      ? color
      : UI.colors.border;

  return (
    <View style={styles.container}>
      {label && <Text style={styles.label}>{label}</Text>}

      <View
        style={[
          styles.inputContainer,
          {
            height,
            borderRadius: radius,
            borderColor,
            backgroundColor,
            opacity: disabled ? 0.5 : 1,
          },
          style,
        ]}
      >
        <TextInput
          value={value}
          onChangeText={onChangeText}
          placeholder={placeholder}
          placeholderTextColor={UI.colors.muted}
          editable={!disabled}
          onFocus={(event) => {
            setFocused(true);
            props.onFocus?.(event);
          }}
          onBlur={(event) => {
            setFocused(false);
            props.onBlur?.(event);
          }}
          style={[
            styles.input,
            {
              fontSize: size === "sm" ? 13 : size === "lg" ? 17 : 15,
            },
            inputStyle,
          ]}
          {...props}
        />
      </View>

      {error && <Text style={styles.error}>{error}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: "100%",
  },

  label: {
    fontSize: 14,
    fontWeight: "600",
    color: UI.colors.text,
    marginBottom: 8,
  },

  inputContainer: {
    borderWidth: 1.5,
    justifyContent: "center",
  },

  input: {
    flex: 1,
    paddingHorizontal: 14,
    color: UI.colors.text,
  },

  error: {
    marginTop: 6,
    fontSize: 12,
    color: UI.colors.danger,
  },
});
