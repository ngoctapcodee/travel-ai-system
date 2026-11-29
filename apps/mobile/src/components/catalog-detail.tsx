import { destinationFor } from "@/services/catalog-media";
import { CatalogPhoto } from "@/components/catalog-photo";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";
import { Ratings } from "@/components/ratings";
import { MapsLink } from "@/components/maps-link";
import { BookingForm } from "@/components/booking-form";
import { Card, ErrorText, Nav, Screen, ui } from "@/components/ui";
import { useAuth } from "@/context/auth";
import { useResource } from "@/hooks/use-resource";
import { useHydrated } from "@/hooks/use-hydrated";
import type { CatalogItem, Offer, Place } from "@/services/types";

export function CatalogDetail({ kind }: { kind: "tours" | "hotels" }) {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const { width } = useWindowDimensions();
  const hydrated = useHydrated();
  const wide = hydrated && width >= 920;

  const item = useResource<CatalogItem>(`/${kind}/${encodeURIComponent(id)}`);
  const offers = useResource<Offer[]>("/booking/offers");
  const places = useResource<Place[]>(kind === "tours" ? "/places" : null);
  const offer = offers.data?.find(
    (value) =>
      value.kind === (kind === "tours" ? "TOUR" : "HOTEL") &&
      String(value.legacyId) === id,
  );
  return (
    <Screen
      title={item.data?.name || "Chi tiết dịch vụ"}
      eyebrow={
        kind === "tours"
          ? "CHI TIẾT TOUR DU LỊCH · TRAVELAI"
          : "CHI TIẾT KHÁCH SẠN · TRAVELAI"
      }
      subtitle={item.data?.location}
    >
      <ErrorText message={item.error || offers.error} />
      <View style={[s.layout, wide && s.layoutWide]}>
        <View style={[s.storyCol, wide && s.storyColWide]}>
          <Card>
            <CatalogPhoto
              key={`${id}:${item.data?.image || ""}`}
              source={item.data?.image}
              fallback={
                kind === "tours"
                  ? destinationFor(item.data?.location, places.data || [])
                      ?.imageUrl
                  : undefined
              }
              label={item.data?.name || "Dịch vụ"}
              height={wide ? 360 : 260}
            />
            {!!item.data?.location && (
              <Text style={s.locationLine}>{item.data.location}</Text>
            )}
            {!!item.data?.description && (
              <Text style={ui.text}>{item.data.description}</Text>
            )}
            {!!offer?.promotion && (
              <View style={s.promoBox}>
                <Text style={s.promoEyebrow}>ƯU ĐÃI ĐANG ÁP DỤNG</Text>
                <Text style={s.promoText}>
                  Ưu đãi giảm {offer.promotion.percent}% cho ngày sử dụng từ{" "}
                  {offer.promotion.from} đến {offer.promotion.through} ·
                  SIMULATED. Tổng chính xác được xác nhận khi chọn lịch.
                </Text>
              </View>
            )}
            {!!item.data?.location && (
              <View style={s.actionBar}>
                <MapsLink
                  destination={`${item.data.name}, ${item.data.location}`}
                />
              </View>
            )}
          </Card>

          {!!item.data && (
            <Ratings kind={kind === "tours" ? "TOUR" : "HOTEL"} id={id} />
          )}
        </View>

        <View style={[s.bookingCol, wide && s.bookingColWide]}>
          {!user ? (
            <Card>
              <Text style={ui.eyebrow}>ĐẶT CHỖ TRỰC TUYẾN</Text>
              <Text style={ui.heading}>Sẵn sàng khởi hành</Text>
              <Text style={ui.muted}>
                Đăng nhập tài khoản TravelAI để kiểm tra chỗ trống theo thời
                gian thực, giữ chỗ và xác nhận thanh toán SIMULATED.
              </Text>
              <Nav href="/login">Đăng nhập để chọn lịch và đặt chỗ</Nav>
            </Card>
          ) : offer ? (
            <BookingForm offer={offer} />
          ) : (
            !offers.loading && (
              <Card>
                <Text style={ui.eyebrow}>TRẠNG THÁI MỞ BÁN</Text>
                <Text style={ui.text}>
                  Dịch vụ chưa có lịch bán và chính sách được cấu hình. Vui lòng
                  quay lại khi quản trị viên công bố.
                </Text>
              </Card>
            )
          )}
        </View>
      </View>
    </Screen>
  );
}

const s = StyleSheet.create({
  layout: { gap: 22 },
  layoutWide: { flexDirection: "row", alignItems: "flex-start" },
  storyCol: { gap: 20, minWidth: 0 },
  storyColWide: { flex: 1.15 },
  bookingCol: { gap: 20, minWidth: 0 },
  bookingColWide: { flex: 1 },
  locationLine: {
    fontSize: 13,
    fontWeight: "700",
    color: "#075782",
    letterSpacing: 0.2,
  },
  promoBox: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: "#f0f7fc",
    borderWidth: 1,
    borderColor: "#bae6fd",
    gap: 4,
  },
  promoEyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.4,
    color: "#087fba",
  },
  promoText: {
    fontSize: 14,
    lineHeight: 22,
    color: "#075782",
    fontWeight: "700",
  },
  actionBar: {
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#edf3f8",
  },
});
