import { AdminBank } from "@/components/admin/bank";
import { AdminBookings } from "@/components/admin/bookings";
import { AdminCatalog } from "@/components/admin/catalog";
import { AdminMarketplace } from "@/components/admin/marketplace";
import { AdminMonetization } from "@/components/admin/monetization";
import { AdminPosts } from "@/components/admin/moderation";
import { AdminPolicies, AdminCalendar } from "@/components/admin/policies";
import { AdminSettings } from "@/components/admin/settings";
import { AdminUsers } from "@/components/admin/users";
import { HydrationSafeIonicon as Ionicons } from "@/components/hydration-safe-icon";
import { PinTabs, PinTaskCard } from "@/components/pin-ui";
import { Card, ErrorText, Screen, ui } from "@/components/ui";
import { useAuth } from "@/context/auth";
import { useResource } from "@/hooks/use-resource";
import { router } from "expo-router";
import { useState, type ComponentProps } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import Svg, { Circle } from "react-native-svg";
type Icon = ComponentProps<typeof Ionicons>["name"];
const sections: { key: string; label: string; icon: Icon }[] = [
  { key: "stats", label: "Tổng quan", icon: "grid-outline" },
  { key: "users", label: "Người dùng", icon: "people-outline" },
  { key: "posts", label: "Duyệt bài viết", icon: "document-text-outline" },
  { key: "tours", label: "Tour du lịch", icon: "compass-outline" },
  { key: "hotels", label: "Khách sạn", icon: "bed-outline" },
  { key: "bookings", label: "Đặt chỗ", icon: "calendar-outline" },
  { key: "places", label: "Điểm đến", icon: "location-outline" },
  {
    key: "policies",
    label: "Chính sách và tồn chỗ",
    icon: "shield-checkmark-outline",
  },
  { key: "calendar", label: "Lịch lễ", icon: "today-outline" },
  { key: "bank", label: "Ngân hàng SIMULATED", icon: "card-outline" },
  { key: "marketplace", label: "Marketplace PoC", icon: "storefront-outline" },
  { key: "monetization", label: "Gói & Quảng cáo", icon: "ribbon-outline" },
  { key: "settings", label: "Cài đặt", icon: "settings-outline" },
];
const metrics: {
  key: string;
  title: string;
  icon: Icon;
  description: string;
}[] = [
  {
    key: "users",
    title: "Tổng người dùng",
    icon: "people-outline",
    description: "Tài khoản trong hệ thống",
  },
  {
    key: "totalBookings",
    title: "Tổng đặt chỗ",
    icon: "calendar-outline",
    description: "Tour và khách sạn",
  },
  {
    key: "places",
    title: "Điểm đến",
    icon: "location-outline",
    description: "Địa điểm trong danh mục",
  },
  {
    key: "posts",
    title: "Bài viết",
    icon: "document-text-outline",
    description: "Nội dung cộng đồng",
  },
  {
    key: "activeSubscribers",
    title: "Hội viên Plus/VIP",
    icon: "ribbon-outline",
    description: "Đang có gói hiệu lực",
  },
  {
    key: "activeCampaigns",
    title: "Quảng cáo đang chạy",
    icon: "megaphone-outline",
    description: "Chiến dịch đã duyệt",
  },
];

