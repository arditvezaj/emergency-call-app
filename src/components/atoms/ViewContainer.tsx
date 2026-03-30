import { colors } from "@/constants/colors";
import { StyleSheet } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const ViewContainer = ({ children }: { children: React.ReactNode }) => {
  return (
    <SafeAreaView
      style={[
        styles.container,
        {
          backgroundColor: colors.bgColor,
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
