import { MotionEntry } from "@/components/motion-entry";
import { MotionScroll } from "@/components/motion-scroll";
import { Image } from "expo-image";
import { HydrationSafeIonicon as Ionicons } from "@/components/hydration-safe-icon";
import { Link, useFocusEffect } from "expo-router";
import { api, sessionToken } from "@/services/api";
import type { AiQuotaStatus, Place } from "@/services/types";
import * as Linking from "expo-linking";
import * as ImagePicker from "expo-image-picker";
import { ImageManipulator, SaveFormat } from "expo-image-manipulator";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Platform,
  Pressable,
  StyleSheet,
  Switch,
  TextInput,
  Text,
  useWindowDimensions,
  View,
} from "react-native";

import { useSafeAreaInsets } from "react-native-safe-area-context";

import { CapturePhoto } from "@/components/capture-photo";
import { LiveScan } from "@/components/live-scan";
import { useTheme } from "@/context/theme";
import { recognizeImage, type RecognitionResult } from "@/services/recognition";
import { searchPlaces } from "@/services/place-search";
import { useHydrated } from "@/hooks/use-hydrated";

export default function RecognitionScreen() {
  const insets = useSafeAreaInsets();
  const { width } = useWindowDimensions();
  const { tokens } = useTheme();
  const hydrated = useHydrated();
  const wide = hydrated && width >= 900;
  const compact = !hydrated || width < 600;

  const [uri, setUri] = useState<string | null>(null);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<RecognitionResult | null>(null);
  const [matchedPlace, setMatchedPlace] = useState<Place | null>(null);
  const [manualOpen, setManualOpen] = useState(false);
  const [places, setPlaces] = useState<Place[] | null>(null);
  const [placeQuery, setPlaceQuery] = useState("");
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(null);
  const [placeError, setPlaceError] = useState("");
  const [placesBusy, setPlacesBusy] = useState(false);
  const [showLiveScan, setShowLiveScan] = useState(false);
  const [showCamera, setShowCamera] = useState(false);
  const pending = useRef<AbortController | null>(null);

  useEffect(() => () => pending.current?.abort(), []);
  useFocusEffect(
    useCallback(
      () => () => {
        pending.current?.abort();
        setShowCamera(false);
        setShowLiveScan(false);
      },
      [],
    ),
  );

  async function chooseImage() {
    if (busy) return;
    setBusy(true);
    setError("");
    try {
      const selection = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 0.85,
      });
      if (selection.canceled) return;
      const asset = selection.assets[0];
      await prepareImage(asset.uri, asset.width, asset.height);
    } catch (failure) {
      setError(
        failure instanceof Error ? failure.message : "Không mở được ảnh.",
      );
    } finally {
      setBusy(false);
    }
  }

  async function prepareImage(imageUri: string, imageWidth: number, imageHeight: number) {
    const asset = { uri: imageUri, width: imageWidth, height: imageHeight };
    const context = ImageManipulator.manipulate(asset.uri);
    if (Math.max(asset.width, asset.height) > 1600) {
      context.resize(
        asset.width >= asset.height
          ? { width: 1600, height: null }
          : { width: null, height: 1600 },
      );
    }
    const rendered = await context.renderAsync();
    const prepared = await rendered.saveAsync({
      format: SaveFormat.JPEG,
      compress: 0.85,
    });
    setUri(prepared.uri);
    setConsent(false);
    setResult(null);
    setMatchedPlace(null);
    setSelectedPlace(null);
    setManualOpen(false);
    setPlaceQuery("");
  }

  async function recognize() {
    if (!uri || !consent || busy) return;
    const controller = new AbortController();
    pending.current = controller;
    setBusy(true);
    setError("");
    setResult(null);
    setMatchedPlace(null);
    setSelectedPlace(null);
    setManualOpen(false);
    setPlaceQuery("");
    const timeout = setTimeout(() => controller.abort(), 90_000);
    try {
      const hasSession = Boolean(sessionToken());
      let quotaUnlimited = false;
      if (hasSession) {
        const quota = await api<AiQuotaStatus>("/monetization/ai-quota", {
          signal: controller.signal,
        });
        quotaUnlimited = quota.unlimited;
        if (!quota.unlimited && (quota.remaining ?? 0) <= 0) {
          throw new Error(
            `Bạn đã dùng hết ${quota.dailyLimit ?? 10} lượt AI miễn phí hôm nay. Nâng cấp gói TravelAI Plus hoặc Explorer VIP để mở không giới hạn.`,
          );
        }
      }
      const response = await recognizeImage(uri, controller.signal);
      if (hasSession && !quotaUnlimited) {
        await api<AiQuotaStatus>("/monetization/ai-quota/consume", {
          method: "POST",
          signal: controller.signal,
        });
      }
      if (!controller.signal.aborted) {
        setResult(response);
        if (response.landmarkCode && response.recognitionStatus === "identified") {
          try {
            const place = await api<Place>(
              `/places/resolve?landmarkCode=${encodeURIComponent(response.landmarkCode)}`,
              { signal: controller.signal },
            );
            if (!controller.signal.aborted) setMatchedPlace(place);
          } catch {
            if (!controller.signal.aborted) {
              setError("Không tải được danh mục địa điểm từ backend.");
            }
          }
        }
      }
    } catch (failure) {
      if (pending.current === controller) {
        setError(
          controller.signal.aborted
            ? "Yêu cầu đã dừng hoặc quá thời gian. Bạn có thể thử lại."
            : failure instanceof Error
              ? failure.message
              : "Không kết nối được AI Service.",
        );
      }
    } finally {
      clearTimeout(timeout);
      if (pending.current === controller) {
        pending.current = null;
        setBusy(false);
      }
    }
  }

  async function openPlacePicker() {
    setManualOpen(true);
    setSelectedPlace(null);
    setPlaceError("");
    if (places) return;
    setPlacesBusy(true);
    try {
      const data = await api<Place[]>("/places");
      if (!Array.isArray(data)) {
        throw new Error("Danh mục địa điểm không hợp lệ.");
      }
      setPlaces(
        data.filter(
          (place) => typeof place?.id === "number" && typeof place.name === "string",
        ),
      );
    } catch {
      setPlaceError("Không tải được danh mục địa điểm. Vui lòng thử lại.");
    } finally {
      setPlacesBusy(false);
    }
  }

  function changeConsent(value: boolean) {
    setConsent(value);
    if (!value) pending.current?.abort();
  }

  const displayFont =
    Platform.OS === "web"
      ? ({ fontFamily: "var(--font-display)" } as unknown as object)
      : null;

  const secondaryStyle = {
    backgroundColor: tokens.surfaceAlt,
    borderColor: tokens.border,
    borderRadius: tokens.radiusMd,
  };
  const secondaryFullStyle = {
    backgroundColor: tokens.surface,
    borderColor: tokens.border,
    borderRadius: tokens.radiusMd,
  };

  return (
    <MotionScroll
      style={[styles.screen, { backgroundColor: tokens.bg }]}
      contentContainerStyle={[
        styles.content,
        compact && styles.contentCompact,
        { paddingTop: insets.top + 28, paddingBottom: insets.bottom + 100 },
      ]}
    >
      <MotionEntry section="detection-intro">
        <View style={[styles.hero, { borderBottomColor: tokens.border }]}>
          <View style={styles.heroHeaderRow}>
            <View
              style={[
                styles.heroIcon,
                {
                  backgroundColor: tokens.accentSoft,
                  borderColor: tokens.border,
                  borderRadius: tokens.radiusMd,
                },
              ]}
            >
              <Ionicons name="sparkles-outline" size={22} color={tokens.accent} />
            </View>
            <Text style={[styles.eyebrow, { color: tokens.accent }]}>
              TRÍ TUỆ NHÂN TẠO · THỊ GIÁC ĐỊA DANH
            </Text>
          </View>
          <Text
            style={[
              styles.heading,
              { color: tokens.ink },
              displayFont,
              compact && styles.headingCompact,
            ]}
          >
            Khám phá qua hình ảnh
          </Text>
          <Text style={[styles.body, { color: tokens.inkMuted }]}>
            Một bức ảnh có thể mở ra cả hành trình. Chọn ảnh hoặc chụp một địa
            điểm để TravelAI giúp bạn khám phá.
          </Text>
        </View>
      </MotionEntry>

      <View style={[styles.studioGrid, wide && styles.studioGridWide]}>
        <View style={styles.studioCol}>
          <MotionEntry section="detection-upload">
            <View
              style={[
                styles.upload,
                {
                  borderColor: tokens.border,
                  backgroundColor: tokens.surface,
                  borderRadius: tokens.radiusLg,
                },
              ]}
            >
              <View
                style={[
                  styles.uploadBadge,
                  {
                    backgroundColor: tokens.accentSoft,
                    borderColor: tokens.border,
                    borderRadius: tokens.radiusMd,
                  },
                ]}
              >
                <Ionicons name="images-outline" size={28} color={tokens.accent} />
              </View>
              <Text style={[styles.title, { color: tokens.ink }, displayFont]}>
                Bắt đầu với một bức ảnh
              </Text>
              <Text style={[styles.helper, { color: tokens.inkMuted }]}>
                Ảnh địa danh, thiên nhiên, món ăn hoặc vật phẩm văn hóa
              </Text>
              <View style={styles.actions}>
                <Pressable
                  accessibilityRole="button"
                  style={[
                    styles.primary,
                    { backgroundColor: tokens.accent, borderRadius: tokens.radiusMd },
                    busy && { opacity: 0.45 },
                  ]}
                  disabled={busy}
                  onPress={() => chooseImage()}
                >
                  <Ionicons name="image-outline" size={18} color={tokens.onAccent} />
                  <Text style={[styles.primaryText, { color: tokens.onAccent }]}>
                    Chọn ảnh từ thiết bị
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  style={[styles.secondary, secondaryStyle, busy && { opacity: 0.45 }]}
                  disabled={busy}
                  onPress={() => {
                    setShowLiveScan(false);
                    setShowCamera(true);
                  }}
                >
                  <Ionicons name="camera-outline" size={18} color={tokens.ink} />
                  <Text style={[styles.secondaryText, { color: tokens.ink }]}>
                    Mở camera chụp ngay
                  </Text>
                </Pressable>
              </View>
            </View>
          </MotionEntry>

          {showCamera && (
            <CapturePhoto
              onSelect={prepareImage}
              onClose={() => setShowCamera(false)}
            />
          )}

          <Pressable
            accessibilityRole="button"
            style={[styles.secondaryFull, secondaryFullStyle]}
            onPress={() => setShowLiveScan(!showLiveScan)}
          >
            <Ionicons name="scan-outline" size={18} color={tokens.accent} />
            <Text style={[styles.secondaryText, { color: tokens.ink }]}>
              {showLiveScan ? "Đóng quét camera" : "Quét camera trực tiếp"}
            </Text>
          </Pressable>
          {showLiveScan && <LiveScan />}
        </View>

        <View style={styles.studioCol}>
          <View
            style={[
              styles.panel,
              {
                backgroundColor: tokens.surface,
                borderColor: tokens.border,
                borderRadius: tokens.radiusLg,
              },
            ]}
          >
            <Text style={[styles.panelEyebrow, { color: tokens.accent }]}>
              XEM TRƯỚC & XÁC NHẬN QUYỀN RIÊNG TƯ
            </Text>
            {uri ? (
              <>
                <Image
                  source={{ uri }}
                  contentFit="contain"
                  style={[
                    styles.preview,
                    {
                      backgroundColor: tokens.surfaceAlt,
                      borderRadius: tokens.radiusMd,
                    },
                  ]}
                  accessibilityLabel="Ảnh đã chọn để nhận diện"
                />
                <View style={[styles.divider, { backgroundColor: tokens.border }]} />
                <View style={styles.permission}>
                  <Switch
                    value={consent}
                    onValueChange={changeConsent}
                    trackColor={{ false: tokens.border, true: tokens.accent }}
                    accessibilityLabel="Đồng ý gửi ảnh đến Google Cloud Vision"
                  />
                  <Text style={[styles.permissionText, { color: tokens.ink }]}>
                    Tôi đồng ý gửi ảnh này đến Google Cloud Vision để nhận diện
                    và xác nhận ảnh không chứa dữ liệu cá nhân hoặc riêng tư.
                  </Text>
                </View>
              </>
            ) : (
              <View
                style={[
                  styles.guideBox,
                  {
                    backgroundColor: tokens.surfaceAlt,
                    borderColor: tokens.border,
                    borderRadius: tokens.radiusMd,
                  },
                ]}
              >
                <Text style={[styles.guideTitle, { color: tokens.ink }, displayFont]}>
                  Quy trình nhận diện minh bạch
                </Text>
                <Text style={[styles.guideStep, { color: tokens.inkMuted }]}>
                  1. Chọn ảnh sẵn có hoặc kích hoạt camera khi bạn chủ động cho phép.
                </Text>
                <Text style={[styles.guideStep, { color: tokens.inkMuted }]}>
                  2. Xem lại ảnh và bật xác nhận gửi tới Google Cloud Vision.
                </Text>
                <Text style={[styles.guideStep, { color: tokens.inkMuted }]}>
                  3. Xem độ tin cậy, nguồn tham khảo và kết nối điểm đến TravelAI.
                </Text>
              </View>
            )}
            <Pressable
              accessibilityRole="button"
              style={[
                styles.primary,
                { backgroundColor: tokens.accent, borderRadius: tokens.radiusMd },
                (!uri || !consent || busy) && { opacity: 0.45 },
              ]}
              disabled={!uri || !consent || busy}
              onPress={recognize}
            >
              <Ionicons name="sparkles-outline" size={18} color={tokens.onAccent} />
              <Text style={[styles.primaryText, { color: tokens.onAccent }]}>
                Phân tích hình ảnh
              </Text>
            </Pressable>
            {busy && (
              <ActivityIndicator
                color={tokens.accent}
                accessibilityLabel="Đang xử lý ảnh"
              />
            )}
            {!!error && (
              <Text
                accessibilityRole="alert"
                style={[styles.error, { color: tokens.danger }]}
              >
                {error}
              </Text>
            )}
          </View>
        </View>
      </View>

      {result && (
        <View
          style={[
            styles.result,
            {
              backgroundColor: tokens.surface,
              borderColor: tokens.border,
              borderRadius: tokens.radiusLg,
            },
          ]}
        >
          <View style={styles.resultTop}>
            <View
              style={[
                styles.statusPill,
                {
                  backgroundColor: tokens.accentSoft,
                  borderColor: tokens.accent,
                  borderRadius: tokens.radiusSm,
                },
              ]}
            >
              <Text style={[styles.status, { color: tokens.accent }]}>
                {result.recognitionStatus === "identified"
                  ? "Đã nhận diện"
                  : result.recognitionStatus === "predicted"
                    ? "AI dự đoán"
                    : "Chưa xác định"}
              </Text>
            </View>
            <Text style={[styles.provenance, { color: tokens.inkMuted }]}>
              Nguồn xử lý {result.engine}
            </Text>
          </View>
          <Text style={[styles.resultTitle, { color: tokens.ink }, displayFont]}>
            {result.displayName ||
              result.name ||
              "Chưa xác định được đối tượng"}
          </Text>
          {!!result.description && (
            <Text style={[styles.body, { color: tokens.ink }]}>{result.description}</Text>
          )}
          {!!result.reason && (
            <Text style={[styles.mutedBody, { color: tokens.inkMuted }]}>
              {result.reason}
            </Text>
          )}

          {!!result.labels?.length && (
            <View style={styles.tagWrap}>
              {result.labels.map((label) => (
                <View
                  key={label}
                  style={[
                    styles.tag,
                    {
                      backgroundColor: tokens.surfaceAlt,
                      borderColor: tokens.border,
                      borderRadius: tokens.radiusSm,
                    },
                  ]}
                >
                  <Text style={[styles.tagText, { color: tokens.ink }]}>{label}</Text>
                </View>
              ))}
            </View>
          )}

          {!!result.objects?.length && (
            <Text style={[styles.mutedBody, { color: tokens.inkMuted }]}>
              Đối tượng quan sát {result.objects.join(", ")}
            </Text>
          )}
          {!!result.ocrText && (
            <Text selectable style={[styles.mutedBody, { color: tokens.inkMuted }]}>
              Văn bản trong ảnh {result.ocrText}
            </Text>
          )}
          {result.coordinates && (
            <Text selectable style={[styles.mutedBody, { color: tokens.inkMuted }]}>
              Vị trí {result.coordinates.latitude},{" "}
              {result.coordinates.longitude}
            </Text>
          )}

          <View style={[styles.divider, { backgroundColor: tokens.border }]} />

          <View style={styles.actions}>
            {result.knowledgeUrl?.startsWith("https://") && (
              <Pressable
                accessibilityRole="link"
                style={[styles.secondary, secondaryStyle]}
                onPress={() => {
                  void Linking.openURL(result.knowledgeUrl!).catch(() =>
                    setError("Không mở được liên kết tham khảo."),
                  );
                }}
              >
                <Text style={[styles.secondaryText, { color: tokens.ink }]}>
                  Đọc nguồn {result.knowledgeSource || "tham khảo"} →
                </Text>
              </Pressable>
            )}
            <Pressable
              accessibilityRole="button"
              style={[styles.secondary, secondaryStyle]}
              disabled={placesBusy}
              onPress={() => void openPlacePicker()}
            >
              <Text style={[styles.secondaryText, { color: tokens.ink }]}>
                {manualOpen
                  ? "Tải lại danh mục địa điểm"
                  : "Chọn hoặc xác nhận địa điểm"}
              </Text>
            </Pressable>
          </View>

          {!!matchedPlace && (
            <View
              style={[
                styles.matchBanner,
                {
                  backgroundColor: tokens.accentSoft,
                  borderColor: tokens.accent,
                  borderRadius: tokens.radiusMd,
                },
              ]}
            >
              <Text style={[styles.panelEyebrow, { color: tokens.accent }]}>
                ĐIỂM ĐẾN KHỚP TRONG HỆ THỐNG
              </Text>
              <Link
                href={{
                  pathname: "/destination/[id]",
                  params: { id: String(matchedPlace.id) },
                }}
                style={[styles.matchLink, { color: tokens.accent }]}
              >
                Xác nhận {matchedPlace.name} và xem dịch vụ →
              </Link>
            </View>
          )}

          {manualOpen && (
            <View style={[styles.picker, { borderTopColor: tokens.border }]}>
              <Text style={[styles.mutedBody, { color: tokens.inkMuted }]}>
                Tìm và chọn đúng địa điểm trong danh mục để xem tour, khách sạn
                cùng tỉnh.
              </Text>
              <TextInput
                accessibilityLabel="Tên địa điểm hoặc tỉnh thành"
                value={placeQuery}
                onChangeText={(text) => {
                  setPlaceQuery(text);
                  setSelectedPlace(null);
                }}
                placeholder="Ví dụ: Chợ Bến Thành"
                placeholderTextColor={tokens.inkMuted}
                style={[
                  styles.input,
                  {
                    borderColor: tokens.border,
                    backgroundColor: tokens.surface,
                    color: tokens.ink,
                    borderRadius: tokens.radiusMd,
                  },
                ]}
              />
              {placesBusy && (
                <ActivityIndicator
                  color={tokens.accent}
                  accessibilityLabel="Đang tải danh mục địa điểm"
                />
              )}
              {!!placeError && (
                <Text
                  accessibilityRole="alert"
                  style={[styles.error, { color: tokens.danger }]}
                >
                  {placeError}
                </Text>
              )}
              {places &&
                placeQuery.trim().length >= 2 &&
                searchPlaces(places, placeQuery).length === 0 && (
                  <Text style={[styles.mutedBody, { color: tokens.inkMuted }]}>
                    Chưa tìm thấy địa điểm trong danh mục. Hãy thử tên khác.
                  </Text>
                )}
              {places &&
                searchPlaces(places, placeQuery).map((place) => (
                  <Pressable
                    key={place.id}
                    accessibilityRole="button"
                    accessibilityState={{ selected: selectedPlace?.id === place.id }}
                    onPress={() => setSelectedPlace(place)}
                    style={[
                      styles.placeOption,
                      {
                        borderColor: tokens.border,
                        backgroundColor: tokens.surfaceAlt,
                        borderRadius: tokens.radiusMd,
                      },
                      selectedPlace?.id === place.id && {
                        backgroundColor: tokens.accentSoft,
                        borderColor: tokens.accent,
                      },
                    ]}
                  >
                    <Text style={[styles.secondaryText, { color: tokens.ink }]}>
                      {place.name}
                      {place.province ? ` · ${place.province}` : ""}
                    </Text>
                  </Pressable>
                ))}
              {selectedPlace && (
                <Link
                  href={{
                    pathname: "/destination/[id]",
                    params: { id: String(selectedPlace.id) },
                  }}
                  style={[styles.matchLink, { color: tokens.accent }]}
                >
                  Xác nhận {selectedPlace.name} và xem dịch vụ →
                </Link>
              )}
            </View>
          )}
        </View>
      )}
    </MotionScroll>
  );
}

