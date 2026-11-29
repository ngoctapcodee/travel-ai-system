import { ScrollView, StyleSheet } from "react-native";
import { Travel3DIntro } from "@/components/intro-3d/Travel3DIntro";

export default function ExperienceRoute() {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <Travel3DIntro />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    backgroundColor: "#06131f",
  },
  content: {
    flexGrow: 1,
  },
});
