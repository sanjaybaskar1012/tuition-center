// src/components/Card.js
import React from "react";
import { TouchableOpacity, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { colors, radius, spacing, typography, shadow } from "../theme/theme";

export default function Card({ title, subtitle, icon, onPress, showChevron = true }) {
  return (
    <TouchableOpacity
      activeOpacity={0.75}
      onPress={onPress}
      style={styles.card}
    >
      {icon ? (
        <View style={styles.iconWrap}>
          <Ionicons name={icon} size={22} color={colors.navy} />
        </View>
      ) : null}
      <View style={styles.textWrap}>
        <Text style={typography.h3}>{title}</Text>
        {subtitle ? <Text style={[typography.bodyMuted, { marginTop: 4 }]}>{subtitle}</Text> : null}
      </View>
      {showChevron ? (
        <Ionicons name="chevron-forward" size={20} color={colors.amber} />
      ) : null}
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: colors.white,
    borderRadius: radius.md,
    padding: spacing.md,
    marginBottom: spacing.md,
    borderWidth: 1,
    borderColor: colors.border,
    ...shadow.card,
  },
  iconWrap: {
    width: 44,
    height: 44,
    borderRadius: radius.md,
    backgroundColor: "#F5A62322",
    alignItems: "center",
    justifyContent: "center",
    marginRight: spacing.md,
  },
  textWrap: { flex: 1, paddingRight: spacing.sm },
});
