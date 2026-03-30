import { MaterialCommunityIcons } from "@expo/vector-icons";
import { colors } from "./colors";

type IconName = React.ComponentProps<typeof MaterialCommunityIcons>["name"];

export const emergencyTypes: {
  id: string;
  label: string;
  icon: IconName;
  color: string;
}[] = [
  { id: "crash", label: "Car Crash", icon: "car-emergency", color: "#FF9500" },
  {
    id: "medical",
    label: "Medical",
    icon: "medical-bag",
    color: colors.primary,
  },
  { id: "fire", label: "Fire", icon: "fire", color: "#FF453A" },
  { id: "violence", label: "Violence", icon: "run-fast", color: "#5E5CE6" },
  { id: "rescue", label: "Rescue", icon: "lifebuoy", color: "#34C759" },
  { id: "other", label: "Other", icon: "alert-circle", color: "#8E8E93" },
];
