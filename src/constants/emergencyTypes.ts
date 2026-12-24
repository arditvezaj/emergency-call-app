import { colors } from "./colors";
import { MaterialIconType } from "./types";

export type StationType = "POLICE" | "AMBULANCE" | "FIREFIGHTERS";

/** National emergency numbers. */
export const EMERGENCY_NUMBERS: Record<StationType, string> = {
  POLICE: "192",
  FIREFIGHTERS: "193",
  AMBULANCE: "194",
};

export const emergencyTypes: {
  id: string;
  label: string;
  icon: MaterialIconType;
  color: string;
  stationType: StationType;
}[] = [
  {
    id: "crash",
    label: "Car Crash",
    icon: "car-emergency",
    color: "#FF9500",
    stationType: "POLICE",
  },
  {
    id: "medical",
    label: "Medical",
    icon: "medical-bag",
    color: colors.primary,
    stationType: "AMBULANCE",
  },
  {
    id: "fire",
    label: "Fire",
    icon: "fire",
    color: "#FF453A",
    stationType: "FIREFIGHTERS",
  },
  {
    id: "violence",
    label: "Violence",
    icon: "run-fast",
    color: "#5E5CE6",
    stationType: "POLICE",
  },
  {
    id: "rescue",
    label: "Rescue",
    icon: "lifebuoy",
    color: "#34C759",
    stationType: "FIREFIGHTERS",
  },
  {
    id: "other",
    label: "Other",
    icon: "alert-circle",
    color: "#8E8E93",
    stationType: "POLICE",
  },
];

export const nationalNumberFor = (emergencyType?: string) =>
  EMERGENCY_NUMBERS[
    emergencyTypes.find((type) => type.label === emergencyType)?.stationType ??
      "POLICE"
  ];

export const bloodTypes = [
  { id: "0+", title: "0+" },
  { id: "0-", title: "0-" },
  { id: "A+", title: "A+" },
  { id: "A-", title: "A-" },
  { id: "B+", title: "B+" },
  { id: "B-", title: "B-" },
  { id: "AB+", title: "AB+" },
  { id: "AB-", title: "AB-" },
  { id: "Unknown", title: "Unknown" },
];

export const allergyTypes = [
  { id: "Penicillin", title: "Penicillin" },
  { id: "Aspirin", title: "Aspirin" },
  { id: "Latex", title: "Latex" },
  { id: "Nuts", title: "Nuts" },
  { id: "Shellfish", title: "Shellfish" },
  { id: "Dairy", title: "Dairy" },
  { id: "Eggs", title: "Eggs" },
  { id: "Soy", title: "Soy" },
  { id: "Wheat", title: "Wheat" },
  { id: "Pollen", title: "Pollen" },
  { id: "Bee Stings", title: "Bee Stings" },
  { id: "None", title: "None" },
];

export const conditionTypes = [
  { id: "Asthma", title: "Asthma" },
  { id: "Diabetes", title: "Diabetes" },
  { id: "Heart Disease", title: "Heart Disease" },
  { id: "Epilepsy", title: "Epilepsy" },
  { id: "Hypertension", title: "Hypertension" },
  { id: "Celiac Disease", title: "Celiac Disease" },
  { id: "Arthritis", title: "Arthritis" },
  { id: "Thyroid Disorder", title: "Thyroid Disorder" },
  { id: "None", title: "None" },
];
