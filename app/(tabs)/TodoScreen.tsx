import { useEffect, useState } from "react";
import { View, Text, StyleSheet } from "react-native";
import { supabase } from "@/lib/supabase";
import UserInput from "@/components/UserInput";
import TodoList from "@/components/TodoList";

interface Todo {
  id: number;
  title: string;
  goal: string;
  created_at: string;
}

export default function TodoScreen() {
  const [todos, setTodos] = useState<Todo[]>([]);

  const handleAddTodo = async (newTodo: { title: string; goal: string }) => {
    try {
      const { data, error } = await supabase
        .from("todos")
        .insert([newTodo])
        .select();

      if (error) {
        console.error("Insert error:", error.message);
        return;
      }

      if (data && data.length > 0) setTodos((prev) => [...prev, data[0]]);
    } catch (error: any) {
      console.error("Unexpected error:", error.message);
    }
  };

  const fetchTodos = async () => {
    try {
      const { data, error } = await supabase
        .from("todos")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Fetch error:", error.message);
        return;
      }

      if (data) setTodos(data);
    } catch (error: any) {
      console.error("Unexpected error:", error.message);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Your Todos</Text>
      <UserInput getTodo={handleAddTodo} />
      <TodoList todos={todos} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },
  header: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },
});
