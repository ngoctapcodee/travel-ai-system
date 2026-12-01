import { Client } from "@stomp/stompjs";
import { useCallback, useEffect, useRef } from "react";
import { useFocusEffect } from "expo-router";
import { useAuth } from "@/context/auth";
import { apiBaseUrl, sessionToken } from "@/services/api";

/** Polling in the resource hook also recovers missed events after reconnect. */
export function resolveRealtimeBrokerUrl(options: {
  configuredWs?: string;
  configuredApi?: string;
  resolvedApiBase: string;
}): string | null {
  const explicitWs = options.configuredWs?.trim();
  if (explicitWs) return explicitWs.replace(/\/+$/, "");
  if (options.configuredApi?.trim().startsWith("/")) {
    return null;
  }
  return options.resolvedApiBase
    .replace(/^http/, "ws")
    .replace(/\/api$/, "/ws-native");
}

export function useRealtime(refresh: () => void, sharedTopic?: string) {
  const { user } = useAuth();
  const latest = useRef(refresh);
  useEffect(() => {
    latest.current = refresh;
  }, [refresh]);
  useFocusEffect(
    useCallback(() => {
      const token = sessionToken();
      if (!user || !token) return;
      const brokerURL = resolveRealtimeBrokerUrl({
        configuredWs: process.env.EXPO_PUBLIC_WS_URL,
        configuredApi: process.env.EXPO_PUBLIC_API_URL,
        resolvedApiBase: apiBaseUrl(),
      });
      if (!brokerURL) return;
      const client = new Client({
        brokerURL,
        connectHeaders: { Authorization: `Bearer ${token}` },
        reconnectDelay: 3000,
        onConnect: () => {
          for (const channel of ["messages", "notifications", "chat-unread"]) {
            client.subscribe(`/topic/${channel}/${user.id}`, () =>
              latest.current(),
            );
          }
          if (user.role === "ADMIN") client.subscribe("/topic/admin-notifications", () => latest.current());
          if (sharedTopic) client.subscribe(sharedTopic, () => latest.current());
          latest.current();
        },
      });
      client.activate();
      return () => {
        void client.deactivate();
      };
    }, [user, sharedTopic]),
  );
}
