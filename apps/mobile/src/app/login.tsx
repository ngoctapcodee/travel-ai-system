import { HydrationSafeIonicon as Ionicons } from "@/components/hydration-safe-icon";
import { Action, ErrorText, Field } from "@/components/ui";
import { useAuth } from "@/context/auth";
import { useHydrated } from "@/hooks/use-hydrated";
import { useResource } from "@/hooks/use-resource";
import { api, ApiError } from "@/services/api";
import { landmarkImage } from "@/services/landmark-media";
import type { Place } from "@/services/types";
import { Image } from "expo-image";
import { LinearGradient } from "expo-linear-gradient";
import { router } from "expo-router";
import { useRef, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from "react-native";
import Animated, {
  FadeInDown,
  FadeInUp,
  useReducedMotion,
} from "react-native-reanimated";

type Mode = "login" | "register" | "forgot" | "verify" | "reset";

export default function Login() {
  const auth = useAuth();
  const [mode, setMode] = useState<Mode>("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [ticket, setTicket] = useState("");
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [busy, setBusy] = useState(false);
  const running = useRef(false);
  const { width } = useWindowDimensions();
  const compact = !useHydrated() || width < 900;
  const reduced = useReducedMotion();
  const places = useResource<Place[]>("/places");
  const cover = places.data?.find((place) => !!place.imageUrl);

  const heading =
    mode === "login"
      ? "Chào mừng quay trở lại"
      : mode === "register"
        ? "Bắt đầu hành trình mới"
        : mode === "forgot"
          ? "Quên mật khẩu?"
          : mode === "verify"
            ? "Kiểm tra email của bạn"
            : "Tạo mật khẩu mới";
  const description =
    mode === "login"
      ? "Đăng nhập để tiếp tục những chuyến đi của bạn."
      : mode === "register"
        ? "Tạo tài khoản để khám phá và lưu những trải nghiệm đáng nhớ."
        : mode === "forgot"
          ? "Nhập email đã đăng ký. Chúng tôi sẽ gửi mã xác nhận nếu tài khoản tồn tại."
          : mode === "verify"
            ? "Nhập mã gồm 6 chữ số được gửi đến email đã đăng ký."
            : "Mã đã được xác nhận. Hãy nhập mật khẩu mới cho tài khoản của bạn.";

  function changeMode(next: Mode) {
    setMode(next);
    setError("");
    setNotice("");
    setPassword("");
    setConfirmation("");
    setCode("");
    setTicket("");
  }

  async function run(work: () => Promise<void>) {
    if (running.current) return;
    running.current = true;
    setBusy(true);
    setError("");
    try {
      await work();
    } catch (failure) {
      setError(
        mode === "login" && failure instanceof ApiError && failure.status === 401
          ? "Email hoặc mật khẩu chưa đúng, hoặc tài khoản đã bị khóa. Vui lòng kiểm tra lại."
          : failure instanceof Error
            ? failure.message
            : "Không thể hoàn tất yêu cầu.",
      );
    } finally {
      running.current = false;
      setBusy(false);
    }
  }

  return (
    <ScrollView
      style={styles.page}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={styles.outer}
    >
      <View style={[styles.layout, compact && styles.layoutCompact]}>
        <Animated.View
          entering={reduced ? undefined : FadeInUp.duration(500)}
          style={[styles.formSide, compact && styles.formSideCompact]}
        >
          <View style={styles.form}>
            <View style={styles.brand}>
              <View style={styles.logo}>
                <Ionicons name="compass" color="#ffffff" size={21} />
              </View>
              <View>
                <Text style={styles.brandName}>
                  Travel<Text style={styles.accent}>AI</Text>
                </Text>
                <Text style={styles.brandTag}>TẠP CHÍ & HÀNH TRÌNH VIỆT NAM</Text>
              </View>
            </View>

            <View style={styles.headerBlock}>
              <Text style={styles.kicker}>CÙNG BẠN KHÁM PHÁ</Text>
              <Text style={styles.heading}>{heading}</Text>
              <Text style={styles.description}>{description}</Text>
            </View>

            <View style={styles.fields}>
              {mode === "register" && (
                <Field
                  label="Họ và tên"
                  placeholder="Tên của bạn"
                  value={name}
                  onChangeText={setName}
                  autoComplete="name"
                />
              )}
              {mode === "verify" || mode === "reset" ? (
                <View style={styles.emailPill}>
                  <Text style={styles.muted}>Email: {email.trim()}</Text>
                </View>
              ) : (
                <Field
                  label="Địa chỉ email"
                  placeholder="ban@example.com"
                  value={email}
                  onChangeText={setEmail}
                  autoCapitalize="none"
                  keyboardType="email-address"
                  autoComplete="email"
                />
              )}
              {mode === "verify" && (
                <Field
                  label="Mã xác nhận"
                  placeholder="6 chữ số"
                  value={code}
                  onChangeText={setCode}
                  keyboardType="number-pad"
                  autoComplete="one-time-code"
                  maxLength={6}
                />
              )}
              {(mode === "login" ||
                mode === "register" ||
                mode === "reset") && (
                <Field
                  label={mode === "reset" ? "Mật khẩu mới" : "Mật khẩu"}
                  placeholder={
                    mode === "login" ? "Nhập mật khẩu" : "Ít nhất 8 ký tự"
                  }
                  value={password}
                  onChangeText={setPassword}
                  secureTextEntry
                  autoComplete={
                    mode === "login" ? "current-password" : "new-password"
                  }
                />
              )}
              {mode === "reset" && (
                <Field
                  label="Xác nhận mật khẩu mới"
                  placeholder="Nhập lại mật khẩu"
                  value={confirmation}
                  onChangeText={setConfirmation}
                  secureTextEntry
                  autoComplete="new-password"
                />
              )}
              {mode === "login" && (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => changeMode("forgot")}
                  style={styles.forgot}
                >
                  <Text style={styles.link}>Quên mật khẩu?</Text>
                </Pressable>
              )}
              <ErrorText message={error} />
              {!!notice && (
                <View style={styles.noticeBox}>
                  <Text accessibilityRole="status" style={styles.notice}>
                    {notice}
                  </Text>
                </View>
              )}
              {mode === "login" || mode === "register" ? (
                <Action
                  title={
                    busy
                      ? "Đang xử lý…"
                      : mode === "login"
                        ? "Đăng nhập"
                        : "Tạo tài khoản"
                  }
                  disabled={
                    busy ||
                    !email.trim() ||
                    !password ||
                    (mode === "register" && !name.trim())
                  }
                  onPress={() =>
                    void run(async () => {
                      await auth.signIn(
                        email.trim(),
                        password,
                        mode === "register" ? name.trim() : undefined,
                      );
                      setPassword("");
                      router.replace("/profile");
                    })
                  }
                />
              ) : mode === "forgot" ? (
                <Action
                  title={busy ? "Đang gửi…" : "Gửi mã xác nhận"}
                  disabled={busy || !email.trim()}
                  onPress={() =>
                    void run(async () => {
                      const result = await api<{ message: string }>(
                        "/auth/password-reset/request",
                        { method: "POST", body: { email: email.trim() } },
                      );
                      setMode("verify");
                      setNotice(result.message);
                    })
                  }
                />
              ) : mode === "verify" ? (
                <Action
                  title={busy ? "Đang xác nhận…" : "Xác nhận mã"}
                  disabled={busy || !/^[0-9]{6}$/.test(code)}
                  onPress={() =>
                    void run(async () => {
                      const result = await api<{ ticket: string }>(
                        "/auth/password-reset/verify",
                        { method: "POST", body: { email: email.trim(), code } },
                      );
                      setTicket(result.ticket);
                      setCode("");
                      setNotice("");
                      setMode("reset");
                    })
                  }
                />
              ) : (
                <Action
                  title={busy ? "Đang xác nhận…" : "Đặt lại mật khẩu"}
                  disabled={
                    busy ||
                    !ticket ||
                    password.length < 8 ||
                    password !== confirmation
                  }
                  onPress={() =>
                    void run(async () => {
                      const result = await api<{ message: string }>(
                        "/auth/password-reset/confirm",
                        {
                          method: "POST",
                          body: {
                            email: email.trim(),
                            ticket,
                            newPassword: password,
                            confirmPassword: confirmation,
                          },
                        },
                      );
                      changeMode("login");
                      setNotice(result.message);
                    })
                  }
                />
              )}
              {busy && <ActivityIndicator color="#087fba" />}
            </View>

            <View style={styles.switchDivider} />

            <View style={styles.switchRow}>
              {mode === "login" ? (
                <>
                  <Text style={styles.muted}>Chưa có tài khoản? </Text>
                  <Pressable
                    accessibilityRole="button"
                    accessibilityLabel="Đăng ký tài khoản"
                    onPress={() => changeMode("register")}
                  >
                    <Text style={styles.link}>Đăng ký ngay</Text>
                  </Pressable>
                </>
              ) : (
                <>
                  <Text style={styles.muted}>
                    {mode === "register" ? "Đã có tài khoản? " : ""}
                  </Text>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => changeMode("login")}
                  >
                    <Text style={styles.link}>Quay lại đăng nhập</Text>
                  </Pressable>
                </>
              )}
            </View>
            {(mode === "verify" || mode === "reset") && (
              <Pressable
                accessibilityRole="button"
                onPress={() => changeMode("forgot")}
                style={styles.resendRow}
              >
                <Text style={styles.link}>Gửi lại mã</Text>
              </Pressable>
            )}
          </View>
        </Animated.View>

        {!compact && (
          <Animated.View
            entering={reduced ? undefined : FadeInDown.delay(100).duration(600)}
            style={styles.art}
          >
            <LinearGradient
              colors={["#087fba", "#075782", "#103c5b"]}
              style={StyleSheet.absoluteFill}
            />
            {!!cover?.imageUrl && (
              <Image
                source={landmarkImage(cover)}
                contentFit="cover"
                style={StyleSheet.absoluteFill}
              />
            )}
            <LinearGradient
              colors={["rgba(16,60,91,0.12)", "rgba(16,60,91,0.88)"]}
              style={StyleSheet.absoluteFill}
            />
            <View style={styles.artText}>
              <View style={styles.artBadge}>
                <Ionicons name="sparkles" size={15} color="#bae6fd" />
                <Text style={styles.artBadgeText}>KHÁM PHÁ CÙNG TRAVELAI</Text>
              </View>
              <Text style={styles.artTitle}>
                Hành trình của bạn bắt đầu từ đây.
              </Text>
              <Text style={styles.artSubtitle}>
                Tìm cảm hứng, lưu kỷ niệm và khám phá những điểm đến đặc sắc trên khắp Việt Nam.
              </Text>
              <View style={styles.artCreditBar}>
                <Text style={styles.artLocation}>
                  ⌖ {cover?.name || "Di sản & thiên nhiên Việt Nam"}
                </Text>
                {!!cover?.province && (
                  <Text style={styles.artProvince}>{cover.province}</Text>
                )}
              </View>
            </View>
          </Animated.View>
        )}
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page: { flex: 1, backgroundColor: "#ffffff" },
  outer: { flexGrow: 1 },
  layout: {
    flex: 1,
    flexDirection: "row",
    maxWidth: 1520,
    width: "100%",
    alignSelf: "center",
  },
  layoutCompact: { flexDirection: "column" },
  formSide: {
    flex: 1,
    justifyContent: "center",
    paddingHorizontal: 32,
    paddingVertical: 48,
  },
  formSideCompact: {
    paddingHorizontal: 20,
    paddingVertical: 32,
  },
  form: {
    width: "100%",
    maxWidth: 440,
    alignSelf: "center",
    gap: 12,
  },
  brand: {
    flexDirection: "row",
    alignItems: "center",
    gap: 12,
    marginBottom: 24,
  },
  logo: {
    width: 42,
    height: 42,
    borderRadius: 12,
    backgroundColor: "#087fba",
    alignItems: "center",
    justifyContent: "center",
  },
  brandName: {
    fontSize: 23,
    fontWeight: "900",
    color: "#103c5b",
    letterSpacing: -0.5,
  },
  brandTag: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1,
    color: "#52667a",
    marginTop: 1,
  },
  accent: { color: "#087fba" },
  headerBlock: {
    gap: 6,
  },
  kicker: {
    color: "#087fba",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.3,
  },
  heading: {
    fontSize: 34,
    lineHeight: 41,
    fontWeight: "800",
    letterSpacing: -0.9,
    color: "#103c5b",
  },
  description: {
    fontSize: 15,
    lineHeight: 24,
    color: "#52667a",
  },
  fields: { gap: 15, marginTop: 14 },
  emailPill: {
    backgroundColor: "#f7fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 10,
  },
  forgot: { alignSelf: "flex-end" },
  link: {
    color: "#075782",
    fontSize: 14,
    fontWeight: "700",
    paddingVertical: 6,
  },
  noticeBox: {
    backgroundColor: "#f0fdf4",
    borderWidth: 1,
    borderColor: "#bbf7d0",
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 10,
  },
  notice: { color: "#15803d", fontSize: 14, lineHeight: 21 },
  switchDivider: {
    height: 1,
    backgroundColor: "#dde7f0",
    marginTop: 16,
  },
  switchRow: {
    flexDirection: "row",
    justifyContent: "center",
    alignItems: "center",
    marginTop: 6,
    flexWrap: "wrap",
  },
  resendRow: {
    alignSelf: "center",
  },
  muted: { color: "#52667a", fontSize: 14 },
  art: {
    flex: 1.05,
    margin: 20,
    minHeight: 620,
    borderRadius: 16,
    borderWidth: 1,
    borderColor: "#dde7f0",
    overflow: "hidden",
    justifyContent: "flex-end",
  },
  artText: {
    padding: 44,
    gap: 14,
  },
  artBadge: {
    flexDirection: "row",
    gap: 8,
    alignItems: "center",
    alignSelf: "flex-start",
    backgroundColor: "rgba(16,60,91,0.55)",
    borderWidth: 1,
    borderColor: "rgba(186,230,253,0.35)",
    borderRadius: 999,
    paddingHorizontal: 12,
    paddingVertical: 6,
  },
  artBadgeText: {
    color: "#e0f2fe",
    fontSize: 11,
    fontWeight: "800",
    letterSpacing: 1.1,
  },
  artTitle: {
    color: "#ffffff",
    fontWeight: "800",
    fontSize: 38,
    lineHeight: 46,
    letterSpacing: -0.9,
  },
  artSubtitle: {
    color: "#e2eef8",
    fontSize: 16,
    lineHeight: 25,
    maxWidth: 440,
  },
  artCreditBar: {
    marginTop: 10,
    paddingTop: 14,
    borderTopWidth: 1,
    borderTopColor: "rgba(255,255,255,0.22)",
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    gap: 12,
  },
  artLocation: {
    color: "#ffffff",
    fontWeight: "700",
    fontSize: 14,
  },
  artProvince: {
    color: "#bae6fd",
    fontSize: 13,
    fontWeight: "600",
  },
});
