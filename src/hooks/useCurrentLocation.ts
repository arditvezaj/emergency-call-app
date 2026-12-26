import { findAddress, withTimeout, type Fix } from "@/utils/location";
import * as Location from "expo-location";
import { useCallback, useEffect, useRef, useState } from "react";
import { AppState } from "react-native";

export type LocationStatus = "loading" | "found" | "denied" | "unavailable";

const toFix = ({ coords }: Location.LocationObject): Fix => ({
  latitude: coords.latitude,
  longitude: coords.longitude,
  accuracy: coords.accuracy,
});

/** The position is ready as soon as GPS has it; the address may follow. */
export const useCurrentLocation = () => {
  const [status, setStatus] = useState<LocationStatus>("loading");
  const [fix, setFix] = useState<Fix | null>(null);
  const [address, setAddress] = useState<string | null>(null);
  /** The running search, so that sending can wait for it for a moment. */
  const search = useRef<Promise<Fix | null>>(Promise.resolve(null));
  const lastStatus = useRef<LocationStatus>("loading");

  const update = useCallback((next: LocationStatus) => {
    lastStatus.current = next;
    setStatus(next);
  }, []);

  const locate = useCallback(async (): Promise<Fix | null> => {
    update("loading");
    let best: Fix | null = null;
    try {
      const permission = await Location.requestForegroundPermissionsAsync();
      if (!permission.granted) {
        update("denied");
        return null;
      }

      // A recent position is there at once, the exact one takes seconds
      const recent = await withTimeout(
        Location.getLastKnownPositionAsync({
          maxAge: 60_000,
          requiredAccuracy: 100,
        }),
        2000,
      );
      if (recent) {
        best = toFix(recent);
        setFix(best);
        update("found");
      }

      const current = await withTimeout(
        Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.Highest,
        }),
        20_000,
      );
      if (current) {
        best = toFix(current);
        setFix(best);
      }
    } catch {
      // Location is switched off on this phone
    }
    update(best ? "found" : "unavailable");
    if (best) void findAddress(best).then(setAddress);
    return best;
  }, [update]);

  const retry = useCallback(() => {
    search.current = locate();
  }, [locate]);

  useEffect(() => {
    retry();
    // Back from the phone settings, the permission may be there
    const subscription = AppState.addEventListener("change", (state) => {
      if (state !== "active" || lastStatus.current !== "denied") return;
      void Location.getForegroundPermissionsAsync().then(({ granted }) => {
        if (granted) retry();
      });
    });
    return () => subscription.remove();
  }, [retry]);

  const waitForFix = useCallback(
    async (ms: number) => fix ?? (await withTimeout(search.current, ms)),
    [fix],
  );

  return { status, fix, address, retry, waitForFix };
};
