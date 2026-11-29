import { PaymentResult } from "@/components/payment-result";
import { operationAttempt } from "@/services/attempt";
import { useLocalSearchParams } from "expo-router";
import { useRef, useState } from "react";
import { StyleSheet, Switch, Text, View } from "react-native";
import {
  Action,
  Card,
  ErrorText,
  Field,
  money,
  Nav,
  Screen,
  serviceTime,
  ui,
  useAction,
} from "@/components/ui";
import { useAuth } from "@/context/auth";
import { useResource } from "@/hooks/use-resource";
import { api, ApiError, operationKey } from "@/services/api";
import type { Bank, Booking, Itinerary, Offer, Review } from "@/services/types";

function ReceiptRow({
  label,
  value,
  bold = false,
}: {
  label: string;
  value: string;
  bold?: boolean;
}) {
  return (
    <View style={[s.receiptRow, bold && s.receiptRowTotal]}>
      <Text style={bold ? s.receiptKeyBold : s.receiptKey}>{label}</Text>
      <Text style={bold ? s.receiptValBold : s.receiptVal}>{value}</Text>
    </View>
  );
}

function ItinerarySummary({
  title,
  itinerary,
}: {
  title: string;
  itinerary: Itinerary;
}) {
  return (
    <Card>
      <View style={s.sectionHead}>
        <Text style={ui.eyebrow}>CHI TIẾT HÀNH TRÌNH</Text>
        <Text style={ui.heading}>
          {title} · {itinerary.name}
        </Text>
      </View>
      <View style={ui.divider} />
      <View style={s.receiptTable}>
        <ReceiptRow
          label="Thời gian"
          value={`${serviceTime(itinerary.start)} → ${serviceTime(itinerary.end)}`}
        />
        <ReceiptRow label="Múi giờ" value={itinerary.timezone} />
        <ReceiptRow
          label="Số khách"
          value={`${itinerary.selection.guests} khách`}
        />
        <ReceiptRow
          label="Ghế"
          value={itinerary.selection.seats?.join(", ") || "không áp dụng"}
        />
        {Object.entries(itinerary.selection.roomGuests || {}).map(
          ([room, guests]) => (
            <ReceiptRow
              key={room}
              label={`Phòng ${room}`}
              value={`${guests} khách · ghép phòng cũ ${itinerary.selection.replacementRooms?.[room] || "không ghép"}`}
            />
          ),
        )}
      </View>
      <View style={s.policyNote}>
        <Text style={ui.muted}>
          Chính sách {itinerary.offeringVersion}. Đổi lịch trước{" "}
          {itinerary.changeHours} giờ, hủy trước{" "}
          {itinerary.policy.cancellationHours} giờ. Hạn đổi lịch{" "}
          {serviceTime(
            new Date(
              new Date(itinerary.start).getTime() -
                itinerary.changeHours * 3_600_000,
            ).toISOString(),
          )}
          . Yêu cầu phải đến server trước thời điểm này.
        </Text>
      </View>
    </Card>
  );
}

