import type { ToastType } from "./types";

export const getToastConfig = (type: ToastType = "info") => {
  switch (type) {
    case "success":
      return {
        backgroundColor: "#047857",
        icon: "check-circle",
        iconColor: "#ffffff",
      };
    case "error":
      return {
        backgroundColor: "#B91C1C",
        icon: "x-circle",
        iconColor: "#ffffff",
      };
    case "warning":
      return {
        backgroundColor: "#92400E",
        icon: "alert-circle",
        iconColor: "#ffffff",
      };
    default:
      return {
        backgroundColor: "#1D4ED8",
        icon: "info",
        iconColor: "#ffffff",
      };
  }
};
