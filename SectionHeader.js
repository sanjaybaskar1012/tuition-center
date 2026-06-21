// src/components/Button.js
import React from "react";
import { TouchableOpacity, Text, StyleSheet, ActivityIndicator } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing, typography } from "../theme/theme";

export default function Button({
  label,
  onPress,
  icon,
  variant = "primary", // "primary" | "outline"
  loading = false,
  disabled = false,
  style,
}) {
  const isOutline = variant === "outline";
  return (
    <TouchableOpacity
      activeOpacity={0.8}
      onPress={onPress}
      disabled={disabled || loading}
      style={[
        styles.base,
        isOutline ? styles.outline : styles.primary,
        (disabled || loading) && styles.disabled,
        style,
      ]}
    >
      {loading ? (
        <ActivityIndicator color={isOutline ? colors.navy : colors.white} />
      ) : (
        <>
          {icon ? (
            <Ionicons
              name={icon}
              size={18}
              color={isOutline ? colors.navy : colors.white}
              style={{ marginRight: 8 }}
            />
          ) : null}
          <Text style={[typography.button, isOutline && { color: colors.navy }]}>
            {label}
          </Text>
        </>
      )}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  base: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: 14,
    paddingHorizontal: spacing.lg,
    borderRadius: radius.pill,
  },
  primary: { backgroundColor: colors.amber },
  outline: {
    backgroundColor: "transparent",
    borderWidth: 1.5,
    borderColor: colors.navy,
  },
  disabled: { opacity: 0.6 },
});
