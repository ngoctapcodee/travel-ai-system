import Constants from "expo-constants";
import { Platform } from "react-native";

export interface RecognitionResult {
  success: boolean;
  tier?: "onnx" | "gemini" | "google_vision" | string;
  landmarkCode?: string | null;
  province?: string | null;
  confidence?: number | null;
  displayName: string;
  name: string | null;
  recognitionStatus: "identified" | "predicted" | "unknown";
  description: string;
  reason: string;
  engine: string;
  labels: string[];
  objects: string[];
  objectBounds?: {
    name: string;
    score: number;
    vertices: { x: number; y: number }[];
  }[];
  knowledgeUrl?: string;
  knowledgeSource?: string;
  coordinates?: { latitude: number; longitude: number };
  ocrText?: string;
}

export function recognitionApiUrl() {
  const configured = process.env.EXPO_PUBLIC_AI_API_URL?.trim();
  if (configured) {
    if (
      configured.startsWith("/") &&
      !configured.startsWith("//") &&
      Platform.OS === "web" &&
      typeof window !== "undefined"
    ) {
      return `${window.location.origin}${configured.replace(/\/+$/, "")}`;
    }
    return configured.replace(/\/+$/, "");
  }
  if (Platform.OS === "web") {
    const { protocol, hostname, origin } = window.location;
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname.endsWith(".local")
    ) {
      return `${protocol}//${hostname}:8000`;
    }
    return `${origin}/ai`;
  }
  const hostUri = Constants.expoConfig?.hostUri;
  if (hostUri) return `http://${new URL(`http://${hostUri}`).hostname}:8000`;
  throw new Error(
    "Chưa cấu hình EXPO_PUBLIC_AI_API_URL cho địa chỉ AI Service.",
  );
}

export async function recognizeImage(
  uri: string,
  signal: AbortSignal,
): Promise<RecognitionResult> {
  const body = new FormData();
  if (Platform.OS === "web") {
    const image = await fetch(uri, { signal });
    body.append("file", await image.blob(), "recognition.jpg");
  } else {
    // React Native's multipart implementation accepts a local file descriptor.
    body.append("file", {
      uri,
      name: "recognition.jpg",
      type: "image/jpeg",
    } as unknown as Blob);
  }
  body.append("consent", "true");
  const response = await fetch(`${recognitionApiUrl()}/detect`, {
    method: "POST",
    body,
    signal,
  });
  const data = await response.json().catch(() => null);
  if (!response.ok)
    throw new Error(
      data?.detail || `AI Service trả lỗi HTTP ${response.status}.`,
    );
  if (
    !data ||
    typeof data.success !== "boolean" ||
    typeof data.description !== "string"
  ) {
    throw new Error("AI Service trả kết quả không hợp lệ.");
  }
  return data;
}
