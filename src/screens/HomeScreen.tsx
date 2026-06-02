import React from "react";
import { FlatList, SafeAreaView, StyleSheet, Text, View } from "react-native";
import DirectoryCard from "../components/DirectoryCard";
import { Directory } from "../types";

type Props = {
  directories: Directory[];
  onSelectDirectory: (directoryId: string) => void;
};

export default function HomeScreen({ directories, onSelectDirectory }: Props) {
  return (
    <SafeAreaView style={styles.safeArea}>
      <FlatList
        data={directories}
        keyExtractor={(item) => item.id}
        numColumns={2}
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.listContent}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.smallTitle}>CS5450 Mobile Programming</Text>
            <Text style={styles.mainTitle}>Messages Directory</Text>
            <Text style={styles.subtitle}>
              Choose a directory to view, add, and manage stored messages.
            </Text>
          </View>
        }
        renderItem={({ item }) => (
          <DirectoryCard
            directory={item}
            onPress={() => onSelectDirectory(item.id)}
          />
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: "#F3F4F6",
  },
  listContent: {
    padding: 16,
    paddingBottom: 28,
  },
  header: {
    marginBottom: 14,
    paddingHorizontal: 8,
    paddingTop: 8,
  },
  smallTitle: {
    fontSize: 13,
    color: "#6B7280",
    fontWeight: "700",
    letterSpacing: 0.5,
    textTransform: "uppercase",
  },
  mainTitle: {
    fontSize: 34,
    fontWeight: "900",
    color: "#111827",
    marginTop: 7,
  },
  subtitle: {
    fontSize: 15,
    color: "#4B5563",
    marginTop: 8,
    lineHeight: 22,
  },
});
