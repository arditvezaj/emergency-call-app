import { Entypo } from "@expo/vector-icons";
import { useState } from "react";
import { StyleSheet, TouchableOpacity, View } from "react-native";

interface Props {
  header: React.ReactNode | ((isOpen: boolean) => React.ReactNode);
  children: React.ReactNode;
}

const Collapsible = ({ header, children }: Props) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <View>
      <TouchableOpacity
        style={styles.heading}
        onPress={() => setIsOpen((value) => !value)}
        activeOpacity={0.8}
      >
        {typeof header === "function" ? header(isOpen) : header}
        <Entypo
          name="chevron-right"
          size={22}
          color={isOpen ? "#007AFF" : "#888"}
          style={{
            transform: [{ rotate: isOpen ? "90deg" : "0deg" }],
          }}
        />
      </TouchableOpacity>
      {isOpen && children}
    </View>
  );
};

export default Collapsible;

const styles = StyleSheet.create({
  heading: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    gap: 6,
    paddingVertical: 18,
  },
});
