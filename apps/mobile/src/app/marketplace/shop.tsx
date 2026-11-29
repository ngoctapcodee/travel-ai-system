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
import type {
  MarketplaceShop,
  ShopRevenueResponse,
} from "@/services/marketplace";
import type { CatalogItem } from "@/services/types";
import { useState } from "react";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";

export default function ShopDashboardScreen() {
  const { width } = useWindowDimensions();
  const compact = !useHydrated() || width < 960;
  const myShop = useResource<MarketplaceShop>("/marketplace/shops/me", 0, true);
  const shopId = myShop.data?.id;
  const shopTours = useResource<CatalogItem[]>(
    shopId ? `/marketplace/shops/${shopId}/tours` : null,
    0,
    true,
  );
  const revenue = useResource<ShopRevenueResponse>(
    shopId ? `/marketplace/shops/${shopId}/revenue` : null,
    0,
    true,
  );
  const action = useAction();

  const [shopName, setShopName] = useState("");
  const [shopDesc, setShopDesc] = useState("");
  const [tourName, setTourName] = useState("");
  const [tourLocation, setTourLocation] = useState("");
  const [tourPrice, setTourPrice] = useState("1500000");
  const [payoutAmount, setPayoutAmount] = useState("");
  const [bankSummary, setBankSummary] = useState("");

  return (
    <Screen title="Shop Dashboard & Doanh thu" protected>
      {!myShop.data ? (
        <Card>
          <Text style={styles.kicker}>ĐỐI TÁC LỮ HÀNH</Text>
          <Text style={ui.heading}>Đăng ký hồ sơ Shop</Text>
          <Text style={ui.text}>
            Tạo shop để đăng bán tour và theo dõi ledger doanh thu nội bộ.
          </Text>
          <Field label="Tên shop" value={shopName} onChangeText={setShopName} />
          <Field
            label="Mô tả"
            multiline
            value={shopDesc}
            onChangeText={setShopDesc}
          />
          <ErrorText message={action.error} />
          <Action
            title="Tạo Shop"
            disabled={action.busy || !shopName.trim()}
            onPress={() =>
              action.run(async () => {
                await api("/marketplace/shops", {
                  method: "POST",
                  body: { name: shopName, description: shopDesc },
                });
                myShop.reload();
              })
            }
          />
        </Card>
      ) : (
        <View style={styles.container}>
          <Card>
            <Text style={styles.kicker}>PARTNER STUDIO · DOANH THU</Text>
            <View style={styles.shopHead}>
              <View style={{ flex: 1, minWidth: 0 }}>
                <Text style={ui.heading}>{myShop.data.name}</Text>
                <Text style={ui.text}>
                  Slug: {myShop.data.slug} · Trạng thái: {myShop.data.status}
                </Text>
              </View>
              <View style={styles.statusPill}>
                <Text style={styles.statusPillText}>{myShop.data.status}</Text>
              </View>
            </View>

            {revenue.data && (
              <>
                <View style={styles.kpiGrid}>
                  <View style={styles.kpiTile}>
                    <Text style={styles.kpiLabel}>Tổng booking</Text>
                    <Text style={styles.kpiValue}>
                      {revenue.data.totalBookings}
                    </Text>
                  </View>
                  <View style={styles.kpiTile}>
                    <Text style={styles.kpiLabel}>Tổng doanh thu ledger</Text>
                    <Text style={styles.kpiValue}>
                      {money(revenue.data.totalRevenue)}
                    </Text>
                  </View>
                  <View style={[styles.kpiTile, styles.kpiTileAccent]}>
                    <Text style={styles.kpiLabel}>
                      Số dư nội bộ khả dụng
                    </Text>
                    <Text style={[styles.kpiValue, { color: "#075782" }]}>
                      {money(revenue.data.availableBalance)}
                    </Text>
                  </View>
                </View>
                <View style={styles.disclaimerBox}>
                  <Text style={styles.disclaimer}>
                    {revenue.data.payoutDisclaimer}
                  </Text>
                </View>
              </>
            )}
          </Card>

          <View style={[styles.columns, compact && styles.columnsCompact]}>
            <View style={[styles.column, compact && styles.colFull]}>
              <Card>
                <Text style={styles.kicker}>DANH MỤC TOUR</Text>
                <Text style={ui.heading}>Thêm tour thuộc Shop</Text>
                <Field
                  label="Tên tour"
                  value={tourName}
                  onChangeText={setTourName}
                />
                <Field
                  label="Địa điểm"
                  value={tourLocation}
                  onChangeText={setTourLocation}
                />
                <Field
                  label="Giá (VND)"
                  value={tourPrice}
                  onChangeText={setTourPrice}
                  keyboardType="numeric"
                />
                <ErrorText message={action.error} />
                <Action
                  title="Đăng tour mới"
                  disabled={action.busy || !tourName.trim()}
                  onPress={() =>
                    action.run(async () => {
                      await api(`/marketplace/shops/${myShop.data!.id}/tours`, {
                        method: "POST",
                        body: {
                          name: tourName,
                          location: tourLocation,
                          price: Number(tourPrice),
                          durationDays: 2,
                          maxGuests: 15,
                        },
                      });
                      setTourName("");
                      shopTours.reload();
                    })
                  }
                />
                <View style={styles.list}>
                  {(shopTours.data || []).map((tour) => (
                    <View key={tour.id} style={styles.row}>
                      <Text style={styles.rowTitle}>{tour.name}</Text>
                      <Text style={styles.rowMeta}>
                        {money(tour.price)} · {tour.status}
                      </Text>
                    </View>
                  ))}
                </View>
              </Card>
            </View>

            <View style={[styles.column, compact && styles.colFull]}>
              <Card>
                <Text style={styles.kicker}>ĐỐI SOÁT RÚT TIỀN</Text>
                <Text style={ui.heading}>
                  Yêu cầu rút tiền (PoC Manual Review)
                </Text>
                <Field
                  label="Số tiền yêu cầu (VND)"
                  value={payoutAmount}
                  onChangeText={setPayoutAmount}
                  keyboardType="numeric"
                />
                <Field
                  label="Ghi chú tài khoản nhận (tùy chọn)"
                  value={bankSummary}
                  onChangeText={setBankSummary}
                />
                <Action
                  title="Gửi yêu cầu PENDING_REVIEW"
                  disabled={action.busy || !payoutAmount.trim()}
                  onPress={() =>
                    action.run(async () => {
                      await api(
                        `/marketplace/shops/${myShop.data!.id}/payout-requests`,
                        {
                          method: "POST",
                          body: {
                            amount: Number(payoutAmount),
                            bankSummary,
                          },
                        },
                      );
                      setPayoutAmount("");
                      revenue.reload();
                    })
                  }
                />
                <View style={styles.list}>
                  {(revenue.data?.payoutRequests || []).map((p) => (
                    <View key={p.id} style={styles.row}>
                      <Text style={styles.rowTitle}>
                        #{p.id} · {money(p.amount)} · {p.status}
                      </Text>
                      {!!p.adminNote && (
                        <Text style={ui.text}>Admin: {p.adminNote}</Text>
                      )}
                    </View>
                  ))}
                </View>
              </Card>
            </View>
          </View>
        </View>
      )}
    </Screen>
  );
}

