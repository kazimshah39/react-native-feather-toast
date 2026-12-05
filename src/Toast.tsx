import React from "react";
import { ToastProps } from "./types";
import { styles } from "./styles";
import { getToastConfig } from "./toastConfig";
import { Icons } from "./icons";
import { Animated, Pressable, Text, View } from "react-native";

export const Toast: React.FC<ToastProps> = ({
  title,
  description,
  type,
  fadeAnim,
  slideAnim,
  onDismiss,
}) => {
  const config = getToastConfig(type);
  const Icon = Icons[type] || Icons.info;

  return (
    <Animated.View
      style={[
        styles.toastContainer,
        {
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
          backgroundColor: config.backgroundColor,
        },
      ]}
    >
      <View style={styles.toastContent}>
        <View style={styles.iconContainer} aria-hidden>
          <Icon color={config.iconColor} size={18} />
        </View>
        <View style={styles.textContainer}>
          <Text style={styles.toastText}>{title}</Text>
          {description ? (
            <Text style={styles.descriptionText}>{description}</Text>
          ) : null}
        </View>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Dismiss notification"
          onPress={onDismiss}
          style={styles.dismissButton}
        >
          <View style={styles.dismissIcon} aria-hidden>
            <Icons.close color={config.iconColor} size={14} />
          </View>
        </Pressable>
      </View>
    </Animated.View>
  );
};