export default function Payment() {
  const { review: id } = useLocalSearchParams<{ review?: string }>();
  const { user } = useAuth();
  const review = useResource<Review>(
    user && id ? `/booking/reviews/${encodeURIComponent(id)}` : null,
  );
  const bank = useResource<Bank>(user ? "/booking/bank" : null);
  const offers = useResource<Offer[]>("/booking/offers");
  const [declined, setDeclined] = useState("");
  const [card, setCard] = useState("");
  const [cvv, setCvv] = useState("");
  const [confirmed, setConfirmed] = useState(false);
  const [paid, setPaid] = useState<Booking | null>(null);
  const attempt = useRef<{ payload: string; key: string } | null>(null);
  const action = useAction();
  async function pay() {
    if (!review.data || !confirmed) return;
    attempt.current = operationAttempt(
      attempt.current,
      { digest: review.data.digest, confirmed: true, cardId: card },
      operationKey,
    );
    const result = await api<Booking & { message?: string }>(
      `/booking/reviews/${review.data.id}/pay`,
      {
        method: "POST",
        body: {
          digest: review.data.digest,
          confirmed: true,
          cardId: card,
          testCvv: cvv,
        },
        key: attempt.current.key,
      },
    );
    if (result.status !== "CONFIRMED") {
      attempt.current = null;
      setCvv("");
      setConfirmed(false);
      setDeclined(result.message || "Thanh toán SIMULATED thất bại.");
      bank.reload();
      return;
    }
    setCvv("");
    setPaid(result);
    bank.reload();
  }
  const data = review.data;
  const completed = paid || data?.booking;
  return (
    <Screen
      title="Xem lại và thanh toán SIMULATED"
      eyebrow="BIÊN NHẬN & THANH TOÁN · TRAVELAI"
      protected
    >
      <ErrorText message={review.error || bank.error || action.error} />
      {!id && (
        <Card>
          <Text style={ui.text}>
            Chọn tour hoặc khách sạn và tạo lượt xem lại trước.
          </Text>
        </Card>
      )}
      {completed ? (
        <Card>
          <PaymentResult success />
          <View style={ui.divider} />
          <View style={s.receiptTable}>
            <ReceiptRow label="Trạng thái" value={completed.status} bold />
            <ReceiptRow label="Mã đặt chỗ" value={completed.id} />
            <ReceiptRow
              label="Tổng đã trả"
              value={money(completed.totalPaid)}
              bold
            />
          </View>
          <Text style={ui.muted}>
            Giao dịch thanh toán đã được ghi nhận. Tổng đã trả{" "}
            {money(completed.totalPaid)}.
          </Text>
          <Nav href="/profile">Xem lịch sử đặt chỗ</Nav>
        </Card>
      ) : (
        data && (
          <>
            {!!declined && (
              <Card>
                <PaymentResult success={false} message={declined} />
                <Action
                  secondary
                  title="Đóng để thử lại"
                  onPress={() => setDeclined("")}
                />
                <Nav href="/profile">Xem lịch sử thanh toán</Nav>
              </Card>
            )}
            {data.status !== "PENDING" && (
              <Card>
                <Text style={ui.eyebrow}>TRẠNG THÁI GIỮ CHỖ</Text>
                <Text style={ui.text}>
                  Lượt giữ chỗ đã hết hạn hoặc không còn hiệu lực. Vui lòng chọn
                  lại lịch và chỗ; hệ thống sẽ kiểm tra lại trước khi thanh
                  toán.
                </Text>
                {data.quote.itinerary.selection.bookingId ? (
                  <Nav
                    href={{
                      pathname: "/bookings/[id]/reschedule",
                      params: { id: data.quote.itinerary.selection.bookingId },
                    }}
                  >
                    Chọn lại lịch đổi
                  </Nav>
                ) : (
                  (() => {
                    const offer = offers.data?.find(
                      (value) =>
                        value.id === data.quote.itinerary.selection.offeringId,
                    );
                    return offer?.legacyId ? (
                      <Nav
                        href={{
                          pathname:
                            offer.kind === "TOUR"
                              ? "/booking/tours/[id]"
                              : "/booking/hotels/[id]",
                          params: { id: offer.legacyId },
                        }}
                      >
                        Chọn lại lịch và chỗ
                      </Nav>
                    ) : (
                      <Nav href="/booking/tours">Xem dịch vụ</Nav>
                    );
                  })()
                )}
              </Card>
            )}
            {data.originalItinerary && (
              <ItinerarySummary
                title="Lịch đang xác nhận"
                itinerary={data.originalItinerary}
              />
            )}
            <ItinerarySummary
              title="Lịch đã chọn"
              itinerary={data.quote.itinerary}
            />
            <Card>
              <View style={s.sectionHead}>
                <Text style={ui.eyebrow}>BẢNG KÊ CHI PHÍ SIMULATED</Text>
                <Text style={ui.heading}>Biên nhận thanh toán</Text>
              </View>
              <View style={s.statusBanner}>
                <Text style={ui.muted}>
                  Trạng thái {data.status}. Giữ chỗ đến{" "}
                  {serviceTime(data.expiresAt)}. Tình trạng chỗ đã được server
                  kiểm tra khi tạo lượt xem lại và sẽ kiểm tra lại trong giao
                  dịch thanh toán.
                </Text>
              </View>

              <View style={s.receiptTable}>
                <ReceiptRow
                  label="Giá đặt ban đầu"
                  value={money(data.quote.originalAmount)}
                />
                {!!data.quote.memberDiscount && data.quote.memberDiscount > 0 && (
                  <View style={s.receiptRow}>
                    <Text style={[s.receiptKey, { color: "#047857", fontWeight: "700" }]}>
                      Ưu đãi hội viên {data.quote.memberTier} (-{data.quote.memberDiscountPercent}%)
                    </Text>
                    <Text style={[s.receiptVal, { color: "#047857", fontWeight: "800" }]}>
                      -{money(data.quote.memberDiscount)}
                    </Text>
                  </View>
                )}
                <ReceiptRow
                  label={
                    data.originalItinerary &&
                    data.quote.fee === 0 &&
                    data.quote.memberTier === "VIP"
                      ? "Phí đổi lịch 20% giá ban đầu (Miễn phí lần đầu cho VIP)"
                      : "Phí đổi lịch 20% giá ban đầu"
                  }
                  value={money(data.quote.fee)}
                />
                <ReceiptRow
                  label="Phân loại ngày đến"
                  value={
                    data.quote.holiday
                      ? "Ngày lễ chính thức Việt Nam"
                      : "Ngày thường / không có lịch lễ được duyệt cho đặt mới"
                  }
                />
                <ReceiptRow
                  label="Chênh lệch dương ngày lễ"
                  value={money(data.quote.holidayDifference)}
                />
                {data.quote.nights.map((night) => (
                  <View key={`${night.room}/${night.date}`} style={s.nightRow}>
                    <Text style={s.nightText}>
                      {night.date} · phòng {night.room} ·{" "}
                      {night.holiday ? "ngày lễ" : "ngày thường"} · giá mới{" "}
                      {money(night.price)} · giá cũ{" "}
                      {night.baseline === null
                        ? "phòng/đêm bổ sung"
                        : money(night.baseline)}{" "}
                      · phụ thu {money(night.additional)}
                    </Text>
                  </View>
                ))}
                <ReceiptRow
                  label="Tổng thanh toán"
                  value={money(data.quote.total)}
                  bold
                />
              </View>

              <View style={s.policyCallout}>
                <Text style={s.policyTitle}>CHÍNH SÁCH HOÀN HỦY ÁP DỤNG</Text>
                <Text style={ui.text}>
                  Hủy tự nguyện hợp lệ hoàn 65%, giữ phí 35%. Đổi lịch rẻ hơn
                  không hoàn chênh lệch âm.
                </Text>
              </View>

              <View style={ui.divider} />

              <View style={{ gap: 10 }}>
                <Text style={ui.label}>Ngân hàng liên kết SIMULATED</Text>
                {bank.data?.cards.map((item) => (
                  <Action
                    key={item.cardId}
                    title={`${item.bankName} · ${item.cardId} · ${item.status} · ${item.expiryMonth}/${item.expiryYear}`}
                    disabled={item.status !== "ACTIVE"}
                    secondary={card !== item.cardId}
                    onPress={() => {
                      setCard(item.cardId);
                      setConfirmed(false);
                    }}
                  />
                ))}
                {!bank.data?.cards.length && (
                  <Nav href="/profile">Liên kết ngân hàng SIMULATED</Nav>
                )}
              </View>

              <Field
                label="Mã kiểm tra 3 chữ số được cấp (hoặc mã TEST-… cũ)"
                value={cvv}
                onChangeText={setCvv}
                secureTextEntry
                autoCapitalize="none"
                autoCorrect={false}
              />

              <View style={s.confirmRow}>
                <Switch
                  value={confirmed}
                  onValueChange={setConfirmed}
                  accessibilityLabel="Xác nhận thông tin và chính sách thanh toán"
                />
                <Text style={[ui.text, { flex: 1 }]}>
                  Tôi xác nhận dịch vụ, lịch, số khách, chỗ chọn, tổng tiền
                  SIMULATED và chính sách hủy.
                </Text>
              </View>

              <Action
                title="Xác nhận thanh toán SIMULATED"
                disabled={
                  action.busy ||
                  !confirmed ||
                  !card ||
                  !cvv ||
                  data.status !== "PENDING"
                }
                onPress={() =>
                  action.run(async () => {
                    try {
                      await pay();
                    } catch (error) {
                      if (error instanceof ApiError && error.status === 409)
                        setConfirmed(false);
                      throw error;
                    }
                  })
                }
              />
              <Text style={ui.muted}>
                Nếu kết nối bị gián đoạn, thử lại cùng yêu cầu để truy vấn kết
                quả. Nếu lịch/giá đã thay đổi, tạo lượt xem lại mới.
              </Text>
            </Card>
          </>
        )
      )}
    </Screen>
  );
}

