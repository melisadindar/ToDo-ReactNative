import React, { useState } from "react";
import { View, TextInput, TouchableOpacity, Text } from "react-native";
import styles from "./AddTask.styles";

const AddTask = ({ onAddTask }: any) => {
  const [text, setText] = useState("");

  const handleAdd = () => {
    if (text.trim() === "") return;
    onAddTask(text);
    setText("");
  };

  return (
    <View style={styles.container}>
      <TextInput
        style={styles.input}
        placeholder="Yapılacak..."
        placeholderTextColor= "#808080"
        value={text}
        onChangeText={setText}
      />
      <View style={styles.separator}></View>
      <TouchableOpacity onPress={handleAdd} style={[styles.button, { backgroundColor: text.trim() ? "#ffa500" : "#808080" }]}>
        <Text style={styles.buttonText}>Kaydet</Text>
      </TouchableOpacity>
    </View>
  );
};

export default AddTask;
