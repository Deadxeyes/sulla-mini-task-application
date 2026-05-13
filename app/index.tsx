import { initDatabase } from "@/lib/database";
import { router } from "expo-router";
import { useEffect } from "react";
import {
  Alert,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

export default function Index() {
  useEffect(() => {
    try {
      initDatabase();
    } catch (error) {
      Alert.alert("Database Error", "Failed to initialize Database");
    }
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Mini Task Application</Text>
      <Pressable
        style={({ pressed }) => [styles.button, pressed && styles.buttonPressed]}
        onPress={() => router.push("/tasks")}
      >
        <Text style={styles.buttonText}>Open Task</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#FFD6E0",
    padding: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: "700",
    fontStyle: "italic",
    color: "#9D4B6B",
    marginBottom: 24,
    textAlign: "center",
  },
  button: {
    paddingHorizontal: 28,
    paddingVertical: 12,
    borderRadius: 6,
    backgroundColor: "#E8829A",
  },
  buttonPressed: {
    opacity: 0.8,
  },
  buttonText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "600",
  },
});