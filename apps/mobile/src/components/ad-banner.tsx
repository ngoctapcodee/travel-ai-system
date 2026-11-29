import { Image } from "expo-image";
import { router, type Href } from "expo-router";
import { useEffect, useRef } from "react";
import { Linking, Pressable, StyleSheet, Text, View } from "react-native";
import { useAuth } from "@/context/auth";
import { useResource } from "@/hooks/use-resource";
import { api } from "@/services/api";
import {
  formatAdLabel,
  shouldRenderAdPlacement,
  type AdBannerView,
  type AdPlacementResponse,
} from "@/services/marketplace";

export function AdBanner({ placement }: { placement: "HOME_TOP" | "TOUR_LIST" }) {
  const { user } = useAuth();
  const resource = useResource<AdPlacementResponse>(
    `/marketplace/ads?placement=${placement}`,
    0,
    true,
  );
  const trackedRef = useRef<Set<number>>(new Set());

  useEffect(() => {
    resource.reload();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [user?.id]);

  const banner: AdBannerView | undefined = shouldRenderAdPlacement(resource.data)
    ? resource.data!.banners[0]
    : undefined;

  useEffect(() => {
    if (!banner || trackedRef.current.has(banner.id)) return;
    trackedRef.current.add(banner.id);
    void api("/marketplace/ads/events", {
      method: "POST",
      body: { bannerId: banner.id, eventType: "IMPRESSION", sessionId: placement },
    }).catch(() => {});
  }, [banner, placement]);

  if (!banner) return null;

  const handlePress = () => {
    void api("/marketplace/ads/events", {
      method: "POST",
      body: { bannerId: banner.id, eventType: "CLICK", sessionId: placement },
    }).catch(() => {});
    if (banner.targetUrl.startsWith("/")) {
      router.push(banner.targetUrl as Href);
    } else {
      void Linking.openURL(banner.targetUrl);
    }
  };

  return (
    <Pressable
      accessibilityRole="link"
      accessibilityLabel={`${formatAdLabel(banner.label)}: ${banner.title}`}
      onPress={handlePress}
      style={styles.card}
    >
      <Image source={{ uri: banner.imageUrl }} style={styles.image} contentFit="cover" />
      <View style={styles.content}>
        <View style={styles.topRow}>
          <View style={styles.badge}>
            <Text style={styles.badgeText}>{formatAdLabel(banner.label)}</Text>
          </View>
          <Text style={styles.advertiser}>{banner.advertiser}</Text>
        </View>
        <Text style={styles.title} numberOfLines={2}>{banner.title}</Text>
        {!!banner.subtitle && (
          <Text style={styles.subtitle} numberOfLines={2}>{banner.subtitle}</Text>
        )}
        <Text style={styles.upsell}>Nâng cấp Premium để ẩn quảng cáo</Text>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    backgroundColor: "#f8fafc",
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#cbd5e1",
    padding: 12,
    marginVertical: 8,
  },
  image: {
    width: 88,
    height: 88,
    borderRadius: 12,
    backgroundColor: "#e2e8f0",
  },
  content: { flex: 1, gap: 4 },
  topRow: { flexDirection: "row", alignItems: "center", gap: 8 },
  badge: {
    backgroundColor: "#fef3c7",
    borderColor: "#f59e0b",
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 999,
  },
  badgeText: { color: "#92400e", fontSize: 11, fontWeight: "700" },
  advertiser: { color: "#64748b", fontSize: 11, fontWeight: "600" },
  title: { color: "#0f172a", fontSize: 14, fontWeight: "700" },
  subtitle: { color: "#475569", fontSize: 12 },
  upsell: { color: "#087fba", fontSize: 11, fontWeight: "600", marginTop: 2 },
});
