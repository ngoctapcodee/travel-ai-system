import { useCallback, useEffect, useRef, useState } from "react";
import { useFocusEffect, useLocalSearchParams } from "expo-router";
import * as Speech from "expo-speech";
import { Pressable, StyleSheet, Text, View } from "react-native";
import {
  Action,
  Card,
  ErrorText,
  Field,
  Screen,
  ui,
  useAction,
} from "@/components/ui";
import { useAuth } from "@/context/auth";
import { useMembership } from "@/context/membership";
import { api } from "@/services/api";
import { VipConcierge } from "@/components/vip-concierge";
import { VoiceRecorder } from "@/components/voice";

type Turn = { role: "user" | "model"; text: string };

const SUGGESTED_PROMPTS = [
  "Lập lịch trình 3 ngày khám phá Hội An & Đà Nẵng tiết kiệm thời gian di chuyển.",
  "Gợi ý những món ăn bản địa và trải nghiệm văn hóa nên thử tại Huế.",
  "Mùa nào đẹp nhất để đi Tây Bắc và cần chuẩn bị trang phục gì?",
  "Gợi ý hành trình nghỉ dưỡng 4 ngày tại Phú Quốc cho gia đình.",
];

const DEST_PROMPTS: Record<string, string> = {
  "hoi-an":
    "Lập lịch trình 3 ngày khám phá phố cổ Hội An, kết hợp Chùa Cầu, Hội Quán Phúc Kiến, thả đèn lồng sông Hoài và thưởng thức Cao lầu, Cơm gà.",
  hue:
    "Lập lịch trình 2 ngày khám phá Cố Đô Huế, tham quan Đại Nội, Lăng Khải Định, Lăng Tự Đức và thưởng thức Bún bò Huế, Cơm hến.",
  "ha-giang":
    "Lập lịch trình 3 ngày khám phá Cao nguyên đá Hà Giang, đèo Mã Pí Lèng, Dinh thự họ Vương, chợ phiên Đồng Văn và ẩm thực vùng cao.",
};

