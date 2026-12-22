"use client";

import { useSyncExternalStore } from "react";
import {
  attributionParamKeys,
  getAttributionSnapshot,
  getServerAttributionSnapshot,
} from "../../lib/attribution";

function subscribe() {
  return () => {};
}

export function AttributionHiddenFields() {
  const values = useSyncExternalStore(subscribe, getAttributionSnapshot, getServerAttributionSnapshot);

  return (
    <>
      {attributionParamKeys.map((key) => (
        <input key={key} type="hidden" name={key} value={values[key]} readOnly />
      ))}
    </>
  );
}
