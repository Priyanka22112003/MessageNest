import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Directory } from "../types";

type Props = {
  directory: Directory;
  onPress: () => void;
};

export default function DirectoryCard({ directory, onPress }: Props) {
  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [
        styles.card,
        { borderTopColor: directory.color },
        pressed && styles.pressed,
      ]}
    >
      <View style={[styles.iconCircle, { backgroundColor: directory.color }]}>
        <Text style={styles.icon}>{directory.icon}</Text>
      </View>

      <Text style={styles.title}>{directory.title}</Text>
      <Text style={styles.description}>{directory.description}</Text>

      <View style={styles.footer}>
        <Text style={[styles.count, { color: directory.color }]}>
          {directory.messages.length} messages
        </Text>
        <Text style={styles.arrow}>›</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flex: 1,
    minHeight: 190,
    backgroundColor: "#FFFFFF",
    borderRadius: 22,
    padding: 16,
    margin: 8,
    borderTopWidth: 5,
    shadowColor: "#000",
    shadowOpacity: 0.12,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 5,
  },
  pressed: {
    opacity: 0.75,
    transform: [{ scale: 0.98 }],
  },
  iconCircle: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 14,
  },
  icon: {
    fontSize: 27,
  },
  title: {
    fontSize: 21,
    fontWeight: "800",
    color: "#1F2937",
    marginBottom: 6,
  },
  description: {
    fontSize: 13,
    color: "#6B7280",
    lineHeight: 19,
    flex: 1,
  },
  footer: {
    marginTop: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },
  count: {
    fontSize: 13,
    fontWeight: "700",
  },
  arrow: {
    fontSize: 30,
    color: "#9CA3AF",
    marginTop: -4,
  },
});
