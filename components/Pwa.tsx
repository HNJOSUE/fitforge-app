"use client";
import { useEffect, useState } from "react";
type InstallEvent = Event & { prompt: () => Promise<void> };
export default function Pwa() {
  const [ev, setEv] = useState<InstallEvent | null>(null);
  useEffect(() => {
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") navigator.serviceWorker.register("/sw.js");
    const on = (e: Event) => { e.preventDefault(); setEv(e as InstallEvent); };
    addEventListener("beforeinstallprompt", on);
    return () => removeEventListener("beforeinstallprompt", on);
  }, []);
  if (!ev) return null;
  return <button onClick={async () => { await ev.prompt(); setEv(null); }} className="fixed right-4 bottom-24 rounded-full bg-lime px-4 py-2 font-semibold text-black">Instalar app</button>;
}
