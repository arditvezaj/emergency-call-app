import HapticTab from "@/components/ui/HapticTab";
import { colors } from "./colors";

export const tabStyles = {
  tabBarActiveTintColor: colors.primaryColor,
  headerShown: false,
  tabBarButton: HapticTab,
  tabBarStyle: {
    paddingTop: 7,
    height: 90,
  },
  tabBarLabelStyle: {
    paddingTop: 5,
    fontSize: 10.5,
  },
};