const s = StyleSheet.create({
  sectionHead: { gap: 4 },
  receiptTable: { gap: 0 },
  receiptRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 8,
    paddingVertical: 11,
    borderBottomWidth: 1,
    borderBottomColor: "#edf3f8",
  },
  receiptRowTotal: {
    marginTop: 4,
    paddingTop: 14,
    borderBottomWidth: 0,
    borderTopWidth: 1,
    borderTopColor: "#cbd9e6",
  },
  receiptKey: { fontSize: 14, color: "#52667a" },
  receiptVal: {
    fontSize: 14,
    fontWeight: "600",
    color: "#103c5b",
    textAlign: "right",
    flexShrink: 1,
  },
  receiptKeyBold: { fontSize: 16, fontWeight: "700", color: "#103c5b" },
  receiptValBold: {
    fontSize: 18,
    fontWeight: "800",
    color: "#075782",
    textAlign: "right",
  },
  nightRow: {
    paddingVertical: 9,
    paddingHorizontal: 12,
    backgroundColor: "#f7fafc",
    borderBottomWidth: 1,
    borderBottomColor: "#edf3f8",
  },
  nightText: { fontSize: 13, lineHeight: 20, color: "#334155" },
  statusBanner: {
    padding: 12,
    borderRadius: 12,
    backgroundColor: "#f7fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
  },
  policyNote: {
    padding: 12,
    borderRadius: 10,
    backgroundColor: "#f7fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
  },
  policyCallout: {
    padding: 14,
    borderRadius: 12,
    backgroundColor: "#f0f7fc",
    borderWidth: 1,
    borderColor: "#bae6fd",
    gap: 4,
  },
  policyTitle: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.4,
    color: "#087fba",
  },
  confirmRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    padding: 14,
    borderRadius: 12,
    backgroundColor: "#f7fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
  },
});
