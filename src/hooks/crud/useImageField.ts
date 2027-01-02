"use client";

import { useEffect, useState } from "react";

interface UseImageFieldOptions {
  file?: File | null;
  initialPreviewUrl?: string | null;
}

export function useImageField({
  file = null,
  initialPreviewUrl = null,
}: UseImageFieldOptions = {}) {
  const [dataUrl, setDataUrl] = useState<string | null>(null);

  useEffect(() => {
    if (!(file instanceof File)) {
      return;
    }

    let cancelled = false;
    const reader = new FileReader();

    reader.onload = () => {
      if (!cancelled && typeof reader.result === "string") {
        setDataUrl(reader.result);
      }
    };

    reader.readAsDataURL(file);

    return () => {
      cancelled = true;
      reader.abort();
    };
  }, [file]);

  const previewUrl =
    file instanceof File ? (dataUrl ?? initialPreviewUrl) : initialPreviewUrl;

  return {
    previewUrl,
  };
}
