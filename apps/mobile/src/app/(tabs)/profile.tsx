import { BankPanel } from "@/components/bank-panel";
import { HydrationSafeIonicon as Ionicons } from "@/components/hydration-safe-icon";
import { MotionEntry } from "@/components/motion-entry";
import { PinTabs } from "@/components/pin-ui";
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
import { useMembership } from "@/context/membership";
import { useRealtime } from "@/hooks/use-realtime";
import { useResource } from "@/hooks/use-resource";
import { api } from "@/services/api";
import {
  MONETIZATION_ACCENTS,
  getTierPalette,
} from "@/services/monetization-helpers";
import type { Bank, Booking, MonetizationSummary, Post, User } from "@/services/types";
import { Image } from "expo-image";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import * as ImagePicker from "expo-image-picker";
import { router, type Href } from "expo-router";
import { useState } from "react";
import { Pressable, StyleSheet, Text, View } from "react-native";
function ProfileEditor({ user }: { user: User }) {
  const auth = useAuth();
  const action = useAction();
  const [name, setName] = useState(user.name);
  const [bio, setBio] = useState(user.bio);
  const [avatar, setAvatar] = useState(user.avatar);
  const [saved, setSaved] = useState(false);
  return (
    <Card>
      <Text style={styles.kicker}>CẬP NHẬT HỒ SƠ</Text>
      <Text style={ui.heading}>Thông tin cá nhân</Text>
      <Field label="Tên" value={name} onChangeText={setName} />
      <Field label="Giới thiệu" multiline value={bio} onChangeText={setBio} />
      <View style={styles.avatarEditorRow}>
        {!!avatar && (
          <Image
            source={{ uri: avatar }}
            style={styles.editorAvatar}
            contentFit="cover"
          />
        )}
        <Action
          secondary
          title="Chọn ảnh đại diện"
          disabled={action.busy}
          onPress={() =>
            action.run(async () => {
              const selected = await ImagePicker.launchImageLibraryAsync({
                mediaTypes: ["images"],
                allowsEditing: true,
                aspect: [1, 1],
                quality: 0.8,
              });
              if (selected.canceled) return;
              const image = ImageManipulator.manipulate(selected.assets[0].uri);
              image.resize({ width: 256, height: 256 });
              const rendered = await image.renderAsync();
              const result = await rendered.saveAsync({
                format: SaveFormat.JPEG,
                compress: 0.65,
                base64: true,
              });
              if (!result.base64 || result.base64.length > 199_970)
                throw new Error("Ảnh quá lớn, vui lòng chọn ảnh khác.");
              setAvatar(`data:image/jpeg;base64,${result.base64}`);
              setSaved(false);
            })
          }
        />
      </View>
      <ErrorText message={action.error} />
      {saved && (
        <View style={styles.savedBox}>
          <Text style={styles.savedText}>Đã lưu hồ sơ.</Text>
        </View>
      )}
      <Action
        title="Lưu hồ sơ"
        disabled={action.busy || !name.trim()}
        onPress={() =>
          action.run(async () => {
            const response = await api<{ user: User }>(
              `/auth/profile/${user.id}`,
              { method: "PUT", body: { name, bio, avatar } },
            );
            auth.updateUser(response.user);
            setSaved(true);
          })
        }
      />
    </Card>
  );
}

interface LegacyBooking {
  id: number;
  tourName?: string;
  hotelName?: string;
  status: string;
  bookingDate?: string;
  checkIn?: string;
  checkOut?: string;
  guests: number;
}

