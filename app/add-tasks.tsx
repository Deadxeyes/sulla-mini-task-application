import { addTask } from '@/lib/database';
import { router } from "expo-router";
import React, { useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const statusOptions = ["Pending", "Ongoing", "Finished"];

export default function AddTaskScreen() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");

  const handleSave = async () => {
    try {
      if (!title.trim()) throw new Error("Task title is required");
      addTask(title.trim(), description.trim(), status);
      Alert.alert("Success!", `Task "${title}" added successfully!`);
      router.replace('/tasks');
    } catch (error: any) {
      Alert.alert("Error", error.message || "Something went wrong");
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <Text style={styles.pageTitle}>Add Task</Text>
      <Text style={styles.label}>Task Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Enter Task title:"
        placeholderTextColor="#C9A0B0"
        value={title}
        onChangeText={setTitle}
      />
      <Text style={styles.label}>Task Description</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Enter Task Description:"
        placeholderTextColor="#C9A0B0"
        value={description}
        onChangeText={setDescription}
        multiline
      />
      <Text style={styles.label}>Select Status</Text>
      <View style={styles.statusRow}>
        {statusOptions.map((option) => (
          <Pressable
            key={option}
            style={[styles.statusBtn, status === option && styles.statusBtnActive]}
            onPress={() => setStatus(option)}
          >
            <Text style={[styles.statusBtnText, status === option && styles.statusBtnTextActive]}>
              {option}
            </Text>
          </Pressable>
        ))}
      </View>
      <Pressable
        style={({ pressed }) => [styles.saveBtn, pressed && { opacity: 0.8 }]}
        onPress={handleSave}
      >
        <Text style={styles.saveBtnText}>Save Task</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFD6E0",
  },
  scroll: {
    padding: 16,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#9D4B6B",
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#9D4B6B",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#F4A7BB",
    borderRadius: 6,
    padding: 12,
    fontSize: 14,
    color: "#7A2E4E",
    backgroundColor: "#FFF0F4",
    marginBottom: 16,
  },
  textArea: {
    minHeight: 100,
    textAlignVertical: "top",
  },
  statusRow: {
    flexDirection: "row",
    gap: 8,
    marginBottom: 24,
  },
  statusBtn: {
    flex: 1,
    borderWidth: 1,
    borderColor: "#F4A7BB",
    borderRadius: 6,
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: "#FFF0F4",
  },
  statusBtnActive: {
    borderColor: "#E8829A",
    backgroundColor: "#E8829A",
  },
  statusBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#C9A0B0",
  },
  statusBtnTextActive: {
    color: "#fff",
  },
  saveBtn: {
    borderRadius: 6,
    paddingVertical: 16,
    alignItems: "center",
    backgroundColor: "#E8829A",
  },
  saveBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});