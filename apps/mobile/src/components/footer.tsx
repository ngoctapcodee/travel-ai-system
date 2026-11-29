import { HydrationSafeIonicon as Ionicons } from "@/components/hydration-safe-icon";
import { Link, type Href } from "expo-router";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";

/** Business contact details supplied by the site owner. */
export function Footer() {
  return (
    <View style={styles.footer}>
      <View style={styles.columns}>
        <View style={styles.leadColumn}>
          <Text style={styles.eyebrow}>NỀN TẢNG DU LỊCH BIÊN TẬP · VIỆT NAM</Text>
          <Text style={styles.brand}>
            Travel<Text style={styles.accent}>AI</Text>
          </Text>
          <Text style={styles.leadBody}>
            Khám phá những hành trình mới cùng TravelAI — nơi văn hóa bản địa,
            di sản thiên nhiên và công nghệ gợi ý thông minh gặp nhau trên từng
            cung đường Việt Nam.
          </Text>
        </View>
        <View style={styles.column}>
          <Text style={styles.heading}>KHÁM PHÁ</Text>
          <Link style={styles.link} href="/booking/tours">
            Tour du lịch
          </Link>
          <Link style={styles.link} href="/booking/hotels">
            Khách sạn
          </Link>
          <Link style={styles.link} href={"/policy" as Href}>
            Chính sách đặt chỗ
          </Link>
          <Link style={styles.link} href="/detection">
            Nhận diện hình ảnh
          </Link>
        </View>
        <View style={styles.column}>
          <Text style={styles.heading}>LIÊN HỆ</Text>
          <Text style={styles.body}>
            Đường Tăng Bạt Hổ, xã Đức Cơ, tỉnh Gia Lai
          </Text>
          <Pressable
            accessibilityRole="link"
            onPress={() => void Linking.openURL("tel:0382685400")}
          >
            <Text style={styles.link}>0382685400</Text>
          </Pressable>
          <Pressable
            accessibilityRole="link"
            onPress={() => void Linking.openURL("mailto:ngoc492005@gmail.com")}
          >
            <Text style={styles.link}>ngoc492005@gmail.com</Text>
          </Pressable>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Facebook TravelAI"
            onPress={() =>
              void Linking.openURL("https://www.facebook.com/tibberrr")
            }
            style={styles.social}
          >
            <Ionicons name="logo-facebook" size={18} color="#7dd3fc" />
            <Text style={styles.link}>Facebook</Text>
          </Pressable>
        </View>
      </View>
      <View style={styles.bottomRow}>
        <Text style={styles.bottom}>
          TravelAI · Khám phá theo cách của bạn
        </Text>
        <Text style={styles.bottomMuted}>
          Ấn phẩm du lịch số Việt Nam · Múi giờ Asia/Ho_Chi_Minh
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    marginTop: 88,
    backgroundColor: "#081a2b",
    paddingHorizontal: 32,
    paddingVertical: 48,
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#14304a",
  },
  columns: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 40,
  },
  leadColumn: {
    flexGrow: 1.6,
    flexBasis: 260,
    minWidth: 0,
    gap: 12,
  },
  column: {
    flexGrow: 1,
    flexBasis: 190,
    minWidth: 0,
    gap: 12,
  },
  eyebrow: {
    color: "#7dd3fc",
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.6,
  },
  brand: {
    color: "#ffffff",
    fontSize: 28,
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  accent: { color: "#38bdf8" },
  leadBody: {
    color: "#b8cde0",
    fontSize: 14,
    lineHeight: 24,
    maxWidth: 420,
  },
  heading: {
    color: "#e2f3fc",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.4,
    marginBottom: 2,
  },
  body: { color: "#b8cde0", fontSize: 14, lineHeight: 23 },
  link: { color: "#e2eef8", fontSize: 14, lineHeight: 22 },
  social: { flexDirection: "row", alignItems: "center", gap: 8, minHeight: 44 },
  bottomRow: {
    marginTop: 40,
    paddingTop: 22,
    borderTopWidth: 1,
    borderTopColor: "#16334d",
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    gap: 10,
  },
  bottom: {
    color: "#94b3cd",
    fontSize: 12,
    letterSpacing: 0.4,
  },
  bottomMuted: {
    color: "#6b8ba8",
    fontSize: 12,
  },
});
