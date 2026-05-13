import { deleteTask, getTask } from '@/lib/database';
import { router, useFocusEffect } from 'expo-router';
import React, { useCallback, useState } from 'react';
import { Alert, FlatList, Pressable, StyleSheet, Text, View } from 'react-native';

type Task = {
  id: number;
  title: string;
  description: string;
  status: string;
};

export default function TaskScreen() {
  const [tasks, setTasks] = useState<Task[]>([]);

  const loadTask = () => {
    try {
      const data = getTask();
      setTasks(data || []);
    } catch (error) {
      Alert.alert("Load Error", "Failed to load tasks");
    }
  };

  useFocusEffect(
    useCallback(() => {
      loadTask();
    }, [])
  );

  const handleDelete = (id: number) => {
    Alert.alert("Delete Task", "Are you sure?", [
      { text: "Cancel", style: "cancel" },
      {
        text: "Delete", style: "destructive",
        onPress: () => {
          try {
            deleteTask(id);
            loadTask();
          } catch {
            Alert.alert("Delete Error", "Failed to delete task");
          }
        }
      }
    ]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Task List</Text>
      <Pressable
        style={({ pressed }) => [styles.addButton, pressed && { opacity: 0.8 }]}
        onPress={() => router.push("/add-tasks")}
      >
        <Text style={styles.addButtonText}>Add Task</Text>
      </Pressable>
      {tasks.length === 0 ? (
        <View style={styles.emptyWrap}>
          <Text style={styles.emptyText}>No tasks yet!</Text>
        </View>
      ) : (
        <FlatList
          data={tasks}
          keyExtractor={(item) => item.id.toString()}
          contentContainerStyle={{ paddingBottom: 24 }}
          showsVerticalScrollIndicator={false}
          renderItem={({ item }) => (
            <View style={styles.card}>
              <Text style={styles.taskTitle}>{item.title}</Text>
              {item.description ? (
                <Text style={styles.taskDesc}>{item.description}</Text>
              ) : null}
              <Text style={styles.taskStatus}>{item.status}</Text>
              <View style={styles.actions}>
                <Pressable
                  style={[styles.actionBtn, styles.viewBtn]}
                  onPress={() => router.push({
                    pathname: "/task-detail",
                    params: { id: item.id, title: item.title, description: item.description, status: item.status },
                  })}
                >
                  <Text style={styles.actionBtnText}>View Task Details</Text>
                </Pressable>
                <Pressable
                  style={[styles.actionBtn, styles.deleteBtn]}
                  onPress={() => handleDelete(item.id)}
                >
                  <Text style={styles.actionBtnText}>Delete</Text>
                </Pressable>
              </View>
            </View>
          )}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFD6E0",
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  pageTitle: {
    fontSize: 28,
    fontWeight: "800",
    color: "#9D4B6B",
    marginBottom: 12,
  },
  addButton: {
    alignSelf: "flex-start",
    backgroundColor: "#E8829A",
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 6,
    marginBottom: 16,
  },
  addButtonText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 14,
  },
  emptyWrap: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  emptyText: {
    fontSize: 16,
    color: "#C9A0B0",
  },
  card: {
    backgroundColor: "#FFF0F4",
    borderRadius: 8,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: "#F4A7BB",
  },
  taskTitle: {
    fontSize: 17,
    fontWeight: "700",
    color: "#9D4B6B",
    marginBottom: 2,
  },
  taskDesc: {
    fontSize: 14,
    color: "#B07090",
    marginBottom: 4,
  },
  taskStatus: {
    fontSize: 13,
    color: "#B07090",
    marginBottom: 12,
  },
  actions: {
    flexDirection: "row",
    gap: 8,
  },
  actionBtn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 6,
    alignItems: "center",
  },
  viewBtn: { backgroundColor: "#E8829A" },
  deleteBtn: { backgroundColor: "#C0607A" },
  actionBtnText: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 13,
  },
});