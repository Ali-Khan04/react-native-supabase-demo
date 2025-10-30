import { View, TextInput, Pressable, Text, StyleSheet } from "react-native";
import { useState } from "react";
import React from "react";
interface UserInputProps {
  getTodo: (todo: { title: string; goal: string }) => void;
}

export default function UserInput({ getTodo }: UserInputProps) {
  const [userInput, setUserInput] = useState({
    title: "",
    goal: "",
  });
  const handleInput = (field: string, value: string) => {
    setUserInput((prevState) => ({
      ...prevState,
      [field]: value,
    }));
  };
  const handleSubmit = () => {
    if (!userInput.title || !userInput.goal) return;
    getTodo(userInput);
    setUserInput({ title: "", goal: "" });
  };
  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        value={userInput.title}
        placeholder="Title"
        onChangeText={(value) => handleInput("title", value)}
      />
      <TextInput
        style={styles.input}
        value={userInput.goal}
        placeholder="Description"
        onChangeText={(value) => handleInput("goal", value)}
      />
      <Pressable onPress={handleSubmit} style={styles.button}>
        <Text>Add</Text>
      </Pressable>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 20,
    gap: 12,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
    padding: 12,
    fontSize: 16,
    backgroundColor: "#fff",
  },
  button: {
    backgroundColor: "#007AFF",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 10,
  },
  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },
});
