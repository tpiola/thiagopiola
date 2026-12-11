"use client";

import { useLocale } from "@/lib/i18n";
import { copy } from "@/lib/portfolio";

export function useCopy() {
  const { locale } = useLocale();
  return copy[locale];
}
