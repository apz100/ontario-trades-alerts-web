"use client";

import { useEffect, useState } from "react";

type BeforeInstallPromptEvent = Event & {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
};

// "Add to Home Screen" guidance for the homepage tools grid.
// - Android Chrome / desktop Chrome: the browser fires
//   beforeinstallprompt, so we show a real Install button.
// - iPhone/iPad Safari: no install prompt exists — show the manual
//   Share → Add to Home Screen steps instead.
// - Already installed (standalone mode): say so, no button.
export default function InstallPrompt() {
  const [deferred, setDeferred] = useState<BeforeInstallPromptEvent | null>(
    null,
  );
  const [installed, setInstalled] = useState(false);
  const [isIos, setIsIos] = useState(false);

  useEffect(() => {
    const standalone =
      window.matchMedia("(display-mode: standalone)").matches ||
      (window.navigator as Navigator & { standalone?: boolean }).standalone ===
        true;
    setInstalled(standalone);
    setIsIos(
      /iphone|ipad|ipod/i.test(window.navigator.userAgent) && !standalone,
    );
    const onPrompt = (e: Event) => {
      e.preventDefault();
      setDeferred(e as BeforeInstallPromptEvent);
    };
    const onInstalled = () => {
      setInstalled(true);
      setDeferred(null);
    };
    window.addEventListener("beforeinstallprompt", onPrompt);
    window.addEventListener("appinstalled", onInstalled);
    return () => {
      window.removeEventListener("beforeinstallprompt", onPrompt);
      window.removeEventListener("appinstalled", onInstalled);
    };
  }, []);

  async function install() {
    if (!deferred) return;
    await deferred.prompt();
    const choice = await deferred.userChoice;
    if (choice.outcome === "accepted") setDeferred(null);
  }

  if (installed) {
    return <p>You&apos;re running the installed app — nice.</p>;
  }

  if (deferred) {
    return (
      <>
        <p>
          Installs like an app — board, calendar and awards on your home
          screen, and they open offline after your first visit.
        </p>
        <button type="button" className="btn btn-primary" onClick={install}>
          Install the app
        </button>
      </>
    );
  }

  if (isIos) {
    return (
      <p>
        On iPhone or iPad: tap <strong>Share</strong> in Safari, then{" "}
        <strong>Add to Home Screen</strong>. The board, calendar and
        awards open from your home screen — and work offline after your
        first visit.
      </p>
    );
  }

  return (
    <p>
      On Android Chrome: tap the <strong>⋮</strong> menu, then{" "}
      <strong>Install app</strong> (or Add to Home screen). The board,
      calendar and awards open from your home screen — and work offline
      after your first visit.
    </p>
  );
}
