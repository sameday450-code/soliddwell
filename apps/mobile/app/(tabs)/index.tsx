import { View, Text, ScrollView, StyleSheet } from "react-native";

export default function HomeScreen() {
  return (
    <ScrollView style={styles.container} contentContainerStyle={styles.content}>
      <View style={styles.header}>
        <Text style={styles.greeting}>Welcome to</Text>
        <Text style={styles.appName}>SolidDwell</Text>
      </View>

      <View style={styles.searchBar}>
        <Text style={styles.searchPlaceholder}>
          Search properties...
        </Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Featured Properties</Text>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>
            Property listings will appear here. Complete backend integration in Phase 5.
          </Text>
        </View>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>Nearby</Text>
        <View style={styles.emptyState}>
          <Text style={styles.emptyText}>
            Enable location to see nearby properties.
          </Text>
        </View>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#070707",
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  header: {
    marginBottom: 24,
  },
  greeting: {
    fontSize: 16,
    color: "#A1A1AA",
  },
  appName: {
    fontSize: 28,
    fontWeight: "bold",
    color: "#DFFF00",
  },
  searchBar: {
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: "#27272A",
    borderRadius: 16,
    padding: 16,
    marginBottom: 24,
  },
  searchPlaceholder: {
    color: "#A1A1AA",
    fontSize: 16,
  },
  section: {
    marginBottom: 24,
  },
  sectionTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#FFFFFF",
    marginBottom: 12,
  },
  emptyState: {
    backgroundColor: "#141414",
    borderWidth: 1,
    borderColor: "#27272A",
    borderRadius: 16,
    padding: 24,
    alignItems: "center",
  },
  emptyText: {
    color: "#A1A1AA",
    textAlign: "center",
  },
});
