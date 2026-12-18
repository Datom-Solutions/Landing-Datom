import { useState } from "react";

/**
 * Best-effort hint for low-end devices. Both APIs are optional and absent in
 * some browsers, so the default is full quality. Used only to scale down
 * decorative WebGL work, never to hide content.
 */
export function useLowPowerDevice() {
  const [lowPower] = useState(() => {
    if (typeof navigator === "undefined") return false;
    const cores = navigator.hardwareConcurrency;
    const memory = navigator.deviceMemory;
    return (typeof cores === "number" && cores <= 4) ||
      (typeof memory === "number" && memory <= 2);
  });

  return lowPower;
}
