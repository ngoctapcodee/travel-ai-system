import { type PropsWithChildren } from "react";
import { ScrollView, StyleSheet, Text, View } from "react-native";

export function HomepageHeroShell({ children }: PropsWithChildren) {
  return (
    <ScrollView style={styles.page} contentContainerStyle={styles.content}>
      <View style={styles.nativeHero}>
        <Text style={styles.eyebrow}>QUẢNG NAM · DI SẢN THẾ GIỚI UNESCO</Text>
        <Text style={styles.title}>HỘI AN</Text>
        <Text style={styles.lead}>
          Hoàng hôn nhuộm vàng mái ngói âm dương, thuyền đèn lồng trôi chậm trên
          dòng sông Hoài.
        </Text>
      </View>
      {children}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1 },
  content: { flexGrow: 1 },
  nativeHero: {
    paddingHorizontal: 24,
    paddingVertical: 56,
    backgroundColor: "#1B1510",
    alignItems: "center",
    gap: 10,
  },
  eyebrow: {
    color: "#F2B863",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.6,
  },
  title: {
    color: "#FFF6E6",
    fontSize: 44,
    fontWeight: "700",
  },
  lead: {
    color: "#E8DEC8",
    fontSize: 15,
    lineHeight: 23,
    textAlign: "center",
  },
});
