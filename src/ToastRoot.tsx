import React, { useContext } from "react";
import { KeyboardAvoidingView, Platform, Text, View } from "react-native";
import { SafeAreaInsetsContext } from "react-native-safe-area-context";
import { Toast } from "./Toast";
import { styles } from "./styles";
import { registerToastHost } from "./toastHosts";
import { useToast } from "./useToast";
import type { ToastRootProps } from "./types";
import { useCommitEffect } from "./useCommitEffect";

function ActiveToastRoot() {
  const insets = useContext(SafeAreaInsetsContext);
  const { toast, fadeAnim, slideAnim, show, dismiss } = useToast();
  useCommitEffect(() => registerToastHost(show), [show]);

  return (
    <View style={styles.rootWrapper}>
      {Platform.OS === "web" && (
        <Text style={styles.liveRegion} aria-live="polite" aria-atomic>
          {toast && <Text key={toast.id}>{toast.announcement}</Text>}
        </Text>
      )}
      <KeyboardAvoidingView
        style={styles.toastWrapper}
        behavior={Platform.OS === "ios" ? "padding" : undefined}
      >
        <View style={styles.toastArea}>
          {toast && (
            <View
              testID="feather-toast-position"
              style={[
                styles.toastPosition,
                {
                  [toast.position]: (insets?.[toast.position] ?? 0) + 12,
                  left: (insets?.left ?? 0) + 16,
                  right: (insets?.right ?? 0) + 16,
                },
              ]}
            >
              <Toast
                title={toast.title}
                description={toast.description}
                type={toast.type}
                fadeAnim={fadeAnim}
                slideAnim={slideAnim}
                onDismiss={dismiss}
              />
            </View>
          )}
        </View>
      </KeyboardAvoidingView>
    </View>
  );
}

export function ToastRoot({ active = true }: ToastRootProps = {}) {
  return active ? <ActiveToastRoot /> : null;
}

export { showToast } from "./toastHosts";
