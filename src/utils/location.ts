import * as Location from "expo-location";

/** Sent when neither GPS nor the user could tell the address. */
export const UNKNOWN_ADDRESS = "Unknown location";

export interface Fix {
  latitude: number;
  longitude: number;
  accuracy: number | null;
}

/** The API uses 0,0 for "location unknown". */
export const hasLocation = (at: { latitude: number; longitude: number }) =>
  Number(at.latitude) !== 0 || Number(at.longitude) !== 0;

export const mapLink = (at: { latitude: number; longitude: number }) =>
  `https://maps.google.com/?q=${at.latitude},${at.longitude}`;

export const formatCoordinates = (at: {
  latitude: number;
  longitude: number;
}) => `${Number(at.latitude).toFixed(5)}, ${Number(at.longitude).toFixed(5)}`;

export const distanceInMeters = (
  a: { latitude: number; longitude: number },
  b: { latitude: number; longitude: number },
) => {
  const rad = Math.PI / 180;
  const dLat = (b.latitude - a.latitude) * rad;
  const dLon = (b.longitude - a.longitude) * rad;
  const h =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(a.latitude * rad) *
      Math.cos(b.latitude * rad) *
      Math.sin(dLon / 2) ** 2;
  return 2 * 6_371_000 * Math.asin(Math.sqrt(h));
};

/** Resolves to null instead of keeping the caller waiting. */
export const withTimeout = <T>(promise: Promise<T>, ms: number) =>
  new Promise<T | null>((resolve) => {
    const timer = setTimeout(() => resolve(null), ms);
    promise
      .then(resolve, () => resolve(null))
      .finally(() => clearTimeout(timer));
  });

/** Best effort: the address is a convenience, the coordinates matter. */
export const findAddress = async (fix: Fix): Promise<string | null> => {
  const places = await withTimeout(
    Location.reverseGeocodeAsync({
      latitude: fix.latitude,
      longitude: fix.longitude,
    }),
    5000,
  );
  const place = places?.[0];
  if (!place) return null;
  return (
    place.formattedAddress ||
    [place.street ?? place.name, place.city, place.region]
      .filter(Boolean)
      .join(", ") ||
    null
  );
};
