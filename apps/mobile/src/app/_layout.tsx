import { HoverFeedback } from "@/components/hover-feedback";
import { MotionIcon } from "@/components/motion-icon";
import { DepthStage } from "@/components/depth-stage";
import {
  scrollToHomepageSection,
  useHeroOverlayActive,
} from "@/hero-journey/hero-nav-state";
import { Image } from "expo-image";
import { useHydrated } from "@/hooks/use-hydrated";
import { useCompactNavigation } from "@/hooks/use-compact-navigation";
import { primaryTabs } from "@/navigation/tabs";
import { HydrationSafeIonicon as Ionicons } from "@/components/hydration-safe-icon";
import {
  DefaultTheme,
  ThemeProvider,
  Link,
  Stack,
  router,
  usePathname,
  useSegments,
  type Href,
} from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useState } from "react";
import {
  Platform,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from "react-native-safe-area-context";
import { AuthProvider, useAuth } from "@/context/auth";
import { MembershipProvider, useMembership } from "@/context/membership";
import { Support } from "@/components/support";
import { Nav, ui } from "@/components/ui";
import { useRealtime } from "@/hooks/use-realtime";
import { useResource } from "@/hooks/use-resource";
import { TIER_PALETTES, headerProfileLabel } from "@/services/monetization-helpers";
import type { Settings } from "@/services/types";

const navigation = primaryTabs.map((tab) => ({
  title: tab.label,
  href: tab.route,
}));

function NotificationBell({ light = false }: { light?: boolean }) {
  const { user } = useAuth();
  const unread = useResource<{ count: number }>(
    user ? `/notifications/unread/${user.id}` : null,
    5000,
  );
  const adminUnread = useResource<{ count: number }>(
    user?.role === "ADMIN" ? "/notifications/unread/0" : null,
    5000,
  );
  const count = (unread.data?.count || 0) + (adminUnread.data?.count || 0);
  useRealtime(() => {
    unread.reload();
    adminUnread.reload();
  });
  const BellIcon = (
    <Ionicons
      name="notifications-outline"
      size={21}
      color={light ? "#FFF6E6" : "#103c5b"}
    />
  );
  return (
    <Link href="/notifications" asChild>
      <Pressable
        accessibilityRole="link"
        accessibilityLabel={`Thông báo, ${count} chưa đọc`}
        style={styles.iconButton}
      >
        {BellIcon}
        {count > 0 && (
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{count > 99 ? "99+" : count}</Text>
          </View>
        )}
      </Pressable>
    </Link>
  );
}

function AppShell() {
  const { user } = useAuth();
  const membership = useMembership();
  const [upgradeHoveredPath, setUpgradeHoveredPath] = useState<string | null>(null);
  const [profileHoveredPath, setProfileHoveredPath] = useState<string | null>(null);
  const insets = useSafeAreaInsets();
  const pathname = usePathname();
  const upgradeHovered = upgradeHoveredPath === pathname;
  const profileHovered = profileHoveredPath === pathname;
  const { width } = useWindowDimensions();
  const settings = useResource<Settings>("/system-settings", 30_000);
  const maintenance =
    settings.data?.maintenanceMode &&
    user?.role !== "ADMIN" &&
    pathname !== "/login";
  const compact = useCompactNavigation();
  // Raw window width must not add brand markup before SSR hydration completes.
  const hydrated = useHydrated();
  const segments = useSegments();
  const insideTabs = segments[0] === "(tabs)";
  const heroOverlayActive = useHeroOverlayActive();
  const onHomepageWeb = Platform.OS === "web" && pathname === "/";
  const heroNav = hydrated && onHomepageWeb && heroOverlayActive;
  return (
    <View
      style={{
        flex: 1,
        backgroundColor: "#f7fafc",
        paddingTop: insets.top,
        paddingBottom: insideTabs ? 0 : insets.bottom,
      }}
    >
      <HoverFeedback />
      <StatusBar style={heroNav ? "light" : "dark"} />
      <View
        {...(Platform.OS === "web"
          ? { dataSet: { heroNav: heroNav ? "true" : "false" } }
          : {})}
        style={[
          styles.header,
          onHomepageWeb && {
            position: "absolute",
            top: insets.top,
            left: 0,
            right: 0,
          },
          heroNav && styles.headerOverHero,
        ]}
      >
        <View
          style={[
            styles.headerInner,
            hydrated && width < 600 && { paddingHorizontal: 16 },
          ]}
        >
          <View style={styles.headerTop}>
            {!insideTabs && (
              <Pressable
                accessibilityRole="button"
                accessibilityLabel="Quay lại"
                style={styles.backButton}
                onPress={() =>
                  router.canGoBack() ? router.back() : router.replace("/")
                }
              >
                <Ionicons name="arrow-back" size={20} color="#075782" />
              </Pressable>
            )}
            <Link href="/" dismissTo asChild>
              <Pressable
                accessibilityRole="link"
                accessibilityLabel="TravelAI, trang chủ"
                onPress={(e) => {
                  if (pathname === "/" && scrollToHomepageSection("top")) {
                    e.preventDefault();
                  }
                }}
                style={styles.brand}
              >
                <View
                  style={[
                    styles.brandMark,
                    heroNav && styles.brandMarkOverHero,
                  ]}
                >
                  <Ionicons
                    name="compass"
                    size={20}
                    color={heroNav ? "#1B1510" : "#ffffff"}
                  />
                </View>
                {(!compact || (hydrated && width >= 420)) && (
                  <View style={styles.brandTextWrap}>
                    <Text
                      style={[
                        styles.brandName,
                        heroNav && styles.brandNameOverHero,
                      ]}
                    >
                      Travel
                      <Text
                        style={[
                          styles.brandAccent,
                          heroNav && styles.brandAccentOverHero,
                        ]}
                      >
                        AI
                      </Text>
                    </Text>
                  </View>
                )}
              </Pressable>
            </Link>
            {!compact && (
              <View style={styles.navRow}>
                {navigation.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      href={item.href}
                      key={item.href}
                      dismissTo={item.href === "/"}
                      asChild
                    >
                      <Pressable
                        accessibilityRole="link"
                        onPress={(e) => {
                          if (
                            item.href === "/" &&
                            pathname === "/" &&
                            scrollToHomepageSection("top")
                          ) {
                            e.preventDefault();
                          }
                        }}
                        style={StyleSheet.flatten([
                          styles.navItem,
                          active && styles.navActive,
                          heroNav && active && styles.navActiveOverHero,
                        ])}
                      >
                        <Text
                          style={[
                            styles.navText,
                            active && styles.navTextActive,
                            heroNav && styles.navTextOverHero,
                            heroNav && active && styles.navTextActiveOverHero,
                          ]}
                        >
                          {item.title}
                        </Text>
                      </Pressable>
                    </Link>
                  );
                })}
                {onHomepageWeb && (
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => scrollToHomepageSection("hj-main-content")}
                    style={styles.navItem}
                  >
                    <Text
                      style={[
                        styles.navText,
                        heroNav && styles.navTextOverHero,
                      ]}
                    >
                      Dịch vụ
                    </Text>
                  </Pressable>
                )}
                {user && (
                  <Link href={"/subscriptions" as Href} asChild>
                    <Pressable
                      accessibilityRole="link"
                      onHoverIn={() => setUpgradeHoveredPath(pathname)}
                      onHoverOut={() => setUpgradeHoveredPath(null)}
                      onFocus={() => setUpgradeHoveredPath(pathname)}
                      onBlur={() => setUpgradeHoveredPath(null)}
                      style={StyleSheet.flatten([
                        styles.navItem,
                        pathname === "/subscriptions" && styles.navActive,
                        !heroNav &&
                          upgradeHovered &&
                          (membership.isPremium && !membership.isVip
                            ? styles.navPlusHover
                            : styles.navVipHover),
                      ])}
                    >
                      <Text
                        style={[
                          styles.navText,
                          pathname === "/subscriptions" && styles.navTextActive,
                          heroNav && styles.navTextOverHero,
                          !heroNav &&
                            upgradeHovered &&
                            (membership.isPremium && !membership.isVip
                              ? styles.navPlusHoverText
                              : styles.navVipHoverText),
                        ]}
                      >
                        {membership.isPremium ? "VIP Lounge" : "Nâng cấp VIP"}
                      </Text>
                    </Pressable>
                  </Link>
                )}
                {user && (
                  <Link href="/settings" asChild>
                    <Pressable
                      style={StyleSheet.flatten([
                        styles.navItem,
                        pathname === "/settings" && styles.navActive,
                      ])}
                    >
                      <Text
                        style={[
                          styles.navText,
                          pathname === "/settings" && styles.navTextActive,
                          heroNav && styles.navTextOverHero,
                        ]}
                      >
                        Cài đặt
                      </Text>
                    </Pressable>
                  </Link>
                )}
                {user?.role === "ADMIN" && (
                  <Link href="/admin" asChild>
                    <Pressable
                      style={StyleSheet.flatten([
                        styles.navItem,
                        pathname === "/admin" && styles.navActive,
                      ])}
                    >
                      <Text
                        style={[
                          styles.navText,
                          pathname === "/admin" && styles.navTextActive,
                          heroNav && styles.navTextOverHero,
                        ]}
                      >
                        Quản trị
                      </Text>
                    </Pressable>
                  </Link>
                )}
              </View>
            )}
            <View style={styles.headerActions}>
              {user && (
                <Link href="/messages" asChild>
                  <Pressable
                    accessibilityRole="link"
                    accessibilityLabel="Tin nhắn"
                    style={styles.iconButton}
                  >
                    <Ionicons
                      name="chatbubble-ellipses-outline"
                      size={20}
                      color={heroNav ? "#FFF6E6" : "#103c5b"}
                    />
                  </Pressable>
                </Link>
              )}
              <NotificationBell light={heroNav} />
              {compact && <Support inline />}
              <Link href={user ? "/profile" : "/login"} asChild>
                <Pressable
                  accessibilityRole="link"
                  accessibilityLabel={
                    user
                      ? headerProfileLabel(true, membership.tier, membership.planName)
                      : "Đăng nhập"
                  }
                  onHoverIn={() => setProfileHoveredPath(pathname)}
                  onHoverOut={() => setProfileHoveredPath(null)}
                  onFocus={() => setProfileHoveredPath(pathname)}
                  onBlur={() => setProfileHoveredPath(null)}
                  style={StyleSheet.flatten([
                    styles.profileButton,
                    heroNav && styles.profileButtonOverHero,
                    !heroNav &&
                      profileHovered &&
                      membership.isPremium &&
                      (membership.isVip ? styles.profileButtonVip : styles.profileButtonPlus),
                  ])}
                >
                  {user?.avatar ? (
                    <Image
                      key={user.avatar}
                      source={{ uri: user.avatar }}
                      contentFit="cover"
                      style={[
                        { width: 26, height: 26, borderRadius: 13 },
                        profileHovered &&
                          membership.isPremium && {
                            borderWidth: 2,
                            borderColor: membership.isVip
                              ? TIER_PALETTES.VIP.heroBorder
                              : TIER_PALETTES.PLUS.heroBorder,
                          },
                      ]}
                      accessibilityLabel="Ảnh đại diện của bạn"
                    />
                  ) : (
                    <Ionicons
                      name={
                        membership.isVip
                          ? "diamond-outline"
                          : membership.isPremium
                            ? "star-outline"
                            : "person-outline"
                      }
                      size={18}
                      color={
                        heroNav
                          ? membership.isVip
                            ? "#F2B863"
                            : "#FFF6E6"
                          : profileHovered && membership.isPremium
                            ? membership.isVip
                              ? TIER_PALETTES.VIP.badgeText
                              : TIER_PALETTES.PLUS.heroTitle
                            : "#075782"
                      }
                    />
                  )}
                  {!compact && (
                    <Text
                      style={[
                        styles.profileText,
                        heroNav && styles.profileTextOverHero,
                        !heroNav &&
                          profileHovered &&
                          membership.isPremium &&
                          (membership.isVip ? styles.profileTextVip : styles.profileTextPlus),
                      ]}
                    >
                      {headerProfileLabel(Boolean(user), membership.tier, membership.planName)}
                    </Text>
                  )}
                </Pressable>
              </Link>
            </View>
          </View>
        </View>
      </View>
      {maintenance ? (
        <View style={ui.content}>
          <Text style={ui.title}>Hệ thống đang bảo trì</Text>
          <Text style={ui.text}>Vui lòng quay lại sau.</Text>
          <Nav href="/login">Đăng nhập quản trị</Nav>
        </View>
      ) : (
        <DepthStage>
          <ThemeProvider
            value={{
              ...DefaultTheme,
              colors: { ...DefaultTheme.colors, background: "transparent" },
            }}
          >
            <Stack
              screenOptions={{
                headerShown: false,
                contentStyle: { backgroundColor: "transparent" },
              }}
            >
              <Stack.Screen name="(tabs)" />
            </Stack>
          </ThemeProvider>
        </DepthStage>
      )}
      {!maintenance && !compact && <Support />}
      {!maintenance && !compact && pathname !== "/ai-chat" && (
        <Link href={"/ai-chat" as Href} asChild>
          <Pressable
            accessibilityRole="link"
            accessibilityLabel="Mở trợ lý du lịch AI"
            style={styles.aiButton}
          >
            <MotionIcon name="sparkles" color="#ffffff" size={24} />
          </Pressable>
        </Link>
      )}
    </View>
  );
}

