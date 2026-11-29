import { MotionEntry } from "@/components/motion-entry";
import {
  Action,
  Card,
  ErrorText,
  Nav,
  Screen,
  ui,
  useAction,
} from "@/components/ui";
import { useAuth } from "@/context/auth";
import { useHydrated } from "@/hooks/use-hydrated";
import { useResource } from "@/hooks/use-resource";
import { api } from "@/services/api";
import type { Post, User } from "@/services/types";
import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, useWindowDimensions, View } from "react-native";

export default function Person() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const { user } = useAuth();
  const { width } = useWindowDimensions();
  const compact = !useHydrated() || width < 900;
  const person = useResource<Pick<User, "id" | "name" | "bio" | "avatar">>(
    user ? `/people/${id}` : null,
  );
  const posts = useResource<Post[]>(user ? `/posts/user/${id}` : null);
  const stats = useResource<{ followers: number; following: number }>(
    user ? `/follows/stats/${id}` : null,
  );
  const follow = useResource<{ following: boolean }>(
    user ? `/follows/check?followerId=${user.id}&followingId=${id}` : null,
  );
  const action = useAction();
  const initial = person.data?.name?.trim().charAt(0).toUpperCase() || "T";

  return (
    <Screen title={person.data?.name || "Hồ sơ công khai"} protected>
      <ErrorText
        message={
          person.error ||
          posts.error ||
          stats.error ||
          follow.error ||
          action.error
        }
      />
      <View style={[styles.layout, compact && styles.layoutCompact]}>
        {person.data && (
          <View style={[styles.dossierCol, compact && styles.colFull]}>
            <Card section="person-dossier">
              <Text style={styles.kicker}>HỒ SƠ LỮ KHÁCH</Text>
              <View style={styles.profileHead}>
                {person.data.avatar ? (
                  <Image
                    source={{ uri: person.data.avatar }}
                    style={styles.avatar}
                    contentFit="cover"
                  />
                ) : (
                  <View style={styles.avatarFallback}>
                    <Text style={styles.avatarInitial}>{initial}</Text>
                  </View>
                )}
                <View style={{ flex: 1, minWidth: 0 }}>
                  <Text style={styles.personName}>{person.data.name}</Text>
                  <Text style={styles.personRole}>Thành viên cộng đồng TravelAI</Text>
                </View>
              </View>

              {!!person.data.bio && (
                <Text style={styles.bio}>{person.data.bio}</Text>
              )}

              <View style={styles.metricStrip}>
                <View style={styles.metricBox}>
                  <Text style={styles.metricValue}>
                    {stats.data?.followers ?? 0}
                  </Text>
                  <Text style={styles.metricLabel}>Người theo dõi</Text>
                </View>
                <View style={styles.metricDivider} />
                <View style={styles.metricBox}>
                  <Text style={styles.metricValue}>
                    {stats.data?.following ?? 0}
                  </Text>
                  <Text style={styles.metricLabel}>Đang theo dõi</Text>
                </View>
              </View>

              <Text style={styles.summaryLine}>
                {stats.data?.followers ?? 0} người theo dõi · đang theo dõi{" "}
                {stats.data?.following ?? 0} người
              </Text>

              {String(user?.id) !== id && (
                <View style={styles.actions}>
                  <Action
                    title={follow.data?.following ? "Bỏ theo dõi" : "Theo dõi"}
                    disabled={action.busy}
                    onPress={() =>
                      action.run(async () => {
                        await api("/follows/toggle", {
                          method: "POST",
                          body: { followerId: user!.id, followingId: Number(id) },
                        });
                        follow.reload();
                        stats.reload();
                      })
                    }
                  />
                  <View style={styles.messageLinkWrap}>
                    <Nav href={{ pathname: "/messages", params: { peer: id } }}>
                      Nhắn tin
                    </Nav>
                  </View>
                </View>
              )}
            </Card>
          </View>
        )}

        <View style={[styles.storiesCol, compact && styles.colFull]}>
          <MotionEntry section="person-stories">
            <View style={styles.storiesHeader}>
              <Text style={styles.kicker}>NHẬT KÝ ĐÃ CHIA SẺ</Text>
              <Text style={ui.heading}>Câu chuyện hành trình</Text>
            </View>
          </MotionEntry>
          {posts.data?.length === 0 && (
            <Card>
              <Text style={ui.text}>Chưa có bài viết công khai nào.</Text>
            </Card>
          )}
          {posts.data?.map((post) => (
            <Card key={post.id}>
              <Text style={styles.postContent}>{post.content}</Text>
              {!!post.image && (
                <View style={styles.photoFrame}>
                  <Image
                    source={{ uri: post.image }}
                    contentFit="cover"
                    style={styles.postImage}
                  />
                </View>
              )}
            </Card>
          ))}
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
  dossierCol: {
    width: 340,
    flexShrink: 0,
  },
  storiesCol: {
    flex: 1,
    minWidth: 0,
    gap: 16,
  },
  colFull: {
    width: "100%",
  },
  kicker: {
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.2,
    color: "#087fba",
  },
  profileHead: {
    flexDirection: "row",
    alignItems: "center",
    gap: 14,
  },
  avatar: {
    width: 76,
    height: 76,
    borderRadius: 38,
    borderWidth: 1,
    borderColor: "#dde7f0",
    backgroundColor: "#f8fafc",
  },
  avatarFallback: {
    width: 76,
    height: 76,
    borderRadius: 38,
    backgroundColor: "#e6f4fb",
    borderWidth: 1,
    borderColor: "#cde6f5",
    alignItems: "center",
    justifyContent: "center",
  },
  avatarInitial: {
    fontSize: 26,
    fontWeight: "800",
    color: "#075782",
  },
  personName: {
    fontSize: 20,
    fontWeight: "800",
    color: "#103c5b",
    letterSpacing: -0.4,
  },
  personRole: {
    fontSize: 13,
    color: "#52667a",
    marginTop: 2,
  },
  bio: {
    fontSize: 15,
    lineHeight: 24,
    color: "#334155",
  },
  metricStrip: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#f7fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 12,
    paddingVertical: 12,
  },
  metricBox: {
    flex: 1,
    alignItems: "center",
    gap: 2,
  },
  metricDivider: {
    width: 1,
    height: 28,
    backgroundColor: "#dde7f0",
  },
  metricValue: {
    fontSize: 20,
    fontWeight: "800",
    color: "#103c5b",
    fontVariant: ["tabular-nums"],
  },
  metricLabel: {
    fontSize: 12,
    color: "#52667a",
  },
  summaryLine: {
    fontSize: 12,
    color: "#52667a",
  },
  actions: {
    gap: 10,
    paddingTop: 6,
    borderTopWidth: 1,
    borderTopColor: "#dde7f0",
  },
  messageLinkWrap: {
    alignItems: "center",
    borderWidth: 1,
    borderColor: "#d4e1ed",
    borderRadius: 10,
    backgroundColor: "#f8fafc",
  },
  storiesHeader: {
    gap: 4,
    paddingBottom: 10,
    borderBottomWidth: 1,
    borderBottomColor: "#dde7f0",
  },
  postContent: {
    fontSize: 16,
    lineHeight: 26,
    color: "#1e293b",
  },
  photoFrame: {
    width: "100%",
    aspectRatio: 16 / 10,
    borderRadius: 12,
    overflow: "hidden",
    backgroundColor: "#f1f5f9",
    borderWidth: 1,
    borderColor: "#dde7f0",
  },
  postImage: {
    width: "100%",
    height: "100%",
  },
});
