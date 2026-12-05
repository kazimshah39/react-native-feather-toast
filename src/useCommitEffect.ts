import { useEffect, useLayoutEffect } from "react";
import { Platform } from "react-native";

// Register hosts and set initial animation values before paint, except on web SSR.
export const useCommitEffect = Platform.OS === "web" && !("window" in globalThis)
  ? useEffect
  : useLayoutEffect;
