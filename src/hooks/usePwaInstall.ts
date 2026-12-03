import { useEffect, useState, useCallback } from "react";
import { isNativeAndroidApp } from "@/lib/platform";

export interface BeforeInstallPromptEvent extends Event {
  readonly platforms: string[];
  readonly userChoice: Promise<{ outcome: "accepted" | "dismissed"; platform: string }>;
  prompt(): Promise<void>;
}

let capturedPrompt: BeforeInstallPromptEvent | null = null;
const promptListeners = new Set<() => void>();

function notifyPromptListeners() {
  promptListeners.forEach((fn) => fn());
}

if (typeof window !== "undefined") {
  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    capturedPrompt = e as BeforeInstallPromptEvent;
    notifyPromptListeners();
  });

  window.addEventListener("appinstalled", () => {
    capturedPrompt = null;
    notifyPromptListeners();
  });
}

function checkIsStandalone(): boolean {
  if (typeof window === "undefined") return false;
  if (isNativeAndroidApp()) return true;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  return (
    window.matchMedia("(display-mode: standalone)").matches ||
    nav.standalone === true
  );
}

export function usePwaInstall() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(
    () => capturedPrompt
  );
  const [isInstalled, setIsInstalled] = useState<boolean>(() => checkIsStandalone());

  useEffect(() => {
    const sync = () => {
      setDeferredPrompt(capturedPrompt);
      setIsInstalled(checkIsStandalone());
    };
    promptListeners.add(sync);

    const media = window.matchMedia("(display-mode: standalone)");
    media.addEventListener?.("change", sync);
    window.addEventListener("appinstalled", sync);

    return () => {
      promptListeners.delete(sync);
      media.removeEventListener?.("change", sync);
      window.removeEventListener("appinstalled", sync);
    };
  }, []);

  const promptPwaInstall = useCallback(async () => {
    const evt = capturedPrompt || deferredPrompt;
    if (!evt) return { outcome: "unavailable" as const };
    await evt.prompt();
    const result = await evt.userChoice;
    if (result.outcome === "accepted") {
      capturedPrompt = null;
      setDeferredPrompt(null);
      setIsInstalled(true);
    }
    notifyPromptListeners();
    return { outcome: result.outcome };
  }, [deferredPrompt]);

  const ua = typeof navigator !== "undefined" ? navigator.userAgent : "";
  const isAndroid = /android/i.test(ua);
  const isIOS =
    /iphone|ipad|ipod/i.test(ua) ||
    (typeof navigator !== "undefined" &&
      navigator.platform === "MacIntel" &&
      navigator.maxTouchPoints > 1);
  const isNative = isNativeAndroidApp();

  return {
    canInstallPwa: Boolean(deferredPrompt) && !isInstalled && !isNative,
    isInstalled,
    isNative,
    isAndroid,
    isIOS,
    promptPwaInstall,
  };
}
