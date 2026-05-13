import { updateTask } from '@/lib/database';
import { router, useLocalSearchParams } from 'expo-router';
import React, { useEffect, useState } from 'react';
import { Alert, Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';

const statusOptions = ["Pending", "Ongoing", "Finished"];

export default function EditTaskScreen() {
  const { id, title: initialTitle, description: initialDescription, status: initialStatus } = useLocalSearchParams();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("Pending");

  useEffect(() => {
    if (initialTitle) setTitle(initialTitle as string);
    if (initialDescription) setDescription(initialDescription as string);
    if (initialStatus) setStatus(initialStatus as string);
  }, [initialTitle, initialDescription, initialStatus]);

  const handleUpdate = async () => {
    try {
      if (!title.trim()) throw new Error("Task title is required");
      await updateTask(Number(id), title.trim(), description.trim(), status);
      Alert.alert("Success!", "Task updated successfully!");
      router.replace('/tasks');
    } catch (error: any) {
      Alert.alert("Error", error.message || "Failed to update task");
    }
  };

  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.scroll} keyboardShouldPersistTaps="handled">
      <Text style={styles.pageTitle}>Edit Task</Text>

      <Text style={styles.label}>Task Title</Text>
      <TextInput
        style={styles.input}
        placeholder="Task Title"
        placeholderTextColor="#aaa"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Description</Text>
      <TextInput
        style={[styles.input, styles.textArea]}
        placeholder="Description"
        placeholderTextColor="#aaa"
        value={description}
        onChangeText={setDescription}
        multiline
      />

      <Text style={styles.label}>Status</Text>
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
        style={({ pressed }) => [styles.updateBtn, pressed && { opacity: 0.8 }]}
        onPress={handleUpdate}
      >
        <Text style={styles.updateBtnText}>Update Task</Text>
      </Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#fff",
  },
  scroll: {
    padding: 16,
    paddingBottom: 40,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#111",
    marginBottom: 20,
  },
  label: {
    fontSize: 14,
    fontWeight: "600",
    color: "#333",
    marginBottom: 6,
  },
  input: {
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 6,
    padding: 12,
    fontSize: 14,
    color: "#111",
    backgroundColor: "#fff",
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
    borderColor: "#ccc",
    borderRadius: 6,
    paddingVertical: 10,
    alignItems: "center",
    backgroundColor: "#fff",
  },
  statusBtnActive: {
    borderColor: "#111",
    backgroundColor: "#111",
  },
  statusBtnText: {
    fontSize: 13,
    fontWeight: "600",
    color: "#555",
  },
  statusBtnTextActive: {
    color: "#fff",
  },
  updateBtn: {
    borderRadius: 6,
    paddingVertical: 16,
    alignItems: "center",
    backgroundColor: "#1a73e8",
  },
  updateBtnText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "700",
  },
});