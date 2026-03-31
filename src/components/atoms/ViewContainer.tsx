import { useAppSelector } from "@/redux/hooks";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ViewContainer = ({ children }: { children: React.ReactNode }) => {
  const { themeColors } = useAppSelector((state) => state.theme);
  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: themeColors.bgColor,
        },
      ]}
    >
      {children}
    </SafeAreaView>
  );
};

export default ViewContainer;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});
