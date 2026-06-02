import React, { useState } from "react";
import { StatusBar } from "expo-status-bar";
import HomeScreen from "./src/screens/HomeScreen";
import MessagesScreen from "./src/screens/MessagesScreen";
import { initialDirectories } from "./src/data/messagesData";
import { Directory } from "./src/types";

export default function App() {
  const [directories, setDirectories] = useState<Directory[]>(initialDirectories);
  const [selectedDirectoryId, setSelectedDirectoryId] = useState<string | null>(null);

  const selectedDirectory = directories.find(
    (directory) => directory.id === selectedDirectoryId
  );

  const handleAddMessage = (directoryId: string, text: string) => {
    const newMessage = {
      id: `${directoryId}-${Date.now()}`,
      text,
      time: "Just now",
    };

    setDirectories((currentDirectories) =>
      currentDirectories.map((directory) =>
        directory.id === directoryId
          ? {
              ...directory,
              messages: [newMessage, ...directory.messages],
            }
          : directory
      )
    );
  };

  const handleDeleteMessage = (directoryId: string, messageId: string) => {
    setDirectories((currentDirectories) =>
      currentDirectories.map((directory) =>
        directory.id === directoryId
          ? {
              ...directory,
              messages: directory.messages.filter(
                (message) => message.id !== messageId
              ),
            }
          : directory
      )
    );
  };

  return (
    <>
      <StatusBar style="dark" />

      {selectedDirectory ? (
        <MessagesScreen
          directory={selectedDirectory}
          onBack={() => setSelectedDirectoryId(null)}
          onAddMessage={handleAddMessage}
          onDeleteMessage={handleDeleteMessage}
        />
      ) : (
        <HomeScreen
          directories={directories}
          onSelectDirectory={setSelectedDirectoryId}
        />
      )}
    </>
  );
}
