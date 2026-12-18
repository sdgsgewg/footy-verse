"use client";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useEffect, useRef, useState } from "react";
import { useTranslations } from "next-intl";

type PendingNavigation =
  | { type: "href"; href: string }
  | { type: "history" }
  | null;

interface Props {
  when: boolean;
}

/**
 * Warns before a user abandons a dirty form. It protects links, browser Back,
 * and document unloads; successful form submissions can still navigate away.
 */
const UnsavedChangesGuard = ({ when }: Props) => {
  const t = useTranslations("common.unsavedChanges");

  const [isOpen, setIsOpen] = useState(false);

  // Stores the navigation action to perform if the user confirms leaving.
  const [pendingNavigation, setPendingNavigation] =
    useState<PendingNavigation>(null);

  // Keeps the latest "when" value accessible to event listeners without re-registering them.
  const whenRef = useRef(when);

  // Tracks whether a history entry has been added to intercept browser Back.
  const hasHistoryGuardRef = useRef(false);

  // Allows browser Back to proceed after the user confirms leaving.
  const allowHistoryNavigationRef = useRef(false);

  // Updates the ref whenever the form's dirty state changes.
  useEffect(() => {
    whenRef.current = when;
  }, [when]);

  // Registers navigation guards while the form has unsaved changes.
  useEffect(() => {
    if (!when) {
      hasHistoryGuardRef.current = false;
      return;
    }

    // Adds a same-URL history entry so browser Back can be intercepted.
    if (!hasHistoryGuardRef.current) {
      window.history.pushState(
        { ...window.history.state, unsavedChangesGuard: true },
        "",
        window.location.href,
      );
      hasHistoryGuardRef.current = true;
    }

    // Saves the requested navigation and opens the confirmation dialog.
    const requestNavigation = (nextNavigation: PendingNavigation) => {
      setPendingNavigation(nextNavigation);
      setIsOpen(true);
    };

    // Intercepts normal link clicks and asks for confirmation before leaving.
    const handleDocumentClick = (event: MouseEvent) => {
      if (
        !whenRef.current ||
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const anchor = event.target.closest<HTMLAnchorElement>("a[href]");

      // Ignores links that should keep their normal browser behavior.
      if (
        !anchor ||
        anchor.target ||
        anchor.hasAttribute("download") ||
        anchor.href.startsWith("javascript:")
      ) {
        return;
      }

      const destination = new URL(anchor.href, window.location.href);

      // Allows navigation to the current URL without showing a warning.
      if (destination.href === window.location.href) {
        return;
      }

      event.preventDefault();
      event.stopPropagation();

      // Pauses navigation until the user makes a decision.
      requestNavigation({ type: "href", href: destination.href });
    };

    // Intercepts browser Back and asks for confirmation before navigating.
    const handlePopState = () => {
      if (allowHistoryNavigationRef.current || !whenRef.current) {
        return;
      }

      requestNavigation({ type: "history" });
    };

    // Shows the browser's native warning when closing or refreshing the page.
    const handleBeforeUnload = (event: BeforeUnloadEvent) => {
      if (!whenRef.current) {
        return;
      }

      event.preventDefault();
      event.returnValue = "";
    };

    // Registers listeners for link clicks, browser Back, and page unload.
    document.addEventListener("click", handleDocumentClick, true);
    window.addEventListener("popstate", handlePopState);
    window.addEventListener("beforeunload", handleBeforeUnload);

    // Removes listeners when the guard is disabled or the component unmounts.
    return () => {
      document.removeEventListener("click", handleDocumentClick, true);
      window.removeEventListener("popstate", handlePopState);
      window.removeEventListener("beforeunload", handleBeforeUnload);
    };
  }, [when]);

  // Closes the dialog and keeps the user on the current page.
  const stayOnPage = () => {
    // Restores the guard entry so browser Back can be intercepted again.
    if (pendingNavigation?.type === "history") {
      window.history.pushState(
        { ...window.history.state, unsavedChangesGuard: true },
        "",
        window.location.href,
      );
    }

    setIsOpen(false);
    setPendingNavigation(null);
  };

  // Closes the dialog and proceeds with the user's requested navigation.
  const leavePage = () => {
    const navigation = pendingNavigation;

    // Disables guard checks since the user has confirmed they want to leave.
    whenRef.current = false;

    setIsOpen(false);
    setPendingNavigation(null);

    // Navigates to the requested URL.
    if (navigation?.type === "href") {
      window.location.assign(navigation.href);
      return;
    }

    // Allows browser Back to proceed without showing the dialog again.
    if (navigation?.type === "history") {
      allowHistoryNavigationRef.current = true;
      window.history.back();
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && stayOnPage()}>
      <DialogContent showCloseButton={false}>
        <DialogHeader>
          <DialogTitle>{t("title")}</DialogTitle>
          <DialogDescription>{t("description")}</DialogDescription>
        </DialogHeader>

        <DialogFooter>
          <Button variant="outline" onClick={stayOnPage}>
            {t("stay")}
          </Button>
          <Button variant="destructive" onClick={leavePage}>
            {t("leave")}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default UnsavedChangesGuard;
