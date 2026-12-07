import { Platform } from "react-native";

export const colors = {
  blue: "#4285e8",
  blueText: "#3d7fe0",
  header: "#1a1a1a",
  card: "#1c1c1c",
};
export const serif = Platform.select({ ios: "Georgia", android: "serif", default: "serif" });
export const mono = Platform.select({ ios: "Courier New", android: "monospace", default: "monospace" });