const styles = StyleSheet.create({
  container: { gap: 20 },
  kicker: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: "#087fba",
  },
  shopHead: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 12,
  },
  statusPill: {
    backgroundColor: "#e6f4fb",
    borderWidth: 1,
    borderColor: "#bae6fd",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 5,
  },
  statusPillText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#075782",
  },
  kpiGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
    marginTop: 4,
  },
  kpiTile: {
    flexGrow: 1,
    flexBasis: 190,
    backgroundColor: "#f7fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 12,
    padding: 14,
    gap: 4,
  },
  kpiTileAccent: {
    backgroundColor: "#f0f9ff",
    borderColor: "#bae6fd",
  },
  kpiLabel: {
    fontSize: 12,
    fontWeight: "600",
    color: "#52667a",
  },
  kpiValue: {
    fontSize: 18,
    fontWeight: "800",
    color: "#103c5b",
    fontVariant: ["tabular-nums"],
  },
  disclaimerBox: {
    backgroundColor: "#fffbeb",
    borderWidth: 1,
    borderColor: "#fde68a",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  disclaimer: { color: "#92400e", fontSize: 12, lineHeight: 18 },
  columns: {
    flexDirection: "row",
    alignItems: "flex-start",
    gap: 24,
    width: "100%",
  },
  columnsCompact: {
    flexDirection: "column",
    gap: 20,
  },
  column: {
    flex: 1,
    minWidth: 0,
  },
  colFull: {
    width: "100%",
    flex: undefined,
  },
  list: { marginTop: 8 },
  row: {
    borderTopWidth: 1,
    borderTopColor: "#dde7f0",
    paddingVertical: 10,
    gap: 2,
  },
  rowTitle: {
    fontWeight: "700",
    color: "#103c5b",
    fontSize: 14,
    fontVariant: ["tabular-nums"],
  },
  rowMeta: {
    fontSize: 13,
    color: "#52667a",
    fontVariant: ["tabular-nums"],
  },
});
