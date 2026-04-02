import { useAppSelector } from "@/redux/hooks";
import { View } from "react-native";
import { useSafeAreaInsets } from "react-native-safe-area-context";

interface Props {
  children: React.ReactNode;
  tabScreen?: boolean;
}

const ViewContainer = ({ children, tabScreen = false }: Props) => {
  const { themeColors } = useAppSelector((state) => state.theme);
  const insets = useSafeAreaInsets();

  return (
    <View
      style={{
        flex: 1,
        backgroundColor: themeColors.bgColor,
        paddingBottom: tabScreen ? 0 : insets.bottom,
        paddingTop: insets.top,
      }}
    >
      {children}
    </View>
  );
};

export default ViewContainer;
