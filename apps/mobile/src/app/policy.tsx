import { StyleSheet, Text, View } from "react-native";
import { Card, Screen, ui } from "@/components/ui";

export default function Policy() {
  return (
    <Screen
      title="Chính sách đặt chỗ SIMULATED"
      eyebrow="QUY ĐỊNH & MINH BẠCH · TRAVELAI"
      subtitle="Tổng hợp quy tắc xác nhận, hoàn hủy và đổi lịch được áp dụng thống nhất trên hệ thống."
    >
      <View style={s.highlights}>
        <View style={s.statCard}>
          <Text style={s.statValue}>SIMULATED</Text>
          <Text style={s.statLabel}>Mọi giao dịch thanh toán & hoàn tiền</Text>
        </View>
        <View style={s.statCard}>
          <Text style={s.statValue}>65% / 35%</Text>
          <Text style={s.statLabel}>Hoàn tiền / Phí giữ khi hủy tự nguyện</Text>
        </View>
        <View style={s.statCard}>
          <Text style={s.statValue}>20%</Text>
          <Text style={s.statLabel}>Phí đổi lịch trên giá đặt ban đầu</Text>
        </View>
      </View>

      <Card>
        <View style={s.chapter}>
          <Text style={ui.eyebrow}>01 · QUY TRÌNH XÁC NHẬN</Text>
          <Text style={ui.heading}>Trước khi thanh toán</Text>
          <View style={ui.divider} />
          <Text style={ui.text}>
            Bạn cần xem và xác nhận dịch vụ, thời gian, số khách, ghế hoặc
            phòng, tổng tiền và chính sách. Tất cả thanh toán, số dư và hoàn
            tiền đều là SIMULATED.
          </Text>
        </View>
      </Card>

      <Card>
        <View style={s.chapter}>
          <Text style={ui.eyebrow}>02 · ĐIỀU KIỆN HOÀN TIỀN</Text>
          <Text style={ui.heading}>Hủy đặt chỗ</Text>
          <View style={ui.divider} />
          <Text style={ui.text}>
            Hủy tự nguyện hợp lệ được hoàn 65% số tiền SIMULATED đã thanh toán
            và giữ lại 35% phí SIMULATED. Khi quản trị hủy vì không cung cấp
            được dịch vụ, số tiền SIMULATED được hoàn 100%. Điều kiện và thời
            hạn cụ thể được hiển thị trong đặt chỗ.
          </Text>
        </View>
      </Card>

      <Card>
        <View style={s.chapter}>
          <Text style={ui.eyebrow}>03 · THAY ĐỔI LỊCH TRÌNH</Text>
          <Text style={ui.heading}>Đổi lịch</Text>
          <View style={ui.divider} />
          <Text style={ui.text}>
            Đổi lịch thành công có phí SIMULATED bằng 20% số tiền đặt ban đầu.
            Chênh lệch dương chỉ áp dụng cho ngày dịch vụ mới thuộc ngày lễ
            chính thức Việt Nam; không hoàn chênh lệch âm. Tổng tiền và điều
            kiện được hiển thị trước khi xác nhận.
          </Text>
        </View>
      </Card>
    </Screen>
  );
}

const s = StyleSheet.create({
  highlights: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 14,
  },
  statCard: {
    flexBasis: 200,
    flexGrow: 1,
    padding: 18,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dde7f0",
    backgroundColor: "#ffffff",
    gap: 4,
  },
  statValue: {
    fontSize: 22,
    fontWeight: "800",
    color: "#087fba",
    letterSpacing: -0.4,
  },
  statLabel: {
    fontSize: 13,
    lineHeight: 20,
    color: "#52667a",
  },
  chapter: { gap: 10 },
});
