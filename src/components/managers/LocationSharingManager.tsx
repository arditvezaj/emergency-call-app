import { useAppDispatch, useAppSelector } from "@/redux/hooks";
import {
  sharingBlocked,
  stopSharing,
} from "@/redux/modules/location-sharing/slice";
import { reportsApi } from "@/redux/services/reports/api";
import { getStatus } from "@/utils/api-error";
import {
  distanceInMeters,
  findAddress,
  formatCoordinates,
  hasLocation,
  type Fix,
} from "@/utils/location";
import * as Location from "expo-location";
import { useEffect } from "react";

const MIN_INTERVAL_MS = 10_000;
const MIN_DISTANCE_M = 25;

const isWorthSending = (next: Fix, known: Fix) => {
  if (!hasLocation(known)) return true;

  // A jump within the error of the new position is not a movement
  const moved = distanceInMeters(known, next);
  if (moved > Math.max(MIN_DISTANCE_M, next.accuracy ?? 0)) return true;

  if (known.accuracy == null || next.accuracy == null) return false;
  return (
    next.accuracy < known.accuracy / 2 && known.accuracy - next.accuracy > 10
  );
};

/** Follows the user while a report is open and the app is on the screen. */
const LocationSharingManager = () => {
  const dispatch = useAppDispatch();
  const report = useAppSelector((state) => state.locationSharing.report);

  useEffect(() => {
    if (!report) return;
    let stopped = false;
    let subscription: Location.LocationSubscription | undefined;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let known = report.position;
    let latest: Fix | null = null;
    let lastTry = 0;
    let sending = false;

    const sendLatest = async () => {
      if (stopped || sending || timer || !latest) return;
      if (!isWorthSending(latest, known)) return;

      const wait = lastTry + MIN_INTERVAL_MS - Date.now();
      if (wait > 0) {
        timer = setTimeout(() => {
          timer = undefined;
          void sendLatest();
        }, wait);
        return;
      }

      sending = true;
      lastTry = Date.now();
      const fix: Fix = latest;
      // Without an address the old one would stay next to the new position
      const address = report.keepAddress
        ? undefined
        : ((await findAddress(fix)) ?? formatCoordinates(fix));
      if (stopped) return;
      const { error } = await dispatch(
        reportsApi.endpoints.updateLocation.initiate({
          id: report.id,
          latitude: fix.latitude,
          longitude: fix.longitude,
          locationAccuracy: fix.accuracy ?? undefined,
          locationAddress: address,
        }),
      );
      sending = false;
      if (stopped) return;

      if (!error) known = fix;
      const status = getStatus(error);
      if (status === 409 || status === 404) dispatch(stopSharing());
      else void sendLatest();
    };

    const start = async () => {
      const { granted } = await Location.getForegroundPermissionsAsync();
      if (stopped) return;
      if (!granted) {
        dispatch(sharingBlocked());
        return;
      }
      const started = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
          distanceInterval: 5,
        },
        ({ coords }) => {
          latest = {
            latitude: coords.latitude,
            longitude: coords.longitude,
            accuracy: coords.accuracy,
          };
          void sendLatest();
        },
      );
      if (stopped) started.remove();
      else subscription = started;
    };
    start().catch(() => {
      if (!stopped) dispatch(sharingBlocked());
    });

    return () => {
      stopped = true;
      subscription?.remove();
      clearTimeout(timer);
    };
  }, [dispatch, report]);

  return null;
};

export default LocationSharingManager;
