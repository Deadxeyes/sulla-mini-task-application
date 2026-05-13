import { router, useLocalSearchParams } from 'expo-router';
import { Pressable, StyleSheet, Text, View } from 'react-native';

export default function TaskDetail() {
  const { id, title, description, status } = useLocalSearchParams();
  const statusStr = Array.isArray(status) ? status[0] : status ?? "";

  return (
    <View style={styles.container}>
      <Text style={styles.pageTitle}>Task Details</Text>

      <View style={styles.card}>
        <View style={styles.row}>
          <Text style={styles.label}>ID</Text>
          <Text style={styles.value}>{id}</Text>
        </View>
        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Title</Text>
          <Text style={styles.value}>{title}</Text>
        </View>
        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Description</Text>
          <Text style={styles.value}>{description || "No description"}</Text>
        </View>
        <View style={styles.divider} />

        <View style={styles.row}>
          <Text style={styles.label}>Status</Text>
          <Text style={styles.value}>{statusStr}</Text>
        </View>
      </View>

      <Pressable
        style={({ pressed }) => [styles.backBtn, pressed && { opacity: 0.8 }]}
        onPress={() => router.replace('/tasks')}
      >
        <Text style={styles.backBtnText}>← Back to Tasks</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#FFD6E0",
    padding: 16,
    paddingTop: 24,
  },
  pageTitle: {
    fontSize: 26,
    fontWeight: "800",
    color: "#9D4B6B",
    marginBottom: 20,
  },
  card: {
    borderWidth: 1,
    borderColor: "#F4A7BB",
    borderRadius: 8,
    backgroundColor: "#FFF0F4",
    padding: 4,
    marginBottom: 24,
  },
  row: {
    flexDirection: "row",
    paddingHorizontal: 12,
    paddingVertical: 14,
    gap: 12,
  },
  divider: {
    height: 1,
    backgroundColor: "#F4A7BB",
  },
  label: {
    width: 90,
    fontSize: 14,
    fontWeight: "700",
    color: "#9D4B6B",
  },
  value: {
    flex: 1,
    fontSize: 14,
    color: "#7A2E4E",
    fontWeight: "500",
  },
  backBtn: {
    borderRadius: 6,
    paddingVertical: 14,
    alignItems: "center",
    backgroundColor: "#E8829A",
  },
  backBtnText: {
    color: "#fff",
    fontSize: 15,
    fontWeight: "700",
  },
});