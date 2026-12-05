import { Platform, StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  rootWrapper: {
    ...StyleSheet.absoluteFill,
    pointerEvents: "box-none",
    zIndex: 999999,
  },
  toastWrapper: {
    ...StyleSheet.absoluteFill,
    pointerEvents: "box-none",
  },
  toastArea: {
    flex: 1,
    pointerEvents: "box-none",
  },
  toastPosition: {
    position: "absolute",
    pointerEvents: "box-none",
  },
  liveRegion: {
    position: "absolute",
    width: 1,
    height: 1,
    overflow: "hidden",
    opacity: 0,
    pointerEvents: "none",
  },
  toastContainer: {
    paddingVertical: 8,
    paddingLeft: 14,
    paddingRight: 8,
    borderRadius: 12,
    minHeight: 46,
    ...Platform.select({
      ios: {
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 12,
      },
      android: { elevation: 8 },
    }),
  },
  toastContent: {
    flexDirection: "row",
    alignItems: "center",
  },
  iconContainer: {
    marginRight: 12,
  },
  textContainer: {
    flex: 1,
  },
  toastText: {
    color: "#fff",
    fontSize: 14,
    fontWeight: "600",
    letterSpacing: 0.2,
  },
  descriptionText: {
    color: "#fff",
    fontSize: 12,
    marginTop: 4,
    lineHeight: 20,
  },
  dismissButton: {
    marginLeft: 4,
    minWidth: 44,
    minHeight: 44,
    alignItems: "center",
    justifyContent: "center",
  },
  dismissIcon: {
    padding: 4,
    borderRadius: 20,
    backgroundColor: "rgba(255, 255, 255, 0.15)",
  },
});