export default function RootLayout() {
  return (
    <SafeAreaProvider>
      <AuthProvider>
        <MembershipProvider>
          <AppShell />
        </MembershipProvider>
      </AuthProvider>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  header: {
    backgroundColor: "rgba(255, 255, 255, 0.98)",
    borderBottomWidth: 1,
    borderBottomColor: "#dde7f0",
    zIndex: 50,
  },
  headerOverHero: {
    backgroundColor: "rgba(18, 13, 9, 0.28)",
    borderBottomColor: "rgba(255, 246, 230, 0.16)",
  },
  headerInner: {
    width: "100%",
    maxWidth: 1440,
    alignSelf: "center",
    paddingHorizontal: 28,
  },
  headerTop: {
    minHeight: 72,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 16,
  },
  backButton: {
    width: 40,
    height: 40,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: "#dde7f0",
    backgroundColor: "#f7fafc",
    alignItems: "center",
    justifyContent: "center",
  },
  brand: { flexDirection: "row", alignItems: "center", gap: 10 },
  brandMark: {
    width: 36,
    height: 36,
    borderRadius: 10,
    backgroundColor: "#103c5b",
    alignItems: "center",
    justifyContent: "center",
  },
  brandMarkOverHero: {
    backgroundColor: "#F2B863",
  },
  brandTextWrap: { justifyContent: "center" },
  brandName: {
    fontSize: 21,
    fontWeight: "800",
    letterSpacing: -0.6,
    color: "#103c5b",
  },
  brandNameOverHero: {
    color: "#FFF6E6",
  },
  brandAccent: { color: "#087fba" },
  brandAccentOverHero: { color: "#F2B863" },
  navRow: {
    flex: 1,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 6,
  },
  navItem: {
    paddingVertical: 10,
    paddingHorizontal: 14,
    borderRadius: 8,
    borderBottomWidth: 2,
    borderBottomColor: "transparent",
  },
  navActive: {
    backgroundColor: "transparent",
    borderBottomColor: "#087fba",
  },
  navActiveOverHero: {
    borderBottomColor: "#F2B863",
  },
  navText: {
    fontSize: 14,
    fontWeight: "600",
    color: "#52667a",
    letterSpacing: 0.1,
  },
  navTextOverHero: {
    color: "rgba(255, 246, 230, 0.85)",
  },
  navTextActive: { color: "#103c5b", fontWeight: "700" },
  navTextActiveOverHero: { color: "#FFF6E6", fontWeight: "700" },
  navPlusHover: {
    backgroundColor: TIER_PALETTES.PLUS.heroBg,
  },
  navPlusHoverText: { color: TIER_PALETTES.PLUS.heroTitle, fontWeight: "800" },
  navVipHover: {
    backgroundColor: TIER_PALETTES.VIP.heroBg,
  },
  navVipHoverText: { color: TIER_PALETTES.VIP.badgeText, fontWeight: "800" },
  headerActions: { flexDirection: "row", alignItems: "center", gap: 8 },
  iconButton: {
    width: 42,
    height: 42,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "transparent",
  },
  profileButton: {
    minWidth: 42,
    height: 42,
    paddingHorizontal: 13,
    borderRadius: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    backgroundColor: "#f7fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
  },
  profileButtonOverHero: {
    backgroundColor: "rgba(255, 246, 230, 0.12)",
    borderColor: "rgba(255, 246, 230, 0.3)",
  },
  profileText: { color: "#075782", fontWeight: "700", fontSize: 13 },
  profileTextOverHero: { color: "#FFF6E6" },
  profileButtonPlus: {
    backgroundColor: TIER_PALETTES.PLUS.heroBg,
    borderWidth: 1.5,
    borderColor: TIER_PALETTES.PLUS.heroBorder,
  },
  profileTextPlus: { color: TIER_PALETTES.PLUS.heroTitle, fontWeight: "900" },
  profileButtonVip: {
    backgroundColor: TIER_PALETTES.VIP.heroBg,
    borderWidth: 1.5,
    borderColor: TIER_PALETTES.VIP.heroBorder,
  },
  profileTextVip: { color: TIER_PALETTES.VIP.badgeText, fontWeight: "900" },
  badge: {
    position: "absolute",
    right: 3,
    top: 3,
    minWidth: 18,
    height: 18,
    paddingHorizontal: 4,
    borderRadius: 9,
    backgroundColor: "#ef4444",
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 1.5,
    borderColor: "#ffffff",
  },
  badgeText: { color: "#ffffff", fontSize: 9, fontWeight: "800" },
  aiButton: {
    position: "absolute",
    right: 24,
    bottom: 24,
    width: 54,
    height: 54,
    borderRadius: 27,
    backgroundColor: "#087fba",
    borderWidth: 1,
    borderColor: "#38bdf8",
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#103c5b",
    shadowOpacity: 0.22,
    shadowRadius: 14,
    shadowOffset: { width: 0, height: 6 },
    elevation: 6,
  },
});
