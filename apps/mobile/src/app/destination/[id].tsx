import { LandmarkPoc } from "@/components/landmark-poc";
import { ImageCredit } from "@/components/image-credit";
import { landmarkImage } from "@/services/landmark-media";
import { HydrationSafeIonicon as Ionicons } from "@/components/hydration-safe-icon";
import { Image } from "expo-image";
import { router, useLocalSearchParams, type Href } from "expo-router";
import { useEffect, useMemo, useState } from "react";
import * as Linking from "expo-linking";
import {
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import { MapsLink } from "@/components/maps-link";
import { MotionEntry } from "@/components/motion-entry";
import { SponsoredStrip } from "@/components/sponsored-strip";
import { VipConcierge } from "@/components/vip-concierge";
import { Card, ErrorText, Nav, Screen, ui } from "@/components/ui";
import { useResource } from "@/hooks/use-resource";
import { useHydrated } from "@/hooks/use-hydrated";
import type { CatalogItem, Place } from "@/services/types";
import { recognitionApiUrl } from "@/services/recognition";
import {
  LOCAL_CULTURE_STORIES,
  TASTE_OF_VIETNAM_REGIONS,
} from "@/services/vietnam-culture-food";

function normalize(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

export default function Destination() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { width } = useWindowDimensions();
  const hydrated = useHydrated();
  const compact = !hydrated || width < 780;

  const place = useResource<Place>(`/places/${encodeURIComponent(id)}`);
  const related = useResource<{
    province: string | null;
    tours: CatalogItem[];
    hotels: CatalogItem[];
  }>(`/places/${encodeURIComponent(id)}/services`);
  const name = place.data?.name?.trim();
  const [articleState, setArticle] = useState<{
    query: string;
    title: string;
    description: string;
    url: string;
  } | null>(null);
  const article = articleState?.query === name ? articleState : null;

  useEffect(() => {
    if (!name) return;
    const controller = new AbortController();
    fetch(
      `${recognitionApiUrl()}/places/summary?name=${encodeURIComponent(name)}`,
      { signal: controller.signal },
    )
      .then((response) => (response.ok ? response.json() : null))
      .then((data) => {
        if (
          !controller.signal.aborted &&
          data?.found &&
          typeof data.url === "string" &&
          data.url.startsWith("https://vi.wikipedia.org/")
        )
          setArticle({ ...data, query: name });
      })
      .catch(() => {});
    return () => controller.abort();
  }, [name]);

  const matchedRegion = useMemo(() => {
    const haystack = normalize(
      `${name || ""} ${related.data?.province || ""} ${place.data?.description || ""}`,
    );
    if (!haystack.trim()) return null;
    return (
      TASTE_OF_VIETNAM_REGIONS.find(
        (r) =>
          haystack.includes(normalize(r.name)) ||
          r.nearbyLandmarks.some((lm) => haystack.includes(normalize(lm))),
      ) || null
    );
  }, [name, related.data?.province, place.data?.description]);

  const matchedCulture = useMemo(() => {
    const haystack = normalize(
      `${name || ""} ${related.data?.province || ""}`,
    );
    if (!haystack.trim()) return null;
    return (
      LOCAL_CULTURE_STORIES.find((c) =>
        haystack.includes(normalize(c.region.split("·")[0].trim())),
      ) || null
    );
  }, [name, related.data?.province]);

  const relatedTours = related.data?.tours?.slice(0, 4);
  const relatedHotels = related.data?.hotels?.slice(0, 4);

  const openAiPlan = () => {
    if (!name) return;
    router.push({
      pathname: "/ai-chat",
      params: {
        prompt: `Lập lịch trình khám phá ${name}${related.data?.province ? ` (${related.data.province})` : ""}, gồm trải nghiệm nổi bật, văn hóa địa phương và món ăn nên thử.`,
      },
    } as unknown as Href);
  };

  return (
    <Screen
      title={name || "Điểm đến"}
      eyebrow={
        related.data?.province
          ? `CHUYÊN TRANG ĐIỂM ĐẾN · ${related.data.province.toUpperCase()}`
          : "CHUYÊN TRANG ĐIỂM ĐẾN · TRAVELAI"
      }
    >
      <ErrorText message={place.error || related.error} />

      {/* 1. IMMERSIVE EDITORIAL HERO */}
      {!!place.data?.imageUrl && (
        <MotionEntry kind="hero">
          <View style={s.heroWrap}>
            <View style={[s.heroPhoto, compact && s.heroPhotoCompact]}>
              <Image
                source={landmarkImage(place.data)}
                contentFit="cover"
                transition={360}
                style={StyleSheet.absoluteFill}
              />
              <View style={s.heroScrim}>
                <Text style={s.heroEyebrow}>
                  {related.data?.province
                    ? `${related.data.province.toUpperCase()} · VIỆT NAM`
                    : "ĐIỂM ĐẾN VIỆT NAM · TRAVELAI"}
                </Text>
                <Text style={[s.heroTitle, compact && s.heroTitleCompact]}>
                  {name}
                </Text>
                {!!place.data.description && (
                  <Text style={s.heroSubtitle} numberOfLines={2}>
                    {place.data.description}
                  </Text>
                )}
              </View>
            </View>
            <View style={s.heroBar}>
              <View style={{ flex: 1, minWidth: 200 }}>
                <ImageCredit place={place.data} />
              </View>
              <View style={ui.row}>
                {!!name && <MapsLink destination={name} />}
                {!!name && (
                  <Pressable
                    accessibilityRole="button"
                    onPress={openAiPlan}
                    style={s.aiCta}
                  >
                    <Ionicons name="sparkles-outline" size={16} color="#ffffff" />
                    <Text style={s.aiCtaText}>Lập lịch trình AI</Text>
                  </Pressable>
                )}
              </View>
            </View>
          </View>
        </MotionEntry>
      )}

      {id === "14" && (
        <LandmarkPoc poster={place.data?.imageUrl || undefined} />
      )}

      {/* 2. INTRODUCTION & STORY */}
      {place.data && (
        <Card section="destination-info">
          <View style={s.chapterHead}>
            <Text style={s.sectionEyebrow}>01 · GIỚI THIỆU & CÂU CHUYỆN</Text>
            <Text style={ui.heading}>Khám phá {name}</Text>
          </View>
          <View style={ui.divider} />
          <Text style={ui.text}>
            {place.data.description ||
              "Thông tin chi tiết về điểm đến đang được cập nhật."}
          </Text>
          {!!article && (
            <View style={s.wikiBox}>
              <Text style={s.wikiLabel}>TƯ LIỆU LỊCH SỬ & ĐỊA LÝ</Text>
              <Text style={ui.text}>{article.description}</Text>
              <Text
                accessibilityRole="link"
                onPress={() => void Linking.openURL(article.url)}
                style={ui.link}
              >
                Đọc nguồn Wikipedia →
              </Text>
            </View>
          )}
        </Card>
      )}

      {/* 3. LOCAL CULTURE & FOOD CONTEXT */}
      {(matchedCulture || matchedRegion) && (
        <Card section="destination-culture-food">
          <View style={s.chapterHead}>
            <Text style={s.sectionEyebrow}>
              02 · VĂN HÓA & ẨM THỰC VÙNG{" "}
              {matchedRegion?.name?.toUpperCase() || ""}
            </Text>
            {matchedCulture && <Text style={ui.heading}>{matchedCulture.title}</Text>}
          </View>
          <View style={ui.divider} />
          {matchedCulture && (
            <View style={[s.splitRow, compact && s.splitRowCompact]}>
              <View style={[s.thumbWrap, compact && s.thumbWrapCompact]}>
                <Image
                  source={{ uri: matchedCulture.imageUrl }}
                  contentFit="cover"
                  style={StyleSheet.absoluteFill}
                />
              </View>
              <View style={{ flex: 1, gap: 8 }}>
                <Text style={ui.text}>{matchedCulture.summary}</Text>
              </View>
            </View>
          )}
          {matchedRegion && (
            <View style={s.dishGrid}>
              {matchedRegion.dishes.slice(0, 3).map((dish) => (
                <View key={dish.id} style={[s.dishMini, compact && s.dishMiniCompact]}>
                  <View style={s.dishMiniImg}>
                    <Image
                      source={{ uri: dish.imageUrl }}
                      contentFit="cover"
                      style={StyleSheet.absoluteFill}
                    />
                  </View>
                  <View style={{ padding: 14, gap: 4 }}>
                    <Text style={s.dishMiniTitle}>{dish.name}</Text>
                    <Text style={s.dishMiniSub} numberOfLines={2}>
                      {dish.tagline}
                    </Text>
                  </View>
                </View>
              ))}
            </View>
          )}
        </Card>
      )}

      {/* 4. PLAN & BOOKING */}
      <Card section="destination-plan">
        <View style={s.chapterHead}>
          <Text style={s.sectionEyebrow}>03 · ĐẶT DỊCH VỤ & TRẢI NGHIỆM</Text>
          <Text style={ui.heading}>Lên kế hoạch cho chuyến đi</Text>
        </View>
        <View style={ui.divider} />
        <Text style={ui.text}>
          Khám phá các tour du lịch và nơi lưu trú đang mở đặt chỗ trên hệ
          thống TravelAI.
        </Text>
        <View style={ui.row}>
          <Nav href="/booking/tours">Khám phá tour →</Nav>
          <Nav href="/booking/hotels">Tìm khách sạn →</Nav>
        </View>
      </Card>
      {!!(place.data?.province || related.data?.province) && (
        <VipConcierge defaultProvince={(place.data?.province || related.data?.province)!} />
      )}
      {!!related.data?.province && (
        <SponsoredStrip
          placement="DESTINATION"
          province={related.data.province}
          title={`Đề xuất tài trợ tại ${related.data.province}`}
        />
      )}
      {related.data &&
        relatedTours?.length === 0 &&
        relatedHotels?.length === 0 && (
          <Text style={ui.muted}>
            Chưa có tour hoặc khách sạn phù hợp trong danh mục của tỉnh này.
          </Text>
        )}
      {!!relatedTours?.length && (
        <Card section="destination-tours">
          <Text style={s.sectionEyebrow}>
            TOUR TẠI {related.data?.province?.toUpperCase()}
          </Text>
          <Text style={ui.heading}>Hành trình gợi ý</Text>
          <View style={s.serviceList}>
            {relatedTours.map((item) => (
              <View key={item.id} style={s.serviceRow}>
                <Nav
                  href={{
                    pathname: "/booking/tours/[id]",
                    params: { id: item.id },
                  }}
                >
                  {item.name} →
                </Nav>
                {item.location ? (
                  <Text style={s.serviceMeta}>{item.location}</Text>
                ) : null}
              </View>
            ))}
          </View>
        </Card>
      )}

      {!!relatedHotels?.length && (
        <Card section="destination-hotels">
          <Text style={s.sectionEyebrow}>
            LƯU TRÚ TẠI {related.data?.province?.toUpperCase()}
          </Text>
          <Text style={ui.heading}>Khách sạn gợi ý</Text>
          <View style={s.serviceList}>
            {relatedHotels.map((item) => (
              <View key={item.id} style={s.serviceRow}>
                <Nav
                  href={{
                    pathname: "/booking/hotels/[id]",
                    params: { id: item.id },
                  }}
                >
                  {item.name} →
                </Nav>
                {item.location ? (
                  <Text style={s.serviceMeta}>{item.location}</Text>
                ) : null}
              </View>
            ))}
          </View>
        </Card>
      )}
    </Screen>
  );
}

const s = StyleSheet.create({
  heroWrap: { gap: 14 },
  heroPhoto: {
    width: "100%",
    height: 480,
    borderRadius: 14,
    overflow: "hidden",
    backgroundColor: "#081a2b",
    position: "relative",
  },
  heroPhotoCompact: { height: 290 },
  heroScrim: {
    position: "absolute",
    left: 0,
    right: 0,
    bottom: 0,
    padding: 28,
    gap: 8,
    backgroundColor: "rgba(8, 26, 43, 0.72)",
  },
  heroEyebrow: {
    color: "#bae6fd",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.6,
  },
  heroTitle: {
    color: "#ffffff",
    fontSize: 38,
    lineHeight: 45,
    fontWeight: "800",
    letterSpacing: -0.9,
  },
  heroTitleCompact: { fontSize: 26, lineHeight: 33 },
  heroSubtitle: {
    color: "#e2f0fa",
    fontSize: 15,
    lineHeight: 23,
    maxWidth: 680,
  },
  heroBar: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
    paddingVertical: 10,
    paddingHorizontal: 16,
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 12,
  },
  aiCta: {
    minHeight: 44,
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    backgroundColor: "#087fba",
    paddingHorizontal: 18,
    paddingVertical: 11,
    borderRadius: 12,
  },
  aiCtaText: { color: "#ffffff", fontSize: 13, fontWeight: "700" },
  chapterHead: { gap: 6 },
  sectionEyebrow: {
    color: "#087fba",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  wikiBox: {
    marginTop: 6,
    paddingLeft: 16,
    paddingVertical: 12,
    paddingRight: 12,
    borderLeftWidth: 3,
    borderLeftColor: "#087fba",
    backgroundColor: "#f7fafc",
    borderRadius: 8,
    gap: 6,
  },
  wikiLabel: {
    color: "#52667a",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.2,
  },
  splitRow: { flexDirection: "row", gap: 22, alignItems: "center" },
  splitRowCompact: { flexDirection: "column", alignItems: "stretch" },
  thumbWrap: {
    width: 240,
    height: 165,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#e8f1f8",
  },
  thumbWrapCompact: { width: "100%", height: 190 },
  dishGrid: { flexDirection: "row", flexWrap: "wrap", gap: 14, marginTop: 6 },
  dishMini: {
    width: "31%",
    minWidth: 200,
    flexGrow: 1,
    borderRadius: 12,
    overflow: "hidden",
    borderWidth: 1,
    borderColor: "#dde7f0",
    backgroundColor: "#f7fafc",
  },
  dishMiniCompact: { width: "100%", minWidth: 0 },
  dishMiniImg: { height: 130, width: "100%", backgroundColor: "#e2edf5" },
  dishMiniTitle: { color: "#103c5b", fontSize: 15, fontWeight: "700" },
  dishMiniSub: { color: "#52667a", fontSize: 12, lineHeight: 18 },
  serviceList: { gap: 6 },
  serviceRow: {
    borderTopWidth: 1,
    borderTopColor: "#edf3f8",
    paddingTop: 8,
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  serviceMeta: {
    fontSize: 13,
    color: "#52667a",
  },
});
