"use client";

import { MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

/** İşletim sisteminde "hareketi azalt" açıksa kaydırma/ölçek animasyonlarını kapatır. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