export default function Profile() {
  const { user, signOut } = useAuth();
  const membership = useMembership();
  const palette = getTierPalette(membership.tier);
  const [tab, setTab] = useState("trips");
  const bookings = useResource<Booking[]>(user ? "/booking/bookings" : null, 0, true);
  const bank = useResource<Bank>(user ? "/booking/bank" : null, 0, true);
  const posts = useResource<Post[]>(user ? `/posts/user/${user.id}` : null, 0, true);
  const tours = useResource<LegacyBooking[]>(
    user ? `/tour-bookings/user/${user.id}` : null,
    0,
    true,
  );
  const hotels = useResource<LegacyBooking[]>(
    user ? `/hotel-bookings/user/${user.id}` : null,
    0,
    true,
  );
  const follows = useResource<{ followers: number; following: number }>(
    user ? `/follows/stats/${user.id}` : null,
  );
  const monetization = useResource<MonetizationSummary>(
    user ? "/monetization/me" : null,
    0,
    true,
    user?.id,
  );
  const action = useAction();

  useRealtime(() => {
    bookings.reload();
    bank.reload();
    posts.reload();
  });

  const userInitial = user?.name?.trim().charAt(0).toUpperCase() || "T";
  const myBookingsCount =
    bookings.data?.filter((b) => b.ownerId === user?.id).length ?? 0;

  return (
    <Screen title="Hồ sơ của bạn" protected>
      {membership.isPremium && (
        <View
          style={{
            backgroundColor: palette.heroBg,
            borderRadius: 24,
            borderWidth: 2,
            borderColor: palette.heroBorder,
            padding: 22,
            gap: 12,
          }}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 8 }}>
            <Text style={{ color: palette.heroEyebrow, fontSize: 12, fontWeight: "900", letterSpacing: 1 }}>
              TRAVELAI EXCLUSIVE MEMBER CARD
            </Text>
            <View
              style={{
                backgroundColor: palette.ctaSecondaryBg,
                borderWidth: 1,
                borderColor: palette.ctaSecondaryBorder,
                paddingHorizontal: 12,
                paddingVertical: 4,
                borderRadius: 999,
              }}
            >
              <Text style={{ color: palette.ctaSecondaryText, fontSize: 12, fontWeight: "900" }}>
                {membership.badge} · {membership.planName}
              </Text>
            </View>
          </View>
          <Text style={{ color: palette.heroTitle, fontSize: 24, fontWeight: "900" }}>
            {user?.name || user?.email}
          </Text>
          {membership.expiresAt && (
            <Text style={{ color: palette.heroBody, fontSize: 14 }}>
              Hiệu lực đặc quyền đến: {serviceTime(membership.expiresAt)}
            </Text>
          )}
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10 }}>
            <View
              style={{
                flexGrow: 1,
                flexBasis: 130,
                backgroundColor: palette.heroSubBg,
                borderWidth: 1,
                borderColor: palette.heroBorder,
                borderRadius: 14,
                padding: 12,
              }}
            >
              <Text style={{ color: palette.heroStatLabel, fontSize: 11, fontWeight: "800" }}>
                CHIẾT KHẤU CỐ ĐỊNH
              </Text>
              <Text style={{ color: palette.heroStatValue, fontSize: 20, fontWeight: "900", marginTop: 3 }}>
                -{membership.discountPercent}%
              </Text>
            </View>
            <View
              style={{
                flexGrow: 1,
                flexBasis: 150,
                backgroundColor: palette.heroSubBg,
                borderWidth: 1,
                borderColor: palette.heroBorder,
                borderRadius: 14,
                padding: 12,
              }}
            >
              <Text style={{ color: palette.heroStatLabel, fontSize: 11, fontWeight: "800" }}>
                ĐÃ TIẾT KIỆM ĐẶT CHỖ
              </Text>
              <Text style={{ color: MONETIZATION_ACCENTS.savingsOnDark, fontSize: 18, fontWeight: "900", marginTop: 3 }}>
                {money(membership.totalSavedVnd)}
              </Text>
            </View>
            <View
              style={{
                flexGrow: 1,
                flexBasis: 130,
                backgroundColor: palette.heroSubBg,
                borderWidth: 1,
                borderColor: palette.heroBorder,
                borderRadius: 14,
                padding: 12,
              }}
            >
              <Text style={{ color: palette.heroStatLabel, fontSize: 11, fontWeight: "800" }}>
                AI & VIP CONCIERGE
              </Text>
              <Text style={{ color: palette.heroTitle, fontSize: 16, fontWeight: "800", marginTop: 4 }}>
                Không giới hạn
              </Text>
            </View>
          </View>
          <View style={{ flexDirection: "row", flexWrap: "wrap", gap: 10, marginTop: 2 }}>
            <Pressable
              accessibilityRole="button"
              onPress={() => router.push("/subscriptions")}
              style={{
                backgroundColor: palette.heroCtaBg,
                paddingHorizontal: 16,
                paddingVertical: 10,
                borderRadius: 12,
              }}
            >
              <Text style={{ color: palette.heroCtaText, fontWeight: "900", fontSize: 13 }}>
                👑 Quản lý gói · VIP Lounge & Quảng cáo →
              </Text>
            </Pressable>
          </View>
        </View>
      )}

      <Card section="profile-intro">
        <Text style={styles.kicker}>HỒ SƠ LỮ KHÁCH · TRAVELER DOSSIER</Text>
        <View style={styles.masthead}>
          {user?.avatar ? (
            <Image
              source={{ uri: user.avatar }}
              style={styles.mastheadAvatar}
              contentFit="cover"
            />
          ) : (
            <View style={styles.mastheadAvatarFallback}>
              <Text style={styles.mastheadInitial}>{userInitial}</Text>
            </View>
          )}
          <View style={styles.mastheadInfo}>
            <Text style={ui.heading}>
              {user?.name ? `Xin chào, ${user.name}` : "Góc hành trình của bạn"}
              {!membership.isPremium ? " · Hạng Cơ Bản (Free)" : ` · ${membership.badge}`}
            </Text>
            {!!user?.email && <Text style={styles.emailText}>{user.email}</Text>}
            <Text style={ui.text}>
              Lịch trình, thông tin cá nhân và những kỷ niệm chuyến đi — tất cả ở đây.
            </Text>
          </View>
        </View>

        {!membership.isPremium && (
          <View style={{ gap: 6, paddingTop: 4 }}>
            <Text style={ui.text}>
              AI hôm nay:{" "}
              {monetization.data
                ? `${monetization.data.aiQuota.usedToday}/${monetization.data.aiQuota.dailyLimit} lượt miễn phí`
                : "Giới hạn 10 lượt/ngày"}
              . Nâng cấp lên TravelAI Plus hoặc Explorer VIP để sở hữu Thẻ Đen, giảm trực tiếp 5%–10% mọi chuyến đi và mở khóa AI VIP Concierge!
            </Text>
            <Nav href="/subscriptions">
              ✨ Xem đặc quyền & Nâng cấp Hội viên VIP →
            </Nav>
          </View>
        )}

        <View style={styles.dossierMetrics}>
          <View style={styles.metricCell}>
            <Text style={styles.metricNumber}>{follows.data?.followers ?? 0}</Text>
            <Text style={styles.metricCaption}>Người theo dõi</Text>
          </View>
          <View style={styles.metricRule} />
          <View style={styles.metricCell}>
            <Text style={styles.metricNumber}>{follows.data?.following ?? 0}</Text>
            <Text style={styles.metricCaption}>Đang theo dõi</Text>
          </View>
          <View style={styles.metricRule} />
          <View style={styles.metricCell}>
            <Text style={styles.metricNumber}>{myBookingsCount}</Text>
            <Text style={styles.metricCaption}>Lịch trình</Text>
          </View>
        </View>
        <Text style={styles.followSummary}>
          {follows.data?.followers ?? 0} người theo dõi · đang theo dõi{" "}
          {follows.data?.following ?? 0} người
        </Text>
      </Card>

      <Card section="profile-tools">
        <View style={styles.toolsHeader}>
          <Ionicons name="compass-outline" size={20} color="#087fba" />
          <Text style={ui.heading}>Tài khoản và tiện ích</Text>
        </View>
        <View style={styles.navGrid}>
          <View style={styles.navTile}>
            <Nav href="/subscriptions">Gói VIP & Quảng cáo</Nav>
          </View>
          <View style={styles.navTile}>
            <Nav href={"/marketplace/checkout" as Href}>Đặt tour VNPay</Nav>
          </View>
          <View style={styles.navTile}>
            <Nav href={"/marketplace/premium" as Href}>Gói Premium</Nav>
          </View>
          <View style={styles.navTile}>
            <Nav href={"/marketplace/shop" as Href}>Shop Dashboard</Nav>
          </View>
          <View style={styles.navTile}>
            <Nav href="/messages">Tin nhắn</Nav>
          </View>
          <View style={styles.navTile}>
            <Nav href="/notifications">Thông báo</Nav>
          </View>
          <View style={styles.navTile}>
            <Nav href="/settings">Cài đặt</Nav>
          </View>
          <View style={styles.navTile}>
            <Nav href="/ai-chat">Trợ lý AI</Nav>
          </View>
          <View style={styles.navTile}>
            <Nav href="/policy">Chính sách</Nav>
          </View>
          {user?.role === "ADMIN" && (
            <View style={[styles.navTile, styles.navTileAdmin]}>
              <Nav href="/admin">Quản trị</Nav>
            </View>
          )}
        </View>
      </Card>

      <PinTabs
        value={tab}
        onChange={setTab}
        tabs={[
          { id: "trips", label: "Chuyến đi", icon: "compass-outline" },
          { id: "profile", label: "Hồ sơ", icon: "person-outline" },
          { id: "posts", label: "Bài viết", icon: "images-outline" },
          { id: "bank", label: "Ví thử nghiệm", icon: "wallet-outline" },
        ]}
      />
      {tab === "profile" && user && <ProfileEditor key={user.id} user={user} />}

      <ErrorText
        message={
          bookings.error ||
          bank.error ||
          posts.error ||
          follows.error ||
          tours.error ||
          hotels.error ||
          action.error
        }
      />

      {tab === "trips" && (
        <>
          {(["TOUR", "HOTEL"] as const).map((kind) => {
            const list = bookings.data?.filter(
              (booking) =>
                booking.ownerId === user?.id && booking.itinerary.kind === kind,
            );
            return (
              <View key={kind} style={styles.tripSection}>
                <MotionEntry section={`profile-${kind}`}>
                  <View style={styles.sectionHeader}>
                    <Text style={ui.heading}>
                      {kind === "TOUR" ? "Tour đã đặt" : "Khách sạn đã đặt"}
                    </Text>
                  </View>
                </MotionEntry>
                {list?.map((booking) => (
                  <Card key={booking.id}>
                    <View style={styles.tripTop}>
                      <Text style={[ui.heading, { flex: 1, minWidth: 0 }]}>
                        {booking.itinerary.name}
                      </Text>
                      <View style={styles.statusBadge}>
                        <Text style={styles.statusText}>{booking.status}</Text>
                      </View>
                    </View>
                    <Text style={ui.text}>
                      {booking.status} · {serviceTime(booking.itinerary.start)} ·{" "}
                      {booking.itinerary.selection.guests} khách
                    </Text>
                    <View style={styles.tripFooter}>
                      <Text style={styles.amountText}>
                        Tổng thanh toán {money(booking.totalPaid)}
                      </Text>
                      <Nav
                        href={{
                          pathname: "/bookings/[id]",
                          params: { id: booking.id },
                        }}
                      >
                        Quản lý lịch trình →
                      </Nav>
                    </View>
                  </Card>
                ))}
                {list?.length === 0 && (
                  <Card>
                    <Text style={ui.text}>Chưa có chuyến đi trong mục này.</Text>
                  </Card>
                )}
              </View>
            );
          })}
          {[...(tours.data || []), ...(hotels.data || [])].map((booking) => (
            <Card key={`${booking.tourName ? "T" : "H"}${booking.id}`}>
              <Text style={ui.heading}>
                {booking.tourName || booking.hotelName}
              </Text>
              <Text style={ui.text}>
                Hồ sơ cũ · {booking.status} ·{" "}
                {booking.bookingDate || booking.checkIn} · {booking.guests} khách
              </Text>
            </Card>
          ))}
        </>
      )}

      {tab === "bank" && <BankPanel data={bank.data} reload={bank.reload} />}

      {tab === "posts" && (
        <View style={styles.tripSection}>
          <View style={styles.sectionHeader}>
            <Text style={ui.heading}>Bài viết của tôi</Text>
          </View>
          {posts.data?.map((post) => (
            <Card key={post.id}>
              <Text style={styles.postContent}>{post.content}</Text>
              <View style={styles.tripFooter}>
                <View style={styles.statusBadge}>
                  <Text style={styles.statusText}>{post.status || "Đã đăng"}</Text>
                </View>
                <Nav href={{ pathname: "/feed", params: { edit: post.id } }}>
                  Xem và sửa bài viết
                </Nav>
              </View>
            </Card>
          ))}
          {posts.data?.length === 0 && (
            <Card>
              <Text style={ui.text}>
                Chưa có bài viết nào. Chia sẻ kỷ niệm đầu tiên của bạn trong cộng đồng.
              </Text>
            </Card>
          )}
        </View>
      )}

      <View style={styles.signOutRow}>
        <Action
          secondary
          title="Đăng xuất"
          disabled={action.busy}
          onPress={() => action.run(signOut)}
        />
      </View>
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
  masthead: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 16,
  },
  mastheadAvatar: {
    width: 72,
    height: 72,
    borderRadius: 36,
    borderWidth: 1,
    borderColor: "#dde7f0",
    backgroundColor: "#f8fafc",
  },
  mastheadAvatarFallback: {
    width: 72,
    height: 72,
    borderRadius: 36,
    backgroundColor: "#e6f4fb",
    borderWidth: 1,
    borderColor: "#cde6f5",
    alignItems: "center",
    justifyContent: "center",
  },
  mastheadInitial: {
    fontSize: 26,
    fontWeight: "800",
    color: "#075782",
  },
  mastheadInfo: {
    flex: 1,
    minWidth: 200,
    gap: 4,
  },
  emailText: {
    fontSize: 13,
    color: "#52667a",
    fontWeight: "600",
  },
  dossierMetrics: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f7fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 12,
    paddingVertical: 12,
  },
  metricCell: {
    flex: 1,
    alignItems: "center",
    gap: 2,
  },
  metricRule: {
    width: 1,
    height: 28,
    backgroundColor: "#dde7f0",
  },
  metricNumber: {
    fontSize: 20,
    fontWeight: "800",
    color: "#103c5b",
    fontVariant: ["tabular-nums"],
  },
  metricCaption: {
    fontSize: 12,
    color: "#52667a",
  },
  followSummary: {
    fontSize: 13,
    color: "#52667a",
  },
  toolsHeader: {
    flexDirection: "row",
    alignItems: "center",
    gap: 8,
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#dde7f0",
  },
  navGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
  },
  navTile: {
    backgroundColor: "#f8fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 2,
  },
  navTileAdmin: {
    backgroundColor: "#f0f9ff",
    borderColor: "#bae6fd",
  },
  avatarEditorRow: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    gap: 14,
  },
  editorAvatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    borderWidth: 1,
    borderColor: "#dde7f0",
  },
  savedBox: {
    backgroundColor: "#f0f9ff",
    borderWidth: 1,
    borderColor: "#bae6fd",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  savedText: {
    color: "#075782",
    fontWeight: "600",
    fontSize: 13,
  },
  tripSection: {
    gap: 14,
  },
  sectionHeader: {
    paddingBottom: 8,
    borderBottomWidth: 1,
    borderBottomColor: "#dde7f0",
  },
  tripTop: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  statusBadge: {
    backgroundColor: "#f0f8fd",
    borderWidth: 1,
    borderColor: "#cde6f5",
    borderRadius: 999,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  statusText: {
    fontSize: 12,
    fontWeight: "700",
    color: "#075782",
  },
  tripFooter: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 10,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: "#eef3f8",
  },
  amountText: {
    fontSize: 14,
    fontWeight: "700",
    color: "#103c5b",
    fontVariant: ["tabular-nums"],
  },
  postContent: {
    fontSize: 15,
    lineHeight: 24,
    color: "#334155",
  },
  signOutRow: {
    paddingTop: 8,
    alignSelf: "flex-start",
  },
});
