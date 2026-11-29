import { bookingStatus, historySummary } from "@/services/booking-history";
import { RatingForm } from "@/components/ratings";
import { useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import {
  Action,
  Card,
  ErrorText,
  money,
  Nav,
  Screen,
  serviceTime,
  ui,
  useAction,
} from "@/components/ui";
import { useAuth } from "@/context/auth";
import { useResource } from "@/hooks/use-resource";
import { api, operationKey } from "@/services/api";
import type { Booking } from "@/services/types";

interface History {
  reference: string;
  action: string;
  createdAt: string;
  details: unknown;
}

function DetailRow({ label, value }: { label: string; value: string }) {
  return (
    <View style={s.row}>
      <Text style={s.key}>{label}</Text>
      <Text style={s.val}>{value}</Text>
    </View>
  );
}

export default function BookingDetail() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const bookings = useResource<Booking[]>(user ? "/booking/bookings" : null);
  const history = useResource<History[]>(
    user ? `/booking/bookings/${encodeURIComponent(id)}/history` : null,
  );
  const booking = bookings.data?.find((item) => item.id === id);
  const action = useAction();
  const [confirm, setConfirm] = useState(false);
  const [refund, setRefund] = useState<{ refund: number; fee: number } | null>(
    null,
  );
  const key = useRef<string | null>(null);
  return (
    <Screen
      title="Chi tiết đặt chỗ"
      eyebrow="HỒ SƠ ĐẶT CHỖ · TRAVELAI"
      protected
    >
      <ErrorText message={bookings.error || history.error || action.error} />
      {booking && (
        <Card>
          <View style={s.head}>
            <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
              <Text style={ui.eyebrow}>MÃ ĐẶT CHỖ · {booking.id}</Text>
              <Text style={ui.heading}>
                {booking.itinerary.name} · {bookingStatus(booking.status)}
              </Text>
            </View>
            <View style={s.statusBadge}>
              <Text style={s.statusText}>{bookingStatus(booking.status)}</Text>
            </View>
          </View>

          <View style={ui.divider} />

          <View style={s.table}>
            <DetailRow
              label="Thời gian"
              value={`${serviceTime(booking.itinerary.start)} → ${serviceTime(booking.itinerary.end)}`}
            />
            <DetailRow
              label="Hành khách & Ghế"
              value={`${booking.itinerary.selection.guests} khách · ghế ${booking.itinerary.selection.seats?.join(", ") || "không áp dụng"}`}
            />
            {Object.entries(booking.itinerary.selection.roomGuests || {}).map(
              ([room, guests]) => (
                <DetailRow
                  key={room}
                  label={`Phòng ${room}`}
                  value={`${guests} khách`}
                />
              ),
            )}
            <DetailRow
              label="Đặt ban đầu"
              value={money(booking.originalAmount)}
            />
            <DetailRow
              label="Tổng đã thanh toán"
              value={money(booking.totalPaid)}
            />
            <DetailRow
              label="Điều kiện thay đổi"
              value={`Hạn đổi lịch trước ${booking.itinerary.changeHours} giờ · Hạn hủy trước ${booking.itinerary.policy.cancellationHours} giờ`}
            />
          </View>

          {booking.status === "CONFIRMED" && (
            <View style={s.actionsSection}>
              <Nav
                href={{ pathname: "/bookings/[id]/reschedule", params: { id } }}
              >
                Đổi ngày/giờ và chọn chỗ mới
              </Nav>
              <View style={s.cancelBox}>
                <Text style={s.cancelEyebrow}>CHÍNH SÁCH HỦY TỰ NGUYỆN</Text>
                <Text style={ui.text}>
                  Hủy tự nguyện hợp lệ hoàn 65% tổng thanh toán SIMULATED thành
                  công, giữ phí 35%. Server kiểm tra điều kiện trước khi hủy.
                </Text>
                <View style={s.confirmRow}>
                  <Switch
                    accessibilityLabel="Xác nhận hủy với chính sách 65% hoàn, 35% phí"
                    value={confirm}
                    onValueChange={setConfirm}
                  />
                  <Text style={[ui.text, { flex: 1 }]}>
                    Tôi xác nhận yêu cầu hủy theo chính sách này.
                  </Text>
                </View>
                <Action
                  secondary
                  title="Hủy đặt chỗ"
                  disabled={!confirm || action.busy}
                  onPress={() =>
                    action.run(async () => {
                      key.current ||= operationKey();
                      const result = await api<{ refund: number; fee: number }>(
                        `/booking/bookings/${id}/cancel`,
                        {
                          method: "POST",
                          body: { reason: "VOLUNTARY" },
                          key: key.current,
                        },
                      );
                      setRefund(result);
                      setConfirm(false);
                      bookings.reload();
                      history.reload();
                    })
                  }
                />
              </View>
            </View>
          )}
        </Card>
      )}
      {booking?.status === "CONFIRMED" && <RatingForm bookingId={booking.id} />}
      {refund && (
        <Card>
          <Text style={ui.eyebrow}>KẾT QUẢ HOÀN TIỀN SIMULATED</Text>
          <Text style={ui.text}>
            Hoàn {money(refund.refund)} · phí {money(refund.fee)}
          </Text>
        </Card>
      )}
      <View style={s.timelineHeader}>
        <Text style={ui.eyebrow}>NHẬT KÝ GIAO DỊCH</Text>
        <Text style={ui.heading}>Lịch sử đầy đủ</Text>
      </View>
      {history.data?.map((item) => (
        <Card key={item.reference}>
          <View style={s.historyHead}>
            <Text style={ui.heading}>{bookingStatus(item.action)}</Text>
            <Text style={ui.muted}>{serviceTime(item.createdAt)}</Text>
          </View>
          <View style={ui.divider} />
          <Text selectable style={ui.text}>
            {historySummary(item.action, item.details)}
          </Text>
        </Card>
      ))}
    </Screen>
  );
}

const s = StyleSheet.create({
  head: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  statusBadge: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 8,
    backgroundColor: "#f0f7fc",
    borderWidth: 1,
    borderColor: "#bae6fd",
  },
  statusText: { fontSize: 12, fontWeight: "700", color: "#075782" },
  table: { gap: 0 },
  row: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#edf3f8",
  },
  key: { fontSize: 14, color: "#52667a" },
  val: {
    fontSize: 14,
    fontWeight: "600",
    color: "#103c5b",
    textAlign: "right",
    flexShrink: 1,
  },
  actionsSection: { gap: 14, paddingTop: 4 },
  cancelBox: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: "#f7fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
    gap: 12,
  },
  cancelEyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.4,
    color: "#52667a",
  },
  confirmRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
  },
  timelineHeader: {
    gap: 4,
    paddingTop: 6,
    paddingBottom: 6,
    borderBottomWidth: 1,
    borderBottomColor: "#dde7f0",
  },
  historyHead: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "baseline",
    gap: 8,
  },
});
