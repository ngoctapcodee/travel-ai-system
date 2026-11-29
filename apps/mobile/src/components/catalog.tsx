import { destinationFor } from "@/services/catalog-media";
import { PinTabs } from "@/components/pin-ui";
import { HydrationSafeIonicon as Ionicons } from "@/components/hydration-safe-icon";
import { CatalogPhoto } from "@/components/catalog-photo";
import { useEffect, useMemo, useState } from "react";
import { useLocalSearchParams } from "expo-router";
import {
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import {
  Card,
  ErrorText,
  Field,
  SearchBar,
  Nav,
  Screen,
  money,
  ui,
} from "@/components/ui";
import { useMembership } from "@/context/membership";
import { useResource } from "@/hooks/use-resource";
import { useHydrated } from "@/hooks/use-hydrated";
import { api } from "@/services/api";
import {
  MONETIZATION_ACCENTS,
  computeMemberPrice,
  getTierPalette,
  prioritizeSponsoredCatalog,
  vipTeaserPrice,
} from "@/services/monetization-helpers";
import { provinceFor, provinces } from "@/services/provinces";
import type { CatalogItem, Place, PublicSponsoredCampaign } from "@/services/types";

const DEST_SLUG_QUERY: Record<string, string> = {
  "hoi-an": "Hội An",
  hue: "Huế",
  "ha-giang": "Hà Giang",
};

export function Catalog({ kind }: { kind: "tours" | "hotels" }) {
  const { width } = useWindowDimensions();
  const hydrated = useHydrated();
  const compact = !hydrated || width < 720;
  const searchParams = useLocalSearchParams<{ dest?: string; q?: string }>();
  const membership = useMembership();
  const palette = getTierPalette(membership.tier);

  const resolveParamQuery = () => {
    if (typeof searchParams.q === "string" && searchParams.q.trim()) {
      return searchParams.q.trim();
    }
    if (typeof searchParams.dest === "string" && searchParams.dest.trim()) {
      const key = searchParams.dest.trim().toLowerCase();
      return DEST_SLUG_QUERY[key] || searchParams.dest.trim();
    }
    return "";
  };
  const resource = useResource<CatalogItem[]>(`/${kind}`);
  const sponsored = useResource<PublicSponsoredCampaign[]>("/monetization/sponsored?placement=EXPLORE");
  const places = useResource<Place[]>(kind === "tours" ? "/places" : null);
  const [query, setQuery] = useState(resolveParamQuery);
  useEffect(() => {
    const incoming = resolveParamQuery();
    if (!incoming) return;
    const id = requestAnimationFrame(() => setQuery(incoming));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams.dest, searchParams.q]);
  const [searchOpen, setSearchOpen] = useState(true);
  const [province, setProvince] = useState("");
  const [provinceOpen, setProvinceOpen] = useState(false);
  const [area, setArea] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [rating, setRating] = useState(0);
  const itemProvince = (item: CatalogItem) =>
    provinceFor(item.province || item.location);
  const areas = useMemo(
    () =>
      [
        ...new Set(
          (resource.data || [])
            .filter(
              (item) =>
                !province ||
                provinceFor(item.province || item.location) === province,
            )
            .flatMap((item) =>
              (item.location || "")
                .split(",")
                .map((v) => v.trim())
                .filter((v) => /^(quận|huyện|thị xã|phường|xã)\s/i.test(v)),
            ),
        ),
      ].sort((a, b) => a.localeCompare(b, "vi")),
    [resource.data, province],
  );
  const amount = maxPrice.trim() ? Number(maxPrice) : null;
  const invalidPrice =
    amount !== null && (!Number.isFinite(amount) || amount < 0);
  const matches = resource.data?.filter(
    (item) =>
      `${item.name} ${item.location || ""} ${item.province || ""}`
        .toLocaleLowerCase("vi")
        .includes(query.trim().toLocaleLowerCase("vi")) &&
      (!province || itemProvince(item) === province) &&
      (!area ||
        (item.location || "")
          .split(",")
          .some((part) => part.trim() === area)) &&
      (!rating || (item.rating != null && item.rating >= rating)) &&
      (amount === null ||
        (!invalidPrice && item.price != null && item.price <= amount)),
  );
  const groups =
    kind === "hotels"
      ? [
          ...new Set(
            matches?.map(
              (item) => itemProvince(item) || "Chưa xác định tỉnh/thành",
            ) || [],
          ),
        ].sort((a, b) => a.localeCompare(b, "vi"))
      : [""];
  return (
    <Screen
      title={kind === "tours" ? "Khám phá tour" : "Tìm khách sạn"}
      eyebrow={
        kind === "tours"
          ? "DANH MỤC HÀNH TRÌNH · TRAVELAI"
          : "DANH MỤC LƯU TRÚ · TRAVELAI"
      }
      subtitle={
        kind === "hotels"
          ? "Chọn một nơi nghỉ phù hợp. Khám phá không gian, so sánh mức giá và xem lịch còn phòng."
          : "Bạn muốn hành trình tiếp theo đưa mình đi đâu? Tìm theo tên điểm đến để bắt đầu."
      }
    >
      <View style={styles.filterBar}>
        <View style={styles.toolbar}>
          <Pressable
            accessibilityRole="button"
            accessibilityLabel={searchOpen ? "Đóng tìm kiếm" : "Mở tìm kiếm"}
            accessibilityState={{ expanded: searchOpen }}
            onPress={() => setSearchOpen(!searchOpen)}
            style={styles.icon}
          >
            <Ionicons
              name={searchOpen ? "close" : "search"}
              size={20}
              color="#075782"
            />
          </Pressable>
          <View style={{ flex: 1, minWidth: 0 }}>
            <Text style={styles.toolbarTitle}>
              Tìm chuyến đi phù hợp với bạn
            </Text>
            <Text style={styles.hint}>
              {matches ? `${matches.length} dịch vụ hiển thị` : "Đang đồng bộ danh mục"}
            </Text>
          </View>
        </View>

        {searchOpen && (
          <SearchBar
            loading={resource.loading}
            label="Tìm theo tên hoặc địa điểm"
            value={query}
            onChangeText={setQuery}
            autoFocus
          />
        )}
      </View>

      {kind === "hotels" && (
        <Card>
          <View style={styles.filterHeader}>
            <Text style={ui.eyebrow}>BỘ LỌC LƯU TRÚ</Text>
            <Text style={ui.heading}>Bộ lọc khách sạn</Text>
          </View>
          <View style={ui.divider} />
          <Pressable
            accessibilityRole="button"
            accessibilityState={{ expanded: provinceOpen }}
            onPress={() => setProvinceOpen(!provinceOpen)}
            style={styles.filterToggle}
          >
            <Ionicons name="location-outline" size={18} color="#087fba" />
            <Text style={styles.filterText}>
              {province || "Tất cả tỉnh/thành"}
            </Text>
            <Ionicons
              name={provinceOpen ? "chevron-up" : "chevron-down"}
              size={18}
              color="#087fba"
            />
          </Pressable>
          {provinceOpen && (
            <ScrollView style={{ maxHeight: 160 }} nestedScrollEnabled>
              <View style={styles.chips}>
                {["", ...Object.keys(provinces)].map((value) => (
                  <Pressable
                    key={value || "all"}
                    accessibilityRole="button"
                    accessibilityState={{ selected: value === province }}
                    onPress={() => {
                      setProvince(value);
                      setArea("");
                      setProvinceOpen(false);
                    }}
                    style={[
                      styles.chip,
                      value === province && styles.chipSelected,
                    ]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        value === province && styles.chipTextSelected,
                      ]}
                    >
                      {value || "Tất cả"}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </ScrollView>
          )}
          {areas.length > 0 && (
            <>
              <Text style={ui.label}>Khu vực có trong địa chỉ</Text>
              <View style={styles.chips}>
                {["", ...areas].map((value) => (
                  <Pressable
                    key={value || "all"}
                    accessibilityRole="button"
                    accessibilityState={{ selected: value === area }}
                    onPress={() => setArea(value)}
                    style={[styles.chip, value === area && styles.chipSelected]}
                  >
                    <Text
                      style={[
                        styles.chipText,
                        value === area && styles.chipTextSelected,
                      ]}
                    >
                      {value || "Tất cả"}
                    </Text>
                  </Pressable>
                ))}
              </View>
            </>
          )}
          <View style={[styles.filterGrid, compact && styles.filterGridCompact]}>
            <View style={{ flex: 1, minWidth: 0 }}>
              <Field
                label="Giá danh mục tối đa · SIMULATED VND"
                keyboardType="numeric"
                value={maxPrice}
                onChangeText={setMaxPrice}
                placeholder="Không giới hạn"
              />
            </View>
            <View style={{ flex: 1, minWidth: 0, gap: 6 }}>
              <Text style={ui.label}>Điểm danh mục tối thiểu</Text>
              <PinTabs
                tabs={[0, 3, 4, 5].map((value) => ({
                  id: String(value),
                  label: value ? `${value}+ ★` : "Tất cả",
                }))}
                value={String(rating)}
                onChange={(value) => setRating(Number(value))}
              />
            </View>
          </View>
          <Text style={styles.hint}>
            Giá và điểm là thông tin danh mục, không phải giá chốt theo lịch
            hoặc đánh giá đã xác minh. Khu vực phụ thuộc địa chỉ đã nhập.
          </Text>
          {invalidPrice && (
            <Text style={ui.error}>Vui lòng nhập mức giá hợp lệ.</Text>
          )}
        </Card>
      )}

      <ErrorText message={resource.error} />
      {resource.loading && <Text style={ui.muted}>Đang tải…</Text>}
      {matches?.length === 0 && (
        <Card>
          <Text style={ui.text}>Chưa có dịch vụ phù hợp.</Text>
        </Card>
      )}

      {groups.map((group) => (
        <View key={group || "all"} style={{ gap: 16 }}>
          {!!group && (
            <View style={styles.groupHead}>
              <Text style={ui.heading}>{group}</Text>
            </View>
          )}
          <View style={styles.grid}>
            {prioritizeSponsoredCatalog(
              matches?.filter(
                (item) =>
                  !group ||
                  (itemProvince(item) || "Chưa xác định tỉnh/thành") === group,
              ) || [],
              sponsored.data,
              kind === "tours" ? "TOUR" : "HOTEL",
            ).map(({ item, campaign }) => (
              <View
                key={item.id}
                style={[styles.cardCol, compact && styles.cardColCompact]}
              >
                <Card hoverSurface>
                  {campaign && (
                    <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", gap: 6 }}>
                      <View
                        style={{
                          backgroundColor: MONETIZATION_ACCENTS.sponsoredBg,
                          borderColor: MONETIZATION_ACCENTS.sponsoredBorder,
                          borderWidth: 1,
                          paddingHorizontal: 10,
                          paddingVertical: 4,
                          borderRadius: 999,
                        }}
                      >
                        <Text style={{ fontSize: 12, fontWeight: "800", color: MONETIZATION_ACCENTS.sponsoredText }}>
                          ✦ {campaign.sponsoredLabel}
                        </Text>
                      </View>
                      <Text style={{ fontSize: 12, color: "#075985", fontWeight: "700", flexShrink: 1 }} numberOfLines={1}>
                        {campaign.headline}
                      </Text>
                    </View>
                  )}
                  <CatalogPhoto
                    key={`${item.id}:${item.image || ""}`}
                    source={item.image}
                    fallback={
                      kind === "tours"
                        ? destinationFor(item.location, places.data || [])
                            ?.imageUrl
                        : undefined
                    }
                    label={item.name}
                  />
                  <View style={styles.cardBody}>
                    <View style={styles.cardTopMeta}>
                      <Text style={styles.cardLocation} numberOfLines={1}>
                        {item.location}
                      </Text>
                      {item.rating != null && (
                        <View style={styles.ratingBadge}>
                          <Text style={styles.ratingText}>
                            Điểm danh mục: {item.rating} ★
                          </Text>
                        </View>
                      )}
                    </View>
                    <Pressable
                      onPress={() => {
                        if (campaign) {
                          void api(`/monetization/sponsored/${encodeURIComponent(campaign.id)}/click`, { method: "POST" }).catch(() => {});
                        }
                      }}
                    >
                      <Nav
                        href={{
                          pathname:
                            kind === "tours"
                              ? "/booking/tours/[id]"
                              : "/booking/hotels/[id]",
                          params: { id: item.id },
                        }}
                      >
                        {item.name}
                      </Nav>
                    </Pressable>
                  </View>
                  <View style={styles.cardFooter}>
                    {item.price != null && (() => {
                      const memberPricing = computeMemberPrice(
                        item.price,
                        membership.discountPercent,
                      );
                      const teaser = vipTeaserPrice(item.price);
                      if (membership.isPremium && memberPricing.hasDiscount) {
                        return (
                          <View
                            style={[
                              styles.vipPriceBox,
                              {
                                backgroundColor: palette.cardBg,
                                borderColor: palette.cardBorder,
                              },
                            ]}
                          >
                            <View style={{ flexDirection: "row", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 6 }}>
                              <Text style={styles.strikePrice}>
                                Giá gốc: {money(memberPricing.originalPrice)}
                              </Text>
                              <View style={styles.saveBadge}>
                                <Text style={styles.saveBadgeText}>
                                  Tiết kiệm {money(memberPricing.savedAmount)}
                                </Text>
                              </View>
                            </View>
                            <Text style={[styles.vipPriceText, { color: palette.priceText }]}>
                              {membership.badge} (-{membership.discountPercent}%):{" "}
                              {money(memberPricing.memberPrice)}
                            </Text>
                          </View>
                        );
                      }
                      return (
                        <View style={{ gap: 6 }}>
                          <Text style={styles.price}>
                            Giá tham khảo: {money(item.price)}
                          </Text>
                          {teaser.savedAmount > 0 && (
                            <Nav href="/subscriptions">
                              {`🔒 Giá VIP chỉ ${money(teaser.vipPrice)} (-10%) →`}
                            </Nav>
                          )}
                        </View>
                      );
                    })()}
                    <Text style={styles.hint}>
                      Giá và chỗ trống được xác nhận khi chọn lịch.
                    </Text>
                  </View>
                </Card>
              </View>
            ))}
          </View>
        </View>
      ))}
    </Screen>
  );
}

const styles = StyleSheet.create({
  filterBar: {
    backgroundColor: "#ffffff",
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 14,
    padding: 20,
    gap: 16,
  },
  toolbar: { flexDirection: "row", alignItems: "center", gap: 12 },
  toolbarTitle: { fontSize: 15, fontWeight: "700", color: "#103c5b" },
  icon: {
    height: 42,
    width: 42,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dde7f0",
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#f7fafc",
  },
  hint: { color: "#52667a", fontSize: 13, lineHeight: 20, flexShrink: 1 },
  filterHeader: { gap: 4 },
  filterToggle: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dde7f0",
    backgroundColor: "#f7fafc",
  },
  filterText: { color: "#075782", fontWeight: "700", flex: 1 },
  filterGrid: {
    flexDirection: "row",
    gap: 16,
    alignItems: "flex-start",
  },
  filterGridCompact: { flexDirection: "column" },
  chips: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  chip: {
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 12,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#ffffff",
  },
  chipSelected: { backgroundColor: "#f0f7fc", borderColor: "#087fba" },
  chipText: { color: "#334155", fontSize: 13, fontWeight: "500" },
  chipTextSelected: { color: "#075782", fontWeight: "700" },
  groupHead: {
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#dde7f0",
  },
  grid: { flexDirection: "row", flexWrap: "wrap", gap: 20 },
  cardCol: { width: "48%", minWidth: 280, flexGrow: 1 },
  cardColCompact: { width: "100%", minWidth: 0 },
  cardBody: { gap: 6 },
  cardTopMeta: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  cardLocation: {
    fontSize: 12,
    fontWeight: "600",
    color: "#52667a",
    flexShrink: 1,
  },
  ratingBadge: {
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
    backgroundColor: "#f0f7fc",
    borderWidth: 1,
    borderColor: "#dde7f0",
  },
  ratingText: { fontSize: 12, fontWeight: "700", color: "#075782" },
  cardFooter: {
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: "#edf3f8",
    gap: 4,
  },
  price: { color: "#103c5b", fontWeight: "800", fontSize: 15 },
  vipPriceBox: {
    borderWidth: 1.5,
    borderRadius: 14,
    padding: 12,
    gap: 6,
  },
  strikePrice: {
    color: "#64748b",
    fontSize: 12,
    fontWeight: "600",
    textDecorationLine: "line-through",
  },
  saveBadge: {
    backgroundColor: MONETIZATION_ACCENTS.savingsBg,
    borderColor: MONETIZATION_ACCENTS.savingsBorder,
    borderWidth: 1,
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 999,
  },
  saveBadgeText: {
    color: MONETIZATION_ACCENTS.savingsText,
    fontSize: 11,
    fontWeight: "800",
  },
  vipPriceText: { fontSize: 16, fontWeight: "900" },
});
