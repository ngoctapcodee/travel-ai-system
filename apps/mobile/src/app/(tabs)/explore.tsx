import { MotionEntry } from "@/components/motion-entry";
import { SponsoredStrip } from "@/components/sponsored-strip";
import { landmarkImage } from "@/services/landmark-media";
import { Image } from "expo-image";
import { useState } from "react";
import { Link } from "expo-router";
import { Platform, StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { Card, ErrorText, SearchBar, Nav, Screen, ui } from "@/components/ui";
import { useResource } from "@/hooks/use-resource";
import { searchPlaces } from "@/services/place-search";
import { useHydrated } from "@/hooks/use-hydrated";
import type { Place } from "@/services/types";

export default function Explore() {
  const { width } = useWindowDimensions();
  const hydrated = useHydrated();
  const compact = !hydrated || width < 760;
  const places = useResource<Place[]>("/places", 0, true);
  const [query, setQuery] = useState("");
  const matches = query.trim()
    ? searchPlaces(places.data || [], query)
    : places.data || [];

  return (
    <Screen
      title="Khám phá Việt Nam"
      eyebrow="CẨM NANG ĐIỂM ĐẾN · TRAVELAI"
      subtitle="Tuyển tập những vùng đất giàu bản sắc, thiên nhiên kỳ vĩ và câu chuyện văn hóa khắp ba miền."
    >
      <Card section="explore-intro">
        <View style={[s.masthead, compact && s.mastheadCompact]}>
          <View style={s.mastheadLead}>
            <Text style={s.eyebrow}>ẤN PHẨM BIÊN TẬP · HÀNH TRÌNH BẢN ĐỊA</Text>
            <Text style={ui.heading}>Chọn hành trình của bạn</Text>
            <Text style={ui.muted}>
              Tra cứu điểm đến, đọc tư liệu địa phương và kết nối trực tiếp tới
              các tour hoặc nơi lưu trú đang mở đặt chỗ.
            </Text>
          </View>
          <View style={[s.mastheadNav, compact && s.mastheadNavCompact]}>
            <Text style={s.navCaption}>CHUYÊN MỤC LIÊN QUAN</Text>
            <View style={ui.row}>
              <Nav href="/booking/tours">Khám phá tour</Nav>
              <Nav href="/booking/hotels">Tìm khách sạn</Nav>
              <Nav href="/subscriptions">Gói VIP & Quảng cáo</Nav>
              <Nav href="/ai-chat">Trợ lý du lịch AI</Nav>
              <Nav href="/policy">Chính sách</Nav>
            </View>
          </View>
        </View>
      </Card>

      <SponsoredStrip placement="EXPLORE" title="Dịch vụ nổi bật được tài trợ" />

      <SearchBar
        loading={places.loading}
        label="Tìm điểm đến"
        value={query}
        onChangeText={setQuery}
        placeholder="Tên địa danh hoặc tỉnh/thành"
      />

      <MotionEntry section="explore-destinations">
        <View style={s.sectionHead}>
          <Text style={ui.heading}>Điểm đến dành cho bạn ({matches.length})</Text>
          <Text style={s.sectionNote}>
            {query.trim()
              ? `Kết quả lọc theo “${query.trim()}”`
              : "Danh mục địa danh nổi bật trên TravelAI"}
          </Text>
        </View>
      </MotionEntry>

      <ErrorText message={places.error} />

      <View style={s.grid}>
        {matches.map((place) => (
          <View
            key={place.id}
            style={[s.itemWrap, compact && s.itemWrapCompact]}
          >
            <Card hoverSurface>
              {!!place.imageUrl && (
                <View style={s.photoWrap}>
                  <Image
                    source={landmarkImage(place)}
                    contentFit="cover"
                    transition={280}
                    style={StyleSheet.absoluteFill}
                  />
                </View>
              )}
              <View style={s.cardMeta}>
                {!!place.province && (
                  <Text style={s.provinceEyebrow}>
                    {place.province.toUpperCase()}
                  </Text>
                )}
                <Link
                  href={{ pathname: "/destination/[id]", params: { id: place.id } }}
                  style={s.placeTitle}
                >
                  {place.name}
                </Link>
                <Text style={ui.muted} numberOfLines={3}>
                  {place.description}
                </Text>
              </View>
              <View style={s.cardFooter}>
                <Link
                  href={{ pathname: "/destination/[id]", params: { id: place.id } }}
                  style={s.readMore}
                >
                  Đọc câu chuyện điểm đến ↗
                </Link>
              </View>
            </Card>
          </View>
        ))}
      </View>

      {!places.loading && !places.error && matches.length === 0 && (
        <Card>
          <Text style={ui.text}>Chưa có điểm đến phù hợp.</Text>
        </Card>
      )}
    </Screen>
  );
}

const s = StyleSheet.create({
  eyebrow: {
    color: "#087fba",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  masthead: {
    flexDirection: "row",
    alignItems: "flex-start",
    justifyContent: "space-between",
    gap: 28,
  },
  mastheadCompact: {
    flexDirection: "column",
    gap: 18,
  },
  mastheadLead: {
    flex: 1.3,
    minWidth: 0,
    gap: 8,
  },
  mastheadNav: {
    flex: 1,
    minWidth: 0,
    paddingLeft: 24,
    borderLeftWidth: 1,
    borderLeftColor: "#dde7f0",
    gap: 6,
  },
  mastheadNavCompact: {
    paddingLeft: 0,
    borderLeftWidth: 0,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "#dde7f0",
    width: "100%",
  },
  navCaption: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.3,
    color: "#52667a",
  },
  sectionHead: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "baseline",
    justifyContent: "space-between",
    gap: 8,
    paddingTop: 4,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#dde7f0",
  },
  sectionNote: {
    fontSize: 13,
    color: "#52667a",
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 22 },
  itemWrap: { width: "48%", minWidth: 280, flexGrow: 1 },
  itemWrapCompact: { width: "100%", minWidth: 0 },
  photoWrap: {
    width: "100%",
    aspectRatio: 1.6,
    minHeight: 190,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#e8f1f8",
    marginBottom: 4,
  },
  cardMeta: { gap: 8 },
  provinceEyebrow: {
    color: "#087fba",
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.3,
  },
  placeTitle: {
    fontSize: 21,
    lineHeight: 28,
    fontWeight: "700",
    letterSpacing: -0.35,
    color: "#103c5b",
  },
  cardFooter: {
    marginTop: 4,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#edf3f8",
  },
  readMore: {
    color: "#075782",
    fontSize: 14,
    fontWeight: "700",
    paddingVertical: Platform.OS === "web" ? 4 : 6,
  },
});
