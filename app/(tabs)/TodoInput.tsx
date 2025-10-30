import UserInput from "@/components/UserInput";
import { View, Text, StyleSheet } from "react-native";
import { useState } from "react";
import React from "react";

interface Todo {
  id: number;
  title: string;
  goal: string;
}

export default function TodoInput() {
  const [todo, setTodo] = useState<Todo[]>([]);

  const handleTodo = (newTodo: { title: string; goal: string }) => {
    setTodo((prevState) => [
      ...prevState,
      {
        ...newTodo,
        id: Date.now() + Math.random(),
      },
    ]);
  };

  return (
    <View style={styles.mainContainer}>
      <Text>Your Todos</Text>
      <UserInput getTodo={handleTodo} />
      <View style={styles.renderContainer}>
        {todo.map((item: Todo) => (
          <View key={item.id} style={styles.todoContainer}>
            <Text style={styles.text}>{item.title}</Text>
            <Text style={styles.text}>{item.goal}</Text>
          </View>
        ))}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  mainContainer: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  renderContainer: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginTop: 10,
  },
  text: {
    fontSize: 16,
    color: "#333",
  },
  todoContainer: {
    backgroundColor: "#f9f9f9",
    padding: 12,
    borderRadius: 8,
    marginBottom: 10,
    borderLeftWidth: 4,
    borderLeftColor: "#007AFF",
  },
});
