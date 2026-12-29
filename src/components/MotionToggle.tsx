"use client";

import { useSyncExternalStore } from "react";

// Some of it moves for more than five seconds, so it needs a pause (WCAG 2.2.2).
const subscribe = (cb: () => void) => {
  addEventListener("motion:change", cb);
  return () => removeEventListener("motion:change", cb);
};

export default function MotionToggle() {
  const on = useSyncExternalStore(subscribe, () => document.documentElement.dataset.motion !== "off", () => true);
  const toggle = () => {
    const next = on ? "off" : "on";
    document.documentElement.dataset.motion = next;
    try {
      localStorage.setItem("motion", next);
    } catch {}
    dispatchEvent(new Event("motion:change"));
  };
  return <button type="button" onClick={toggle}>{on ? "Pause motion" : "Play motion"}</button>;
}