export default function AiChat() {
  const { user } = useAuth();
  const membership = useMembership();
  const params = useLocalSearchParams<{ prompt?: string; dest?: string }>();
  const resolveInitialMessage = () => {
    if (typeof params.prompt === "string" && params.prompt.trim()) {
      return params.prompt.trim();
    }
    if (typeof params.dest === "string" && params.dest.trim()) {
      const slug = params.dest.trim().toLowerCase();
      return (
        DEST_PROMPTS[slug] ||
        `Gợi ý lịch trình khám phá chi tiết tại ${params.dest.trim()} kết hợp thắng cảnh và ẩm thực bản địa.`
      );
    }
    return "";
  };
  const [message, setMessage] = useState(resolveInitialMessage);
  const [turns, setTurns] = useState<Turn[]>([]);
  useEffect(() => {
    const incoming = resolveInitialMessage();
    if (!incoming) return;
    const id = requestAnimationFrame(() => setMessage(incoming));
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [params.prompt, params.dest]);
  const action = useAction();
  const activeRequest = useRef(false);
  useFocusEffect(
    useCallback(
      () => () => {
        void Speech.stop();
      },
      [],
    ),
  );
  async function exclusive(work: () => Promise<void>) {
    if (activeRequest.current) {
      throw new Error("Vui lòng chờ câu trả lời trước khi gửi tiếp.");
    }
    activeRequest.current = true;
    try {
      await work();
    } finally {
      activeRequest.current = false;
    }
  }
  return (
    <Screen
      title="Trợ lý du lịch AI"
      eyebrow="TRỢ LÝ BIÊN TẬP HÀNH TRÌNH · GEMINI"
      subtitle="Trao đổi trực tiếp để lên lịch trình Việt Nam, tìm hiểu phong tục địa phương và nghe đọc tiếng Việt."
      protected
    >
      <VipConcierge />
      <View style={s.noticeBox}>
        <Text style={s.noticeLabel}>QUYỀN HẠN AI & LƯU Ý QUYỀN RIÊNG TƯ</Text>
        <Text style={ui.text}>
          {membership.isPremium
            ? `${membership.badge} Bạn đang dùng Trợ lý AI không giới hạn lượt trong ngày.`
            : "Tài khoản Free có 10 lượt hỏi đáp AI/ngày. Tin nhắn gửi ở đây được chuyển tới Google Gemini (không gửi mật khẩu hoặc thông tin thẻ)."}
        </Text>
        <Text style={ui.muted}>
          Nội dung trả lời có thể không chính xác. Vui lòng kiểm tra lại thông tin thực tế trước khi khởi hành.
        </Text>
      </View>
      <Card>
        {turns.length === 0 && (
          <View style={s.emptyWrap}>
            <Text style={ui.heading}>Bạn muốn tìm hiểu điều gì về chuyến đi?</Text>
            <Text style={ui.muted}>
              Chọn nhanh một gợi ý dưới đây hoặc nhập câu hỏi của riêng bạn:
            </Text>
            <View style={s.promptGrid}>
              {SUGGESTED_PROMPTS.map((prompt) => (
                <Pressable
                  key={prompt}
                  accessibilityRole="button"
                  onPress={() => setMessage(prompt)}
                  style={({ pressed }) => [
                    s.promptChip,
                    pressed && { opacity: 0.8 },
                  ]}
                >
                  <Text style={s.promptChipText}>{prompt}</Text>
                </Pressable>
              ))}
            </View>
          </View>
        )}

        {turns.length > 0 && (
          <View style={s.thread}>
            {turns.map((turn, index) => (
              <View
                key={index}
                style={[
                  s.turnBlock,
                  turn.role === "user" ? s.userTurn : s.modelTurn,
                ]}
              >
                <Text
                  style={[
                    s.turnEyebrow,
                    turn.role === "user" && { color: "#075782" },
                  ]}
                >
                  {turn.role === "user" ? "CÂU HỎI CỦA BẠN" : "TRAVELAI · GEMINI"}
                </Text>
                <Text style={ui.text}>{turn.text}</Text>
                {turn.role === "model" && (
                  <View style={{ alignSelf: "flex-start", marginTop: 4 }}>
                    <Action
                      secondary
                      title="Nghe câu trả lời"
                      onPress={() => {
                        void Speech.stop().then(() =>
                          Speech.speak(
                            turn.text.slice(0, Speech.maxSpeechInputLength),
                            { language: "vi-VN" },
                          ),
                        );
                      }}
                    />
                  </View>
                )}
              </View>
            ))}
          </View>
        )}

        <View style={ui.divider} />

        <Field
          label="Câu hỏi của bạn"
          value={message}
          onChangeText={setMessage}
          multiline
          maxLength={3000}
          placeholder="Ví dụ: Gợi ý lịch trình 2 ngày ở Ninh Bình bằng tàu hỏa…"
        />
        <VoiceRecorder
          destination="ai"
          disabled={action.busy || !user}
          onSend={(audio) =>
            exclusive(async () => {
              const response = await api<{ answer: string }>("/ai/voice", {
                method: "POST",
                body: { audio },
              });
              setTurns((current) => [
                ...current,
                { role: "user", text: "[Câu hỏi bằng giọng nói]" },
                { role: "model", text: response.answer },
              ]);
            })
          }
        />
        <ErrorText message={action.error} />
        <Action
          title={action.busy ? "Đang hỏi Gemini…" : "Gửi tới Gemini"}
          disabled={!user || action.busy || !message.trim()}
          onPress={() =>
            action.run(() =>
              exclusive(async () => {
                const next: Turn[] = [
                  ...turns,
                  { role: "user" as const, text: message.trim() },
                ].slice(-11);
                const result = await api<{ answer: string }>("/ai/chat", {
                  method: "POST",
                  body: { messages: next },
                });
                setTurns([...next, { role: "model", text: result.answer }]);
                setMessage("");
              }),
            )
          }
        />
      </Card>

      <Text style={ui.muted}>
        Cuộc trò chuyện này chỉ lưu trong phiên màn hình hiện tại.
      </Text>
    </Screen>
  );
}

const s = StyleSheet.create({
  noticeBox: {
    padding: 16,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dde7f0",
    backgroundColor: "#ffffff",
    gap: 4,
  },
  noticeLabel: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.4,
    color: "#52667a",
  },
  emptyWrap: { gap: 10 },
  promptGrid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 10,
    marginTop: 4,
  },
  promptChip: {
    flexBasis: 260,
    flexGrow: 1,
    padding: 14,
    borderRadius: 12,
    borderWidth: 1,
    borderColor: "#dde7f0",
    backgroundColor: "#f7fafc",
  },
  promptChipText: {
    fontSize: 14,
    lineHeight: 20,
    color: "#103c5b",
    fontWeight: "600",
  },
  thread: { gap: 14 },
  turnBlock: {
    padding: 16,
    borderRadius: 12,
    gap: 8,
  },
  userTurn: {
    alignSelf: "flex-end",
    maxWidth: "88%",
    backgroundColor: "#f0f7fc",
    borderWidth: 1,
    borderColor: "#bae6fd",
  },
  modelTurn: {
    alignSelf: "stretch",
    backgroundColor: "#f7fafc",
    borderWidth: 1,
    borderColor: "#dde7f0",
    borderLeftWidth: 3,
    borderLeftColor: "#087fba",
  },
  turnEyebrow: {
    fontSize: 10,
    fontWeight: "700",
    letterSpacing: 1.4,
    color: "#087fba",
  },
});
