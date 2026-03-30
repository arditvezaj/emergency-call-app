import { colors } from "@/constants/colors";
import { useAppSelector } from "@/redux/hooks";
import { formatDate } from "@/utils/date-utils";
import { FontAwesome } from "@expo/vector-icons";
import DateTimePicker, {
  DateTimePickerEvent,
} from "@react-native-community/datetimepicker";
import { useState } from "react";
import { Control, Controller, FieldValues } from "react-hook-form";
import { useTranslation } from "react-i18next";
import {
  Modal,
  Platform,
  Pressable,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from "react-native";

interface ControlledDateTimePickerProps {
  name: string;
  label: string;
  control: Control<FieldValues>;
  rules?: object;
}

const ControlledDateTimePicker = ({
  name,
  label,
  control,
  rules,
}: ControlledDateTimePickerProps) => {
  const [show, setShow] = useState(false);
  const [tempDate, setTempDate] = useState<Date | null>(null);
  const { themeColors } = useAppSelector((state) => state.theme);
  const { t } = useTranslation();

  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const handleDateChange = (
    event: DateTimePickerEvent,
    selectedDate: Date | undefined,
  ) => {
    if (event.type === "set" && selectedDate) {
      setTempDate(selectedDate);
    }
  };

  const toggleShow = () => setShow((prev) => !prev);

  const handleDone = (
    fieldOnChange: (...event: any[]) => void,
    currentValue: Date | null,
  ) => {
    const dateToSet = tempDate || currentValue || today;
    fieldOnChange(dateToSet);
    setTempDate(null);
    toggleShow();
  };

  return (
    <Controller
      name={name}
      control={control}
      rules={rules}
      render={({ field: { onChange, value }, fieldState: { error } }) => (
        <View style={styles.container}>
          <Text style={[styles.label, { color: themeColors.text }]}>
            {t(label)}
          </Text>
          <TouchableOpacity
            style={[
              styles.input,
              error
                ? styles.errorInput
                : { borderColor: themeColors.borderColor },
              { backgroundColor: themeColors.input },
            ]}
            onPress={toggleShow}
          >
            <Text
              style={[
                styles.dateText,
                !value && styles.placeholder,
                { color: themeColors.text },
              ]}
            >
              {value ? formatDate(value) : t("Select Date")}
            </Text>
          </TouchableOpacity>
          {error?.message && (
            <Text style={styles.errorText}>{t(error.message)}</Text>
          )}

          {Platform.OS === "ios" ? (
            <Modal
              visible={show}
              transparent={true}
              animationType="fade"
              onRequestClose={toggleShow}
            >
              <Pressable style={styles.modalOverlay} onPress={toggleShow}>
                <View style={styles.modalContent}>
                  <View style={styles.modalHeader}>
                    <Text style={styles.modalTitle}>{t("Select Date")}</Text>
                    <TouchableOpacity
                      onPress={toggleShow}
                      style={styles.closeButton}
                    >
                      <FontAwesome name="times" size={20} color="#000" />
                    </TouchableOpacity>
                  </View>
                  <DateTimePicker
                    testID="dateTimePicker"
                    value={
                      tempDate
                        ? tempDate
                        : value instanceof Date
                          ? value
                          : value
                            ? new Date(value)
                            : today
                    }
                    mode="date"
                    display="spinner"
                    onChange={handleDateChange}
                    minimumDate={today}
                  />
                  <TouchableOpacity
                    style={styles.doneButton}
                    onPress={() => handleDone(onChange, value)}
                  >
                    <Text style={styles.doneButtonText}>{t("Done")}</Text>
                  </TouchableOpacity>
                </View>
              </Pressable>
            </Modal>
          ) : (
            show && (
              <DateTimePicker
                testID="dateTimePicker"
                value={
                  tempDate
                    ? tempDate
                    : value instanceof Date
                      ? value
                      : value
                        ? new Date(value)
                        : today
                }
                mode="date"
                display="default"
                onChange={(event, selectedDate) => {
                  if (event.type === "set" && selectedDate) {
                    handleDone(onChange, selectedDate);
                  } else {
                    setShow(false);
                  }
                }}
                minimumDate={today}
                locale="de-DE"
              />
            )
          )}
        </View>
      )}
    />
  );
};

const styles = StyleSheet.create({
  doneButton: {
    backgroundColor: colors.primary,
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginTop: 16,
  },
  doneButtonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
  },
  container: {
    marginBottom: 12,
  },
  label: {
    fontSize: 14,
    fontWeight: "500",
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    borderColor: colors.borderColor,
    borderRadius: 8,
    padding: 12,
    height: 45,
    justifyContent: "center",
  },
  errorInput: {
    borderColor: colors.errorText,
  },
  dateText: {
    fontSize: 16,
    color: "#00000",
  },
  placeholder: {
    color: "#999",
    fontSize: 14,
  },
  errorText: {
    color: colors.errorText,
    fontSize: 12,
    marginTop: 2,
    marginLeft: 2,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
  },
  modalContent: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 20,
    width: "90%",
    maxWidth: 400,
  },
  modalHeader: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 20,
  },
  modalTitle: {
    fontSize: 18,
    fontWeight: "600",
    color: "#000",
  },
  closeButton: {
    padding: 5,
  },
});

export default ControlledDateTimePicker;