const styles = StyleSheet.create({
  screen: { flex: 1 },
  content: {
    paddingHorizontal: 28,
    gap: 24,
    maxWidth: 1120,
    width: "100%",
    alignSelf: "center",
  },
  contentCompact: { paddingHorizontal: 16 },
  hero: {
    gap: 10,
    paddingBottom: 16,
    borderBottomWidth: 1,
  },
  heroHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },
  heroIcon: {
    width: 40,
    height: 40,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  eyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.5,
  },
  heading: {
    fontSize: 34,
    lineHeight: 42,
    fontWeight: "800",
    letterSpacing: -0.7,
  },
  headingCompact: { fontSize: 27, lineHeight: 34 },
  title: {
    fontSize: 20,
    lineHeight: 28,
    fontWeight: "700",
    textAlign: "center",
  },
  body: { fontSize: 15, lineHeight: 25 },
  mutedBody: { fontSize: 14, lineHeight: 22 },
  studioGrid: { gap: 20 },
  studioGridWide: { flexDirection: "row", alignItems: "flex-start" },
  studioCol: { flex: 1, minWidth: 0, gap: 16 },
  upload: {
    alignItems: "center",
    gap: 12,
    padding: 28,
    borderWidth: 1.5,
    borderStyle: "dashed",
  },
  uploadBadge: {
    width: 56,
    height: 56,
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "center",
  },
  helper: {
    fontSize: 14,
    textAlign: "center",
    lineHeight: 22,
  },
  actions: {
    flexDirection: "row",
    flexWrap: "wrap",
    justifyContent: "center",
    gap: 10,
  },
  primary: {
    minHeight: 46,
    paddingHorizontal: 20,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  primaryText: { fontWeight: "700", fontSize: 14 },
  secondary: {
    minHeight: 46,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
  },
  secondaryFull: {
    minHeight: 46,
    paddingHorizontal: 18,
    paddingVertical: 12,
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
    borderWidth: 1,
  },
  secondaryText: { fontWeight: "700", fontSize: 14 },
  panel: {
    padding: 24,
    borderWidth: 1,
    gap: 16,
  },
  panelEyebrow: {
    fontSize: 11,
    fontWeight: "700",
    letterSpacing: 1.3,
  },
  preview: {
    width: "100%",
    height: 260,
  },
  divider: { height: 1, width: "100%" },
  permission: { flexDirection: "row", alignItems: "center", gap: 12 },
  permissionText: { flex: 1, fontSize: 14, lineHeight: 22 },
  guideBox: {
    padding: 18,
    borderWidth: 1,
    gap: 8,
  },
  guideTitle: { fontSize: 16, fontWeight: "700" },
  guideStep: { fontSize: 14, lineHeight: 21 },
  result: {
    padding: 24,
    borderWidth: 1,
    gap: 14,
  },
  resultTop: {
    flexDirection: "row",
    flexWrap: "wrap",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 8,
  },
  statusPill: {
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderWidth: 1,
  },
  status: { fontSize: 12, fontWeight: "700" },
  provenance: { fontSize: 12, fontWeight: "600" },
  resultTitle: {
    fontSize: 24,
    lineHeight: 32,
    fontWeight: "800",
    letterSpacing: -0.4,
  },
  tagWrap: { flexDirection: "row", flexWrap: "wrap", gap: 8 },
  tag: {
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderWidth: 1,
  },
  tagText: { fontSize: 12, fontWeight: "600" },
  matchBanner: {
    padding: 14,
    borderWidth: 1,
    gap: 6,
  },
  matchLink: { fontSize: 15, fontWeight: "700" },
  picker: {
    gap: 10,
    paddingTop: 12,
    borderTopWidth: 1,
  },
  input: {
    borderWidth: 1,
    padding: 12,
    minHeight: 46,
  },
  placeOption: {
    padding: 12,
    borderWidth: 1,
  },
  error: { fontSize: 14, lineHeight: 22 },
});
