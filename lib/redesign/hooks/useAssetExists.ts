import { useEffect, useState } from "react";

export type AssetStatus = "checking" | "available" | "missing";

export function checkAsset(
  url: string,
  typePrefix: "video/" | "image/",
): Promise<boolean> {
  return new Promise((resolve) => {
    if (!url) {
      resolve(false);
      return;
    }

    if (typePrefix === "video/") {
      const video = document.createElement("video");

      video.preload = "metadata";

      video.onloadedmetadata = () => {
        video.onloadedmetadata = null;
        video.onerror = null;
        resolve(true);
      };

      video.onerror = () => {
        video.onloadedmetadata = null;
        video.onerror = null;
        resolve(false);
      };

      video.src = url;
    } else {
      const image = new Image();

      image.onload = () => resolve(true);
      image.onerror = () => resolve(false);
      image.src = url;
    }
  });
}

export function useAssetExists(
  url: string | undefined,
  typePrefix: "video/" | "image/",
): AssetStatus {
  const [status, setStatus] = useState<AssetStatus>(
    url ? "checking" : "missing",
  );

  useEffect(() => {
    let active = true;

    if (!url) {
      setStatus("missing");
      return;
    }

    setStatus("checking");

    checkAsset(url, typePrefix)
      .then((exists) => {
        if (active) {
          setStatus(exists ? "available" : "missing");
        }
      })
      .catch(() => {
        if (active) {
          setStatus("missing");
        }
      });

    return () => {
      active = false;
    };
  }, [url, typePrefix]);

  return status;
}
