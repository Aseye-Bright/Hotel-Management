import type { Network } from "../types";

export const SETTINGS_PATH = "/dashboard/settings";
export const NETWORKS: Network[] = ["MTN", "TELECEL", "AIRTELTIGO"];
export const NETWORK_LABEL: Record<Network, string> = {
  MTN: "MTN MoMo",
  TELECEL: "Telecel Cash",
  AIRTELTIGO: "AirtelTigo Money",
};
export const NETWORK_OPTIONS = NETWORKS.map((n) => ({ value: n, label: NETWORK_LABEL[n] }));