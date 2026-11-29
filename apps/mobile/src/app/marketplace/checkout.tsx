import { HydrationSafeIonicon as Ionicons } from "@/components/hydration-safe-icon";
import {
  Action,
  Card,
  ErrorText,
  Field,
  money,
  Screen,
  ui,
  useAction,
} from "@/components/ui";
import { useHydrated } from "@/hooks/use-hydrated";
import { useResource } from "@/hooks/use-resource";
import { api } from "@/services/api";
import {
  bookingStatusLabel,
  isTerminalOrderStatus,
  MAX_POLL_ATTEMPTS,
  POLL_INTERVAL_MS,
  type MarketplaceBookingItem,
  type MarketplaceBookingRecord,
  type PaymentTransactionRecord,
} from "@/services/marketplace";
import type { CatalogItem } from "@/services/types";
import { useLocalSearchParams } from "expo-router";
import { useEffect, useState } from "react";
import {
  Linking,
  Pressable,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

interface BookingDetailResponse {
  booking: MarketplaceBookingRecord;
  items: MarketplaceBookingItem[];
  transactions: PaymentTransactionRecord[];
}

export default function MarketplaceCheckoutScreen() {
  const params = useLocalSearchParams<{ tourId?: string; bookingId?: string }>();
  const { width } = useWindowDimensions();
  const compact = !useHydrated() || width < 960;
  const tours = useResource<CatalogItem[]>("/tours", 0, true);
  const myBookings = useResource<BookingDetailResponse[]>(
    "/marketplace/bookings",
    0,
    true,
  );
  const action = useAction();

  const [selectedTourId, setSelectedTourId] = useState<number | null>(
    params.tourId ? Number(params.tourId) : null,
  );
  const [quantity, setQuantity] = useState("1");
  const [contactName, setContactName] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [provider, setProvider] = useState<"VNPAY" | "MOMO">("VNPAY");
  const [activeBookingId, setActiveBookingId] = useState<number | null>(
    params.bookingId ? Number(params.bookingId) : null,
  );
  const [activeBooking, setActiveBooking] =
    useState<BookingDetailResponse | null>(null);
  const [paymentUrl, setPaymentUrl] = useState<string | null>(null);
  const [pollCount, setPollCount] = useState(0);

  useEffect(() => {
    if (!activeBookingId) return;
    let cancelled = false;
    let attempts = 0;
    let timer: ReturnType<typeof setTimeout> | null = null;

    async function poll() {
      if (cancelled) return;
      try {
        const detail = await api<BookingDetailResponse>(
          `/marketplace/bookings/${activeBookingId}`,
        );
        if (cancelled) return;
        setActiveBooking(detail);
        attempts += 1;
        setPollCount(attempts);
        if (
          !isTerminalOrderStatus(detail.booking.status) &&
          attempts < MAX_POLL_ATTEMPTS
        ) {
          timer = setTimeout(() => void poll(), POLL_INTERVAL_MS);
        }
      } catch {
        // Ignore transient poll errors; user can tap refresh manually.
      }
    }

    void poll();
    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [activeBookingId]);

  const selectedTour =
    (tours.data || []).find((t) => t.id === selectedTourId) ||
    (tours.data || [])[0];
  const qtyNum = Math.max(1, Number.parseInt(quantity, 10) || 1);

  return (
    <Screen title="Đặt tour & Thanh toán Sandbox" protected>
      <View style={[styles.layout, compact && styles.layoutCompact]}>
        <View style={[styles.leftCol, compact && styles.colFull]}>
          <Card>
            <Text style={styles.kicker}>BƯỚC 1 · CHỌN HÀNH TRÌNH</Text>
            <Text style={ui.heading}>1. Chọn tour & số lượng</Text>
            <Text style={ui.text}>
              Giá và tổng tiền luôn được xác thực phía server (NUMERIC/DECIMAL).
            </Text>

            <View style={styles.list}>
              {(tours.data || []).slice(0, 8).map((tour) => {
                const selected = selectedTour?.id === tour.id;
                return (
                  <Pressable
                    key={tour.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected }}
                    onPress={() => setSelectedTourId(tour.id)}
                    style={({ pressed }) => [
                      styles.tourOption,
                      selected && styles.tourOptionActive,
                      pressed && { opacity: 0.85 },
                    ]}
                  >
                    <View style={styles.tourRowTop}>
                      <Text
                        style={[
                          styles.tourName,
                          selected && { color: "#075782" },
                        ]}
                      >
                        {tour.name}
                      </Text>
                      {selected && (
                        <Ionicons
                          name="checkmark-circle"
                          size={18}
                          color="#087fba"
                        />
                      )}
                    </View>
                    <Text style={styles.tourPrice}>
                      {money(tour.price)} · tối đa {tour.maxGuests || 10} khách
                    </Text>
                  </Pressable>
                );
              })}
            </View>

            <View style={styles.divider} />

            <Field
              label="Số lượng khách"
              value={quantity}
              onChangeText={setQuantity}
              keyboardType="numeric"
            />
            <Field
              label="Tên liên hệ"
              value={contactName}
              onChangeText={setContactName}
            />
            <Field
              label="Số điện thoại"
              value={contactPhone}
              onChangeText={setContactPhone}
            />

            <Text style={styles.sectionLabel}>Cổng thanh toán</Text>
            <View style={ui.row}>
              {(["VNPAY", "MOMO"] as const).map((gw) => (
                <Pressable
                  key={gw}
                  accessibilityRole="button"
                  accessibilityState={{ selected: provider === gw }}
                  onPress={() => setProvider(gw)}
                  style={[styles.pill, provider === gw && styles.pillActive]}
                >
                  <Text
                    style={[
                      styles.pillText,
                      provider === gw && styles.pillTextActive,
                    ]}
                  >
                    {gw === "VNPAY"
                      ? "VNPay Sandbox (Chính)"
                      : "MoMo Sandbox (Tùy chọn)"}
                  </Text>
                </Pressable>
              ))}
            </View>

            {selectedTour && (
              <View style={styles.subtotalBox}>
                <Text style={styles.subtotalLabel}>
                  Tạm tính (server sẽ tính lại)
                </Text>
                <Text style={styles.total}>
                  {money(selectedTour.price * qtyNum)}
                </Text>
              </View>
            )}

            <ErrorText message={action.error} />
            <Action
              title={
                action.busy
                  ? "Đang tạo booking..."
                  : `Tạo booking & thanh toán qua ${provider}`
              }
              disabled={action.busy || !selectedTour}
              onPress={() =>
                action.run(async () => {
                  if (!selectedTour) return;
                  const created = await api<BookingDetailResponse>(
                    "/marketplace/bookings",
                    {
                      method: "POST",
                      body: {
                        items: [{ tourId: selectedTour.id, quantity: qtyNum }],
                        contactName,
                        contactPhone,
                      },
                    },
                  );
                  setActiveBooking(created);
                  setActiveBookingId(created.booking.id);
                  const checkout = await api<{ paymentUrl: string }>(
                    `/marketplace/bookings/${created.booking.id}/checkout`,
                    { method: "POST", body: { provider } },
                  );
                  setPaymentUrl(checkout.paymentUrl);
                  myBookings.reload();
                  await Linking.openURL(checkout.paymentUrl);
                })
              }
            />
          </Card>
        </View>

        <View style={[styles.rightCol, compact && styles.colFull]}>
          {activeBooking ? (
            <Card>
              <Text style={styles.kicker}>XÁC THỰC ĐƠN HÀNG & IPN</Text>
              <Text style={ui.heading}>
                2. Trạng thái booking #{activeBooking.booking.bookingCode}
              </Text>
              <View style={styles.statusBadge}>
                <Text style={styles.statusBadgeText}>
                  {bookingStatusLabel(activeBooking.booking.status)}
                </Text>
              </View>
              <View style={styles.verifyBox}>
                <Text style={styles.verifyLabel}>
                  Tổng tiền xác thực server
                </Text>
                <Text style={styles.verifyAmount}>
                  {money(activeBooking.booking.totalAmount)}
                </Text>
              </View>
              <Text style={ui.text}>
                Lưu ý: Return URL chỉ hiển thị kết quả tạm thời. Hệ thống chỉ xác nhận CONFIRMED sau khi nhận IPN hợp lệ từ server.
              </Text>
              <Text style={styles.muted}>
                Đang kiểm tra trạng thái tự động ({pollCount}/{MAX_POLL_ATTEMPTS})...
              </Text>
              <View style={ui.row}>
                {paymentUrl && (
                  <Action
                    secondary
                    title="Mở lại trang thanh toán"
                    onPress={() => void Linking.openURL(paymentUrl)}
                  />
                )}
                <Action
                  secondary
                  title="Kiểm tra lại trạng thái"
                  onPress={() =>
                    action.run(async () => {
                      const detail = await api<BookingDetailResponse>(
                        `/marketplace/bookings/${activeBooking.booking.id}`,
                      );
                      setActiveBooking(detail);
                      myBookings.reload();
                    })
                  }
                />
              </View>
            </Card>
          ) : (
            <Card>
              <Text style={styles.kicker}>XÁC THỰC THANH TOÁN</Text>
              <Text style={ui.heading}>Quy trình IPN an toàn</Text>
              <Text style={ui.text}>
                Sau khi tạo đơn đặt tour, trạng thái đơn hàng và chữ ký thanh toán IPN từ cổng VNPay/MoMo Sandbox sẽ được đối soát tự động tại đây.
              </Text>
            </Card>
          )}

          <Card>
            <Text style={styles.kicker}>SỔ ĐƠN HÀNG</Text>
            <Text style={ui.heading}>Lịch sử booking Marketplace</Text>
            {(myBookings.data || []).map((entry) => {
              const isSelected = activeBooking?.booking.id === entry.booking.id;
              return (
                <Pressable
                  key={entry.booking.id}
                  onPress={() => {
                    setActiveBookingId(entry.booking.id);
                    setActiveBooking(entry);
                  }}
                  style={[
                    styles.historyRow,
                    isSelected && styles.historyRowActive,
                  ]}
                >
                  <View style={styles.historyTop}>
                    <Text style={styles.tourName}>
                      {entry.booking.bookingCode}
                    </Text>
                    <Text style={styles.historyAmount}>
                      {money(entry.booking.totalAmount)}
                    </Text>
                  </View>
                  <Text style={styles.muted}>
                    {bookingStatusLabel(entry.booking.status)}
                  </Text>
                </Pressable>
              );
            })}
            {!(myBookings.data || []).length && (
              <Text style={ui.text}>Chưa có booking marketplace nào.</Text>
            )}
          </Card>
        </View>
      </View>
    </Screen>
  );
}

const styles = StyleSheet.create({
  layout: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 24,
    width: "100%",
  },
  layoutCompact: {
    flexDirection: "column",
    gap: 20,
  },
  leftCol: {
    flex: 1.2,
    minWidth: 0,
  },
  rightCol: {
    flex: 0.9,
    minWidth: 0,
    gap: 20,
  },
  colFull: {
    width: "100%",
    flex: undefined,
  },
  kicker: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: "#087fba",
  },
  list: { gap: 10 },
  tourOption: {
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 12,
    padding: 14,
    backgroundColor: "#ffffff",
    gap: 4,
  },
  tourOptionActive: {
    borderColor: "#087fba",
    backgroundColor: "#f0f9ff",
  },
  tourRowTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  tourName: { fontWeight: "700", color: "#103c5b", fontSize: 14, flexShrink: 1 },
  tourPrice: {
    color: "#52667a",
    fontSize: 13,
    fontVariant: ["tabular-nums"],
  },
  divider: {
    height: 1,
    backgroundColor: "#dde7f0",
    marginVertical: 4,
  },
  sectionLabel: {
    fontWeight: "700",
    color: "#103c5b",
    fontSize: 13,
    marginTop: 4,
  },
  pill: {
    borderWidth: 1,
    borderColor: "#d4e1ed",
    borderRadius: 999,
    paddingHorizontal: 14,
    paddingVertical: 9,
    backgroundColor: "#f8fafc",
  },
  pillActive: { borderColor: "#087fba", backgroundColor: "#087fba" },
  pillText: { color: "#334155", fontWeight: "600", fontSize: 13 },
  pillTextActive: { color: "#ffffff" },
  subtotalBox: {
    backgroundColor: "#f7fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 12,
    padding: 14,
    gap: 4,
  },
  subtotalLabel: {
    fontSize: 12,
    color: "#52667a",
    fontWeight: "600",
  },
  total: {
    fontSize: 17,
    fontWeight: "800",
    color: "#075782",
    fontVariant: ["tabular-nums"],
  },
  statusBadge: {
    alignSelf: "flex-start",
    backgroundColor: "#e6f4fb",
    borderWidth: 1,
    borderColor: "#bae6fd",
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 999,
  },
  statusBadgeText: {
    color: "#075782",
    fontWeight: "700",
    fontSize: 13,
  },
  verifyBox: {
    backgroundColor: "#f7fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 12,
    padding: 14,
    gap: 2,
  },
  verifyLabel: {
    fontSize: 12,
    color: "#52667a",
  },
  verifyAmount: {
    fontSize: 18,
    fontWeight: "800",
    color: "#103c5b",
    fontVariant: ["tabular-nums"],
  },
  muted: {
    color: "#52667a",
    fontSize: 12,
    lineHeight: 18,
    fontVariant: ["tabular-nums"],
  },
  historyRow: {
    borderTopWidth: 1,
    borderTopColor: "#dde7f0",
    paddingVertical: 12,
    paddingHorizontal: 10,
    borderRadius: 10,
    gap: 4,
  },
  historyRowActive: {
    backgroundColor: "#f0f9ff",
  },
  historyTop: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
  },
  historyAmount: {
    fontSize: 13,
    fontWeight: "700",
    color: "#075782",
    fontVariant: ["tabular-nums"],
  },
});