function Stats({ onNavigate }: { onNavigate: (key: string) => void }) {
  const resource = useResource<Record<string, number>>("/admin/stats");
  return (
    <View style={styles.overview}>
      <View>
        <Text style={styles.eyebrow}>TRAVELAI · OPERATIONS CONSOLE</Text>
        <Text style={styles.heading}>Tổng quan hệ thống</Text>
        <Text style={styles.subtitle}>
          Theo dõi hoạt động du lịch từ dữ liệu hiện có.
        </Text>
      </View>

      <View style={[ui.row, { alignItems: "stretch" }]}>
        <PinTaskCard
          eyebrow="DANH MỤC"
          title="Chuẩn bị điểm đến"
          description="Cập nhật thông tin và ảnh đúng địa danh cho khách khám phá."
          icon="map-outline"
          action="Quản lý điểm đến"
          onPress={() => onNavigate("places")}
        />
        <PinTaskCard
          eyebrow="LƯU TRÚ"
          title="Mở cửa không gian"
          description="Thêm ảnh phòng và tòa nhà để khách hiểu rõ nơi mình sẽ lưu trú."
          icon="bed-outline"
          action="Quản lý khách sạn"
          onPress={() => onNavigate("hotels")}
        />
      </View>

      <ErrorText message={resource.error} />
      <Pressable
        accessibilityRole="button"
        onPress={resource.reload}
        disabled={resource.loading}
        style={styles.refreshButton}
      >
        <Ionicons name="refresh-outline" size={16} color="#087fba" />
        <Text style={styles.refreshText}>
          {resource.loading ? "Đang tải..." : "Làm mới số liệu"}
        </Text>
      </Pressable>
      {resource.loading && (
        <ActivityIndicator
          color="#087fba"
          accessibilityLabel="Đang tải thống kê"
        />
      )}

      {resource.data && (
        <View style={styles.metrics}>
          {metrics.map((metric) => (
            <View key={metric.key} style={styles.metric}>
              <View style={styles.metricTop}>
                <Text style={styles.metricLabel}>{metric.title}</Text>
                <View style={styles.metricIcon}>
                  <Ionicons name={metric.icon} size={20} color="#087fba" />
                </View>
              </View>
              <Text style={styles.metricValue}>
                {Number.isFinite(resource.data?.[metric.key])
                  ? resource.data![metric.key].toLocaleString("vi-VN")
                  : "—"}
              </Text>
              <Text style={styles.metricDescription}>{metric.description}</Text>
            </View>
          ))}
        </View>
      )}

      <Card>
        <View style={styles.sectionHead}>
          <View style={styles.metricIcon}>
            <Ionicons name="stats-chart-outline" size={20} color="#087fba" />
          </View>
          <View style={{ flex: 1 }}>
            <Text style={styles.sectionTitle}>Phân tích đặt chỗ</Text>
            <Text style={styles.subtitle}>
              Số hồ sơ tour và khách sạn hiện tại
            </Text>
          </View>
        </View>
        {resource.data &&
          Number.isFinite(resource.data.tourBookings) &&
          Number.isFinite(resource.data.hotelBookings) &&
          (() => {
            const tour = resource.data.tourBookings;
            const hotel = resource.data.hotelBookings;
            const total = tour + hotel;
            const circumference = 2 * Math.PI * 54;
            return (
              <View
                style={styles.chartColumns}
                accessibilityLabel={`Tour ${tour} hồ sơ; khách sạn ${hotel} hồ sơ`}
              >
                <View style={styles.chartBars}>
                  <Text style={styles.sectionTitle}>So sánh số lượng</Text>
                  {[
                    { label: "Tour", count: tour, color: "#087fba" },
                    { label: "Khách sạn", count: hotel, color: "#38bdf8" },
                  ].map((row) => (
                    <View key={row.label} style={styles.chartRow}>
                      <View style={styles.chartLegend}>
                        <Text style={styles.metricLabel}>{row.label}</Text>
                        <Text style={styles.chartValue}>
                          {row.count.toLocaleString("vi-VN")}
                        </Text>
                      </View>
                      <View style={styles.chartTrack}>
                        <View
                          style={{
                            height: "100%",
                            width: `${Math.max(0, Math.min(100, (row.count / Math.max(tour, hotel, 1)) * 100))}%`,
                            backgroundColor: row.color,
                            borderRadius: 6,
                          }}
                        />
                      </View>
                    </View>
                  ))}
                </View>

                <View style={styles.donutArea}>
                  <Text style={styles.sectionTitle}>Tỷ lệ đặt chỗ</Text>
                  <View style={styles.donutRow}>
                    <View style={styles.donut}>
                      <Svg width={148} height={148} viewBox="0 0 148 148">
                        <Circle
                          cx={74}
                          cy={74}
                          r={54}
                          stroke="#e6eef6"
                          strokeWidth={16}
                          fill="none"
                        />
                        {total > 0 && (
                          <>
                            <Circle
                              cx={74}
                              cy={74}
                              r={54}
                              stroke="#38bdf8"
                              strokeWidth={16}
                              fill="none"
                            />
                            <Circle
                              cx={74}
                              cy={74}
                              r={54}
                              stroke="#087fba"
                              strokeWidth={16}
                              fill="none"
                              strokeDasharray={`${(circumference * tour) / total} ${circumference}`}
                            />
                          </>
                        )}
                      </Svg>
                      <View style={styles.donutCenter}>
                        <Text style={styles.donutTotal}>
                          {total.toLocaleString("vi-VN")}
                        </Text>
                        <Text style={styles.metricDescription}>hồ sơ</Text>
                      </View>
                    </View>
                    <View style={{ gap: 14 }}>
                      <Text style={styles.legendText}>
                        ● Tour · {total ? Math.round((tour * 100) / total) : 0}%
                      </Text>
                      <Text style={[styles.legendText, { color: "#0284c7" }]}>
                        ● Khách sạn ·{" "}
                        {total ? Math.round((hotel * 100) / total) : 0}%
                      </Text>
                    </View>
                  </View>
                </View>
              </View>
            );
          })()}
        <Text style={styles.metricDescription}>
          Tổng gồm hồ sơ cũ và mới; không phải doanh thu. Biểu đồ doanh thu theo kỳ cần API giao dịch riêng.
        </Text>
      </Card>
    </View>
  );
}

