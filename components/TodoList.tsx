import { View, Text, StyleSheet } from "react-native";
import React from "react";
import TodoItem from "./TodoItem";

interface Todo {
  id: number;
  title: string;
  goal: string;
}

interface TodoListProps {
  todos: Todo[];
}

export default function TodoList({ todos }: TodoListProps) {
  if (todos.length === 0)
    return <Text style={styles.empty}>No todos yet. Add one above!</Text>;

  return (
    <View style={styles.container}>
      {todos.map((item) => (
        <TodoItem key={item.id} todo={item} />
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
    borderRadius: 10,
    padding: 15,
    marginTop: 10,
  },
  empty: {
    textAlign: "center",
    color: "#777",
    marginTop: 20,
  },
});
