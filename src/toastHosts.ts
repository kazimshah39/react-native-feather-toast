import type { ToastConfig } from "./types";

type Show = (config: ToastConfig) => void;
const hosts = new Set<{ show: Show }>();

export function registerToastHost(show: Show) {
  const host = { show };
  hosts.add(host);
  return () => { hosts.delete(host); };
}

export function showToast(config: ToastConfig) {
  // Native Modal and native stack presentations sit above the app root.
  // Route to the most recently mounted active host, not to every host.
  let activeHost;
  for (const host of hosts) activeHost = host;
  activeHost?.show(config);
}
