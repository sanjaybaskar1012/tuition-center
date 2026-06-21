// src/components/SectionHeader.js
import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { colors, typography, spacing } from "../theme/theme";

export default function SectionHeader({ title, subtitle }) {
  return (
    <View style={styles.wrap}>
      <Text style={typography.h2}>{title}</Text>
      {subtitle ? <Text style={[typography.bodyMuted, { marginTop: 2 }]}>{subtitle}</Text> : null}
      <View style={styles.underline} />
    </View>
  );
}

const styles = StyleSheet.create({
  wrap: { marginBottom: spacing.md },
  underline: {
    marginTop: 8,
    width: 40,
    height: 4,
    borderRadius: 2,
    backgroundColor: colors.marigold,
  },
});
