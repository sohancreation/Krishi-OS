export const HOSTED_WEB_URL = "https://sohancreation.github.io/Krishi-OS";

export function isNativeMobileApp(): boolean {
  return false;
}

export function isNativeAndroidApp(): boolean {
  return false;
}

export function getCapacitorPlatform(): "android" | "ios" | "web" {
  return "web";
}
