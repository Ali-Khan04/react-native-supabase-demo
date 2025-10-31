import { View, Text, StyleSheet } from "react-native";
import React from "react";

interface Todo {
  id: number;
  title: string;
  goal: string;
}

interface TodoItemProps {
  todo: Todo;
}

export default function TodoItem({ todo }: TodoItemProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{todo.title}</Text>
      <Text style={styles.goal}>{todo.goal}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#f9f9f9",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
  },
  title: {
    fontSize: 16,
    fontWeight: "600",
    color: "#333",
  },
  goal: {
    fontSize: 14,
    color: "#555",
  },
});
