import { useAppSelector } from "@/redux/hooks";
import { FontAwesome } from "@expo/vector-icons";
import { Tabs } from "expo-router";
import { useTranslation } from "react-i18next";
import { tabStyles } from "../../constants/styles";

const TabLayout = () => {
  const { t } = useTranslation();
  const { themeColors } = useAppSelector((state) => state.theme);

  const screenOptions = {
    ...tabStyles,
    tabBarStyle: {
      ...tabStyles.tabBarStyle,
      borderTopColor: themeColors.borderColor,
      backgroundColor: themeColors.card,
    },
  };

  return (
    <Tabs screenOptions={screenOptions}>
      <Tabs.Screen
        name="index"
        options={{
          title: t("Home"),
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="home" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="my-reports"
        options={{
          title: t("My Reports"),
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="list-alt" color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="settings"
        options={{
          title: t("Settings"),
          tabBarIcon: ({ color }) => (
            <FontAwesome size={28} name="cog" color={color} />
          ),
        }}
      />
    </Tabs>
  );
};

export default TabLayout;
