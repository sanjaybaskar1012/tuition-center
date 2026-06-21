// src/components/LogoMark.js
// Placeholder logo: graduation cap icon in navy circle with marigold ring.
// Swap this out for the real logo image later (e.g. <Image source={require(...)} />).
import React from "react";
import { View, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors } from "../theme/theme";

export default function LogoMark({ size = 64 }) {
  return (
    <View
      style={[
        styles.ring,
        { width: size, height: size, borderRadius: size / 2 },
      ]}
    >
      <View
        style={[
          styles.circle,
          {
            width: size - 8,
            height: size - 8,
            borderRadius: (size - 8) / 2,
          },
        ]}
      >
        <Ionicons name="school" size={size * 0.5} color={colors.marigold} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  ring: {
    backgroundColor: colors.marigold,
    alignItems: "center",
    justifyContent: "center",
  },
  circle: {
    backgroundColor: colors.navy,
    alignItems: "center",
    justifyContent: "center",
  },
});