export default function Admin() {
  const { user } = useAuth();
  const { width } = useWindowDimensions();
  const compact = width < 1000;
  const [section, setSection] = useState("stats");
  const selected = sections.find((item) => item.key === section);

  return (
    <Screen title="Quản trị TravelAI" protected>
      {user?.role === "ADMIN" ? (
        <View style={[styles.layout, compact && styles.layoutCompact]}>
          <View style={[styles.sidebar, compact && styles.sidebarCompact]}>
            <View style={styles.brand}>
              <View style={styles.brandIcon}>
                <Ionicons name="airplane" size={22} color="#ffffff" />
              </View>
              <View style={{ flex: 1 }}>
                <Text style={styles.brandTitle}>Travel AI</Text>
                <Text style={styles.brandSubtitle}>
                  Editorial Operations Console
                </Text>
              </View>
            </View>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.replace("/")}
              style={styles.backButton}
            >
              <Ionicons name="arrow-back-outline" size={16} color="#075782" />
              <Text style={styles.refreshText}>Về trang người dùng</Text>
            </Pressable>
            <Text style={styles.menuTitle}>MENU QUẢN TRỊ</Text>
            {compact ? (
              <PinTabs
                tabs={sections.map((item) => ({
                  id: item.key,
                  label: item.label,
                  icon: item.icon,
                }))}
                value={section}
                onChange={setSection}
              />
            ) : (
              <View style={styles.menu}>
                {sections.map((item) => {
                  const active = section === item.key;
                  return (
                    <Pressable
                      key={item.key}
                      accessibilityRole="button"
                      accessibilityState={{ selected: active }}
                      onPress={() => setSection(item.key)}
                      style={[
                        styles.menuItem,
                        compact && styles.menuItemCompact,
                        active && styles.menuItemActive,
                      ]}
                    >
                      <View
                        style={[
                          styles.menuIcon,
                          active && styles.menuIconActive,
                        ]}
                      >
                        <Ionicons
                          name={item.icon}
                          size={18}
                          color={active ? "#ffffff" : "#52667a"}
                        />
                      </View>
                      <Text
                        style={[
                          styles.menuLabel,
                          active && styles.menuLabelActive,
                        ]}
                      >
                        {item.label}
                      </Text>
                      {!compact && active && (
                        <Ionicons
                          name="chevron-forward"
                          size={16}
                          color="#ffffff"
                        />
                      )}
                    </Pressable>
                  );
                })}
              </View>
            )}
          </View>

          <View style={[styles.main, compact && styles.mainCompact]}>
            <View style={styles.topbar}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={styles.topTitle}>{selected?.label}</Text>
                <Text style={styles.subtitle}>Bảng điều khiển quản trị</Text>
              </View>
              <View style={styles.profile}>
                <View style={{ alignItems: "flex-end" }}>
                  <Text style={styles.profileName}>
                    {user.name || "Quản trị viên"}
                  </Text>
                  <Text style={styles.profileRole}>Admin hệ thống</Text>
                </View>
                <View style={styles.avatar}>
                  <Text style={styles.avatarText}>
                    {(user.name || "A").slice(0, 1).toUpperCase()}
                  </Text>
                </View>
              </View>
            </View>
            <View style={styles.body}>
              {section === "stats" && <Stats onNavigate={setSection} />}
              {section === "users" && <AdminUsers />}
              {(section === "tours" ||
                section === "hotels" ||
                section === "places") && (
                <AdminCatalog key={section} kind={section} />
              )}
              {section === "posts" && <AdminPosts />}
              {section === "bookings" && <AdminBookings />}
              {section === "policies" && <AdminPolicies />}
              {section === "calendar" && <AdminCalendar />}
              {section === "bank" && <AdminBank />}
              {section === "marketplace" && <AdminMarketplace />}
              {section === "monetization" && <AdminMonetization />}
              {section === "settings" && <AdminSettings />}
            </View>
          </View>
        </View>
      ) : (
        <Text style={ui.error}>Cần quyền ADMIN.</Text>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  layout: { flexDirection: "row", alignItems: "flex-start", gap: 20 },
  layoutCompact: { flexDirection: "column" },
  sidebar: {
    width: 260,
    backgroundColor: "#ffffff",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#dde7f0",
    padding: 16,
    gap: 14,
  },
  sidebarCompact: { width: "100%" },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    paddingBottom: 14,
    borderBottomWidth: 1,
    borderBottomColor: "#dde7f0",
  },
  brandIcon: {
    width: 44,
    height: 44,
    borderRadius: 12,
    backgroundColor: "#087fba",
    alignItems: "center",
    justifyContent: "center",
  },
  brandTitle: { fontSize: 18, fontWeight: "800", color: "#103c5b" },
  brandSubtitle: { color: "#52667a", fontSize: 11, marginTop: 2 },
  menuTitle: {
    color: "#52667a",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 0.9,
  },
  menu: { gap: 4 },
  menuCompact: { flexDirection: "row", flexWrap: "wrap", gap: 7 },
  menuItem: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 10,
    borderRadius: 12,
  },
  menuItemCompact: { flexGrow: 1, flexBasis: 150 },
  menuItemActive: { backgroundColor: "#103c5b" },
  menuIcon: {
    width: 34,
    height: 34,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f1f5f9",
    borderRadius: 10,
  },
  menuIconActive: { backgroundColor: "rgba(255,255,255,0.18)" },
  menuLabel: { flex: 1, color: "#334155", fontSize: 13, fontWeight: "700" },
  menuLabelActive: { color: "#ffffff" },
  main: {
    flex: 1,
    minWidth: 0,
    backgroundColor: "#f8fafc",
    borderRadius: 14,
    borderWidth: 1,
    borderColor: "#dde7f0",
    overflow: "hidden",
  },
  mainCompact: { width: "100%" },
  backButton: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingVertical: 8,
    paddingHorizontal: 10,
    borderRadius: 10,
    backgroundColor: "#f0f8fd",
    borderWidth: 1,
    borderColor: "#d4e7f5",
  },
  refreshButton: {
    flexDirection: "row",
    alignItems: "center",
    alignSelf: "flex-start",
    gap: 6,
    paddingVertical: 6,
    paddingHorizontal: 12,
    borderRadius: 10,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dde7f0",
  },
  refreshText: { color: "#075782", fontSize: 13, fontWeight: "700" },
  topbar: {
    backgroundColor: "#ffffff",
    borderBottomWidth: 1,
    borderBottomColor: "#dde7f0",
    padding: 20,
    gap: 12,
    flexDirection: "row",
    alignItems: "center",
    flexWrap: "wrap",
  },
  topTitle: { fontSize: 22, fontWeight: "800", color: "#103c5b" },
  profile: { flexDirection: "row", alignItems: "center", gap: 10 },
  profileName: { color: "#103c5b", fontSize: 13, fontWeight: "700" },
  profileRole: { color: "#52667a", fontSize: 11 },
  avatar: {
    width: 40,
    height: 40,
    borderRadius: 12,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#087fba",
  },
  avatarText: { color: "#ffffff", fontWeight: "800" },
  chartColumns: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 32,
    paddingVertical: 16,
  },
  chartBars: { flexGrow: 1, flexBasis: 240, gap: 16 },
  donutArea: { flexGrow: 1, flexBasis: 240, gap: 12 },
  donutRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 18,
    flexWrap: "wrap",
  },
  donut: {
    width: 148,
    height: 148,
    alignItems: "center",
    justifyContent: "center",
  },
  donutCenter: { position: "absolute", alignItems: "center" },
  donutTotal: {
    color: "#103c5b",
    fontSize: 26,
    fontWeight: "800",
    fontVariant: ["tabular-nums"],
  },
  legendText: {
    color: "#075782",
    fontWeight: "700",
    fontSize: 13,
    fontVariant: ["tabular-nums"],
  },
  chartRow: { gap: 7 },
  chartLegend: { flexDirection: "row", justifyContent: "space-between" },
  chartValue: {
    fontWeight: "700",
    color: "#103c5b",
    fontVariant: ["tabular-nums"],
  },
  chartTrack: {
    height: 12,
    backgroundColor: "#e6eef6",
    borderRadius: 6,
    overflow: "hidden",
  },
  eyebrow: {
    fontSize: 11,
    color: "#087fba",
    fontWeight: "800",
    letterSpacing: 1.3,
    marginBottom: 6,
  },
  body: { padding: 20, gap: 16 },
  overview: { gap: 18 },
  heading: {
    fontSize: 24,
    fontWeight: "800",
    color: "#103c5b",
    letterSpacing: -0.4,
  },
  subtitle: {
    fontSize: 13,
    color: "#52667a",
    lineHeight: 20,
    marginTop: 4,
  },
  metrics: { flexDirection: "row", flexWrap: "wrap", gap: 12 },
  metric: {
    flexGrow: 1,
    flexBasis: 190,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 14,
    padding: 18,
    gap: 12,
  },
  metricTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  metricLabel: {
    color: "#52667a",
    fontWeight: "600",
    fontSize: 13,
    flexShrink: 1,
  },
  metricIcon: {
    width: 40,
    height: 40,
    borderRadius: 12,
    backgroundColor: "#e6f4fb",
    alignItems: "center",
    justifyContent: "center",
  },
  metricValue: {
    color: "#103c5b",
    fontSize: 28,
    fontWeight: "800",
    fontVariant: ["tabular-nums"],
  },
  metricDescription: { color: "#52667a", fontSize: 12, lineHeight: 19 },
  sectionHead: { flexDirection: "row", alignItems: "center", gap: 12 },
  sectionTitle: { color: "#103c5b", fontSize: 17, fontWeight: "700" },
});
