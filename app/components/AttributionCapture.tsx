"use client";

import { useLayoutEffect } from "react";
import { captureLandingAttribution } from "../../lib/attribution";

export function AttributionCapture() {
  useLayoutEffect(() => {
    captureLandingAttribution();
  }, []);

  return null;
}
