import React, { useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  Platform,
  Pressable,
  SafeAreaView,
  StyleSheet,
  Text,
  TextInput,
  View,
} from "react-native";
import MessageCard from "../components/MessageCard";
import { Directory } from "../types";

type Props = {
  directory: Directory;
  onBack: () => void;
  onAddMessage: (directoryId: string, text: string) => void;
  onDeleteMessage: (directoryId: string, messageId: string) => void;
};

export default function MessagesScreen({
  directory,
  onBack,
  onAddMessage,
  onDeleteMessage,
}: Props) {
  const [messageText, setMessageText] = useState("");

  const handleAdd = () => {
    const cleanText = messageText.trim();

    if (cleanText.length === 0) {
      return;
    }

    onAddMessage(directory.id, cleanText);
    setMessageText("");
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <KeyboardAvoidingView
        style={styles.keyboardView}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <FlatList
          data={directory.messages}
          keyExtractor={(item) => item.id}
          showsVerticalScrollIndicator={false}
          contentContainerStyle={styles.listContent}
          ListHeaderComponent={
            <View>
              <Pressable onPress={onBack} style={styles.backButton}>
                <Text style={styles.backText}>← Back to Directories</Text>
              </Pressable>

              <View style={[styles.heroCard, { borderColor: directory.color }]}>
                <Text style={styles.heroIcon}>{directory.icon}</Text>

                <View style={styles.heroTextArea}>
                  <Text style={styles.title}>{directory.title} Messages</Text>
                  <Text style={styles.subtitle}>{directory.description}</Text>
                  <Text style={[styles.total, { color: directory.color }]}>
                    {directory.messages.length} stored messages
                  </Text>
                </View>
              </View>

              <View style={styles.inputCard}>
                <Text style={styles.inputLabel}>Add a new message</Text>

                <TextInput
                  value={messageText}
                  onChangeText={setMessageText}
                  placeholder="Write your message here..."
                  placeholderTextColor="#9CA3AF"
                  style={styles.input}
                  multiline
                />

                <Pressable
                  onPress={handleAdd}
                  style={[styles.addButton, { backgroundColor: directory.color }]}
                >
                  <Text style={styles.addButtonText}>Add Message</Text>
                </Pressable>
              </View>

              <Text style={styles.sectionTitle}>Stored Messages</Text>
            </View>
          }
          renderItem={({ item }) => (
            <MessageCard
              message={item}
              color={directory.color}
              onDelete={() => onDeleteMessage(directory.id, item.id)}
            />
          )}
          ListEmptyComponent={
            <View style={styles.emptyBox}>
              <Text style={styles.emptyText}>No messages available.</Text>
            </View>
          }
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  keyboardView: {
    flex: 1,
  },
  listContent: {
    padding: 18,
    paddingBottom: 30,
  },
  backButton: {
    alignSelf: "flex-start",
    backgroundColor: "#FFFFFF",
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 14,
    marginBottom: 16,
    shadowColor: "#000",
    shadowOpacity: 0.07,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
    elevation: 2,
  },
  backText: {
    fontSize: 14,
    fontWeight: "800",
    color: "#111827",
  },
  heroCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 24,
    padding: 18,
    marginBottom: 16,
    borderWidth: 2,
    flexDirection: "row",
    alignItems: "center",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: { width: 0, height: 4 },
    elevation: 4,
  },
  heroIcon: {
    fontSize: 48,
    marginRight: 16,
  },
  heroTextArea: {
    flex: 1,
  },
  title: {
    fontSize: 27,
    fontWeight: "900",
    color: "#111827",
  },
  subtitle: {
    fontSize: 14,
    color: "#4B5563",
    marginTop: 5,
    lineHeight: 20,
  },
  total: {
    fontSize: 13,
    fontWeight: "800",
    marginTop: 8,
  },
  inputCard: {
    backgroundColor: "#FFFFFF",
    borderRadius: 20,
    padding: 16,
    marginBottom: 20,
    shadowColor: "#000",
    shadowOpacity: 0.08,
    shadowRadius: 7,
    shadowOffset: { width: 0, height: 3 },
    elevation: 3,
  },
  inputLabel: {
    fontSize: 15,
    fontWeight: "800",
    color: "#111827",
    marginBottom: 8,
  },
  input: {
    minHeight: 80,
    backgroundColor: "#F9FAFB",
    borderRadius: 14,
    padding: 12,
    fontSize: 15,
    color: "#111827",
    textAlignVertical: "top",
    borderWidth: 1,
    borderColor: "#E5E7EB",
  },
  addButton: {
    marginTop: 12,
    paddingVertical: 13,
    borderRadius: 14,
    alignItems: "center",
  },
  addButtonText: {
    color: "#FFFFFF",
    fontSize: 15,
    fontWeight: "900",
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "900",
    color: "#111827",
    marginBottom: 12,
  },
  emptyBox: {
    backgroundColor: "#FFFFFF",
    padding: 20,
    borderRadius: 16,
    alignItems: "center",
  },
  emptyText: {
    color: "#6B7280",
    fontWeight: "700",
  },
});
