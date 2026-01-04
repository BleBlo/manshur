"use client";

import { useEffect, useState, useCallback, useRef } from "react";

interface EngineEvent {
  event: string;
  data: any;
  timestamp: string;
}

interface UseEngineSocketReturn {
  isConnected: boolean;
  lastEvent: EngineEvent | null;
  send: (data: any) => void;
  connect: () => void;
  disconnect: () => void;
  reconnect: () => void;
}

export function useEngineSocket(): UseEngineSocketReturn {
  const [isConnected, setIsConnected] = useState(false);
  const [lastEvent, setLastEvent] = useState<EngineEvent | null>(null);
  const wsRef = useRef<WebSocket | null>(null);
  const reconnectTimeoutRef = useRef<NodeJS.Timeout | undefined>(undefined);
  const reconnectAttempts = useRef(0);
  const maxReconnectAttempts = 5;
  const isDisconnectedRef = useRef(false); // Track intentional disconnection
  const isConnectingRef = useRef(false); // Prevent multiple simultaneous connection attempts
  const mountedRef = useRef(true); // Track if component is mounted

  const connect = useCallback(() => {
    // Don't connect if intentionally disconnected (e.g., demo mode)
    if (isDisconnectedRef.current) {
      return;
    }

    // Prevent multiple simultaneous connection attempts
    if (isConnectingRef.current) {
      return;
    }

    // Don't reconnect if we already have an open or connecting socket
    if (wsRef.current && (wsRef.current.readyState === WebSocket.OPEN || wsRef.current.readyState === WebSocket.CONNECTING)) {
      return;
    }

    isConnectingRef.current = true;
    const wsUrl = process.env.NEXT_PUBLIC_ENGINE_WS_URL || "ws://localhost:8000/api/ws";

    try {
      // Close existing connection silently (only if it's in a bad state)
      if (wsRef.current && wsRef.current.readyState !== WebSocket.CLOSED) {
        try {
          wsRef.current.close();
        } catch {
          // Ignore close errors
        }
        wsRef.current = null;
      }

      const ws = new WebSocket(wsUrl);

      ws.onopen = () => {
        if (!mountedRef.current) return;
        console.log("WebSocket connected");
        isConnectingRef.current = false;
        setIsConnected(true);
        reconnectAttempts.current = 0;
      };

      ws.onclose = (event) => {
        if (!mountedRef.current) return;
        isConnectingRef.current = false;

        // Only log if not intentionally disconnected
        if (!isDisconnectedRef.current) {
          console.log("WebSocket closed:", event.code, event.reason);
        }
        setIsConnected(false);

        // Auto-reconnect with exponential backoff (only if not intentionally disconnected)
        if (!isDisconnectedRef.current && reconnectAttempts.current < maxReconnectAttempts && mountedRef.current) {
          const delay = Math.min(1000 * Math.pow(2, reconnectAttempts.current), 30000);
          reconnectAttempts.current++;
          console.log(`Reconnecting in ${delay}ms (attempt ${reconnectAttempts.current})`);
          reconnectTimeoutRef.current = setTimeout(connect, delay);
        }
      };

      ws.onmessage = (event) => {
        if (!mountedRef.current) return;
        try {
          const data = JSON.parse(event.data);
          if (data.event !== "heartbeat") {
            setLastEvent(data);
          }
        } catch {
          // Silently ignore parse errors
        }
      };

      ws.onerror = () => {
        // Silently handle errors - don't log to avoid console spam
        // The onclose handler will take care of reconnection
        isConnectingRef.current = false;
      };

      wsRef.current = ws;
    } catch {
      // Silently fail - don't crash the UI
      isConnectingRef.current = false;
      setIsConnected(false);
    }
  }, []);

  const disconnect = useCallback(() => {
    isDisconnectedRef.current = true; // Mark as intentionally disconnected
    if (reconnectTimeoutRef.current) {
      clearTimeout(reconnectTimeoutRef.current);
      reconnectTimeoutRef.current = undefined;
    }
    reconnectAttempts.current = maxReconnectAttempts; // Prevent reconnect
    if (wsRef.current) {
      try {
        wsRef.current.close();
      } catch {
        // Ignore close errors
      }
      wsRef.current = null;
    }
    setIsConnected(false);
  }, []);

  // Reset disconnected flag and reconnect
  const reconnect = useCallback(() => {
    isDisconnectedRef.current = false;
    reconnectAttempts.current = 0;
    connect();
  }, [connect]);

  const send = useCallback((data: any) => {
    if (wsRef.current?.readyState === WebSocket.OPEN) {
      wsRef.current.send(typeof data === "string" ? data : JSON.stringify(data));
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    connect();
    return () => {
      mountedRef.current = false;
      if (reconnectTimeoutRef.current) {
        clearTimeout(reconnectTimeoutRef.current);
      }
      reconnectAttempts.current = maxReconnectAttempts;
      if (wsRef.current) {
        try {
          wsRef.current.close();
        } catch {
          // Ignore close errors
        }
        wsRef.current = null;
      }
    };
  }, [connect]);

  // Ping to keep connection alive
  useEffect(() => {
    if (!isConnected) return;

    const pingInterval = setInterval(() => {
      send("ping");
    }, 25000);

    return () => clearInterval(pingInterval);
  }, [isConnected, send]);

  return {
    isConnected,
    lastEvent,
    send,
    connect,
    disconnect,
    reconnect,
  };
}
