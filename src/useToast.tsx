import { useCallback, useEffect, useRef, useState } from "react";
import { AccessibilityInfo, Animated, Platform } from "react-native";
import type { ToastConfig } from "./types";
import { useCommitEffect } from "./useCommitEffect";

const distance = 16;

type ActiveToast = ToastConfig & Required<Pick<ToastConfig, "type" | "position" | "duration">> & {
  id: number;
  announcement: string;
};

export function useToast() {
  const [fadeAnim] = useState(() => new Animated.Value(0));
  const [slideAnim] = useState(() => new Animated.Value(0));
  const [toast, setToast] = useState<ActiveToast | null>(null);
  const motion = useRef(false);
  const messageId = useRef(0);
  const dismissCurrent = useRef<(() => void) | undefined>(undefined);

  useEffect(() => {
    let subscribed = true;
    let eventReceived = false;
    const subscription = AccessibilityInfo.addEventListener("reduceMotionChanged", (enabled) => {
      eventReceived = true;
      motion.current = enabled;
    });
    void AccessibilityInfo.isReduceMotionEnabled().then((enabled) => {
      if (subscribed && !eventReceived) motion.current = enabled;
    }).catch(() => {});
    return () => {
      subscribed = false;
      subscription?.remove();
    };
  }, []);

  const show = useCallback((config: ToastConfig) => {
    const duration = config.duration ?? 3000;
    setToast({
      ...config,
      id: ++messageId.current,
      type: config.type ?? "info",
      position: config.position ?? "top",
      duration: Number.isFinite(duration) ? Math.max(0, duration) : 3000,
      announcement: [config.title, config.description].filter(Boolean).join(". "),
    });
  }, []);

  useCommitEffect(() => {
    if (!toast) return;
    const { id, position, duration } = toast;
    const offset = position === "top" ? -distance : distance;
    let animation: Animated.CompositeAnimation | undefined;
    let alive = true;
    let dismissing = false;
    let timeout: ReturnType<typeof setTimeout>;
    const useNativeDriver = Platform.OS !== "web";
    const animate = (opacity: number, translateY: number, ms: number) =>
      Animated.parallel([
        Animated.timing(fadeAnim, { toValue: opacity, duration: ms, useNativeDriver, isInteraction: false }),
        Animated.timing(slideAnim, { toValue: translateY, duration: ms, useNativeDriver, isInteraction: false }),
      ]);
    const clear = () => {
      if (alive && messageId.current === id) setToast(null);
    };
    const dismiss = () => {
      if (!alive || dismissing || messageId.current !== id) return;
      dismissing = true;
      clearTimeout(timeout);
      animation?.stop();
      if (motion.current) clear();
      else {
        animation = animate(0, offset, 200);
        animation.start(({ finished }) => { if (finished) clear(); });
      }
    };

    fadeAnim.setValue(motion.current ? 1 : 0);
    slideAnim.setValue(motion.current ? 0 : offset);
    if (!motion.current) {
      animation = animate(1, 0, 240);
      animation.start();
    }
    if (Platform.OS !== "web") AccessibilityInfo.announceForAccessibility(toast.announcement);
    dismissCurrent.current = dismiss;
    timeout = setTimeout(dismiss, duration);

    return () => {
      alive = false;
      dismissCurrent.current = undefined;
      clearTimeout(timeout);
      animation?.stop();
    };
  }, [toast, fadeAnim, slideAnim]);

  const dismiss = useCallback(() => dismissCurrent.current?.(), []);
  return { toast, fadeAnim, slideAnim, show, dismiss };
}
