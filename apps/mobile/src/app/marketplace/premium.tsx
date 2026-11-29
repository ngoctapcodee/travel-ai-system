import { HydrationSafeIonicon as Ionicons } from "@/components/hydration-safe-icon";
import {
  Action,
  Card,
  ErrorText,
  money,
  Screen,
  ui,
  useAction,
} from "@/components/ui";
import { useHydrated } from "@/hooks/use-hydrated";
import { useResource } from "@/hooks/use-resource";
import { api } from "@/services/api";
import type {
  SubscriptionPlanRecord,
  UserSubscriptionRecord,
} from "@/services/marketplace";
import { Linking, StyleSheet, Text, useWindowDimensions, View } from "react-native";

interface MySubscriptionResponse {
  premium: boolean;
  adsDisabled: boolean;
  expiresAt?: string | null;
  activePlan?: SubscriptionPlanRecord | null;
  history: UserSubscriptionRecord[];
}

export default function PremiumScreen() {
  const { width } = useWindowDimensions();
  const compact = !useHydrated() || width < 820;
  const plans = useResource<SubscriptionPlanRecord[]>(
    "/marketplace/subscriptions/plans",
    0,
    true,
  );
  const status = useResource<MySubscriptionResponse>(
    "/marketplace/subscriptions/me",
    0,
    true,
  );
  const action = useAction();
  const isPremium = !!status.data?.premium;

  return (
    <Screen title="TravelAI Premium" protected>
      <Card>
        <Text style={styles.kicker}>TRẠNG THÁI HỘI VIÊN</Text>
        <View
          style={[
            styles.statusBanner,
            isPremium ? styles.statusBannerActive : styles.statusBannerFree,
          ]}
        >
          <View style={styles.statusIcon}>
            <Ionicons
              name={isPremium ? "sparkles" : "compass-outline"}
              size={22}
              color="#087fba"
            />
          </View>
          <View style={{ flex: 1, minWidth: 0, gap: 4 }}>
            <Text style={ui.heading}>Trạng thái gói của bạn</Text>
            <Text style={styles.status}>
              {isPremium
                ? "Đang sử dụng TravelAI Premium (Đã ẩn quảng cáo)"
                : "Tài khoản Free (Có hiển thị banner quảng cáo)"}
            </Text>
            {status.data?.expiresAt && (
              <Text style={styles.expiryText}>
                Hết hạn vào:{" "}
                {new Date(status.data.expiresAt).toLocaleString("vi-VN")}
              </Text>
            )}
          </View>
        </View>
        <View style={{ alignSelf: "flex-start" }}>
          <Action
            secondary
            title="Làm mới trạng thái gói"
            onPress={status.reload}
          />
        </View>
      </Card>

      <Card>
        <Text style={styles.kicker}>GÓI ĐẶC QUYỀN</Text>
        <Text style={ui.heading}>Chọn gói Premium</Text>
        <Text style={ui.text}>
          Thanh toán qua VNPay Sandbox. Gói Premium chỉ được kích hoạt sau khi server xác minh IPN hợp lệ.
        </Text>
        <ErrorText message={action.error} />
        <View style={[styles.planList, !compact && styles.planGrid]}>
          {(plans.data || []).map((plan) => (
            <View
              key={plan.code}
              style={[styles.planCard, !compact && styles.planCardDesktop]}
            >
              <View style={styles.planTop}>
                <Text style={styles.planCode}>{plan.code}</Text>
                <Text style={styles.planDuration}>{plan.durationDays} ngày</Text>
              </View>
              <Text style={styles.planTitle}>{plan.name}</Text>
              <Text style={styles.planPrice}>
                {money(plan.price)} / {plan.durationDays} ngày
              </Text>
              {!!plan.description && (
                <Text style={styles.planDesc}>{plan.description}</Text>
              )}
              <View style={styles.planSpacer} />
              <Action
                title={`Mua ${plan.name} qua VNPay`}
                disabled={action.busy}
                onPress={() =>
                  action.run(async () => {
                    const res = await api<{ paymentUrl: string }>(
                      "/marketplace/subscriptions/checkout",
                      {
                        method: "POST",
                        body: { planCode: plan.code, provider: "VNPAY" },
                      },
                    );
                    status.reload();
                    await Linking.openURL(res.paymentUrl);
                  })
                }
              />
            </View>
          ))}
        </View>
      </Card>

      <Card>
        <Text style={styles.kicker}>SỔ GIAO DỊCH</Text>
        <Text style={ui.heading}>Lịch sử đăng ký Premium</Text>
        {(status.data?.history || []).map((sub) => (
          <View key={sub.id} style={styles.historyRow}>
            <View style={styles.historyTop}>
              <Text style={styles.planTitle}>
                {sub.orderCode} · {sub.status}
              </Text>
              <Text style={styles.historyAmount}>{money(sub.amount)}</Text>
            </View>
            <Text style={ui.text}>Số tiền: {money(sub.amount)}</Text>
            {!!sub.auditNote && (
              <Text style={styles.muted}>Ghi chú: {sub.auditNote}</Text>
            )}
          </View>
        ))}
        {!(status.data?.history || []).length && (
          <Text style={ui.text}>Chưa có giao dịch Premium nào.</Text>
        )}
      </Card>
    </Screen>
  );
}

const styles = StyleSheet.create({
  kicker: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: "#087fba",
  },
  statusBanner: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 14,
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
  },
  statusBannerActive: {
    backgroundColor: "#f0f9ff",
    borderColor: "#bae6fd",
  },
  statusBannerFree: {
    backgroundColor: "#f7fafc",
    borderColor: "#dde7f0",
  },
  statusIcon: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#e6f4fb",
    alignItems: "center",
    justifyContent: "center",
  },
  status: { fontSize: 15, fontWeight: "700", color: "#075782", lineHeight: 22 },
  expiryText: {
    fontSize: 13,
    color: "#52667a",
    fontVariant: ["tabular-nums"],
  },
  planList: { gap: 14, marginTop: 6 },
  planGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
  },
  planCard: {
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 14,
    padding: 18,
    gap: 10,
    backgroundColor: "#f8fafc",
  },
  planCardDesktop: {
    flexGrow: 1,
    flexBasis: 280,
  },
  planTop: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  planCode: {
    fontSize: 11,
    fontWeight: "800",
    color: "#075782",
    backgroundColor: "#e6f4fb",
    paddingHorizontal: 9,
    paddingVertical: 3,
    borderRadius: 999,
    letterSpacing: 0.6,
  },
  planDuration: {
    fontSize: 12,
    fontWeight: "700",
    color: "#52667a",
    fontVariant: ["tabular-nums"],
  },
  planTitle: { fontSize: 16, fontWeight: "700", color: "#103c5b" },
  planPrice: {
    fontSize: 17,
    fontWeight: "800",
    color: "#087fba",
    fontVariant: ["tabular-nums"],
  },
  planDesc: { fontSize: 14, lineHeight: 21, color: "#52667a" },
  planSpacer: { flex: 1 },
  historyRow: {
    borderTopWidth: 1,
    borderTopColor: "#dde7f0",
    paddingVertical: 12,
    gap: 4,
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
  muted: { color: "#52667a", fontSize: 12, lineHeight: 18 },
});
