import React from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
import { Message } from "../types";

type Props = {
  message: Message;
  color: string;
  onDelete: () => void;
};

export default function MessageCard({ message, color, onDelete }: Props) {
  return (
    <View style={styles.card}>
      <View style={[styles.dot, { backgroundColor: color }]} />

      <View style={styles.content}>
        <Text style={styles.messageText}>{message.text}</Text>
        <Text style={styles.time}>{message.time}</Text>
      </View>

      <Pressable onPress={onDelete} style={styles.deleteButton}>
        <Text style={styles.deleteText}>Delete</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: 18,
    padding: 14,
    marginBottom: 12,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  dot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginRight: 12,
  },
  content: {
    flex: 1,
  },
  messageText: {
    fontSize: 15,
    color: "#111827",
    fontWeight: "600",
    lineHeight: 21,
  },
  time: {
    marginTop: 5,
    fontSize: 12,
    color: "#6B7280",
  },
  deleteButton: {
    backgroundColor: "#FEE2E2",
    paddingVertical: 7,
    paddingHorizontal: 10,
    borderRadius: 10,
    marginLeft: 10,
  },
  deleteText: {
    color: "#B91C1C",
    fontSize: 12,
    fontWeight: "700",
  },
});
