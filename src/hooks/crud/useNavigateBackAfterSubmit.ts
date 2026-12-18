"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "@/navigation";

/**
 * Navigates back after a successful form submission while bypassing
 * UnsavedChangesGuard and skipping its extra history entry.
 */
export function useNavigateBackAfterSubmit(fallbackHref?: string) {
  const router = useRouter();
  const [shouldNavigateBack, setShouldNavigateBack] = useState(false);

  useEffect(() => {
    if (!shouldNavigateBack) {
      return;
    }

    const hasGuardEntry = Boolean(window.history.state?.unsavedChangesGuard);

    // UnsavedChangesGuard pushes a same-URL history entry while dirty;
    // step back 2 entries to return to the actual previous page.
    if (hasGuardEntry && window.history.length > 2) {
      window.history.go(-2);
      return;
    }

    if (!hasGuardEntry && window.history.length > 1) {
      router.back();
      return;
    }

    if (fallbackHref) {
      router.push(fallbackHref);
    }
  }, [fallbackHref, shouldNavigateBack, router]);

  const navigateBack = useCallback(() => {
    setShouldNavigateBack(true);
  }, []);

  return {
    disableGuard: shouldNavigateBack,
    navigateBack,
  };
}
