import { useAppSelector } from "@/redux/hooks";
import { useGetUserFromStorageQuery } from "@/redux/services/storage/api";
import { Redirect } from "expo-router";

export default function Index() {
  const { isAuthenticated } = useAppSelector((state) => state.auth);
  const { isLoading } = useGetUserFromStorageQuery();

  // Return null while the session is being restored — the splash overlay
  // in _layout.tsx covers the screen during this time.
  if (isLoading) return null;

  return <Redirect href={isAuthenticated ? "/(tabs)" : "/login"} />;
}
