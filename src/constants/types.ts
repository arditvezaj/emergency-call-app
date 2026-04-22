import { Ionicons, MaterialCommunityIcons } from "@expo/vector-icons";
import { Control, FieldValues, Path } from "react-hook-form";

export type ControlledInputProps<T extends Record<string, string | number>> = {
  control: Control<FieldValues>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  secureTextEntry?: boolean;
  keyboardType?: "default" | "email-address" | "numeric" | "phone-pad";
  leftIcon?: string;
  rightIcon?: { icon: string; onPress: () => void };
  rules?: object;
  textContentType?:
    | "none"
    | "URL"
    | "addressCity"
    | "addressCityAndState"
    | "addressState"
    | "countryName"
    | "creditCardNumber"
    | "emailAddress"
    | "familyName"
    | "fullStreetAddress"
    | "givenName"
    | "jobTitle"
    | "location"
    | "middleName"
    | "name"
    | "namePrefix"
    | "nameSuffix"
    | "nickname"
    | "organizationName"
    | "postalCode"
    | "streetAddressLine1"
    | "streetAddressLine2"
    | "sublocality"
    | "telephoneNumber"
    | "username"
    | "password"
    | "newPassword"
    | "oneTimeCode";
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  autoCorrect?: boolean;
  autoComplete?:
    | "off"
    | "username"
    | "password"
    | "email"
    | "name"
    | "tel"
    | "street-address"
    | "postal-code"
    | "cc-number"
    | "cc-csc"
    | "cc-exp"
    | "cc-exp-month"
    | "cc-exp-year";
  returnKeyType?: "done" | "go" | "next" | "search" | "send" | "none";
  maxLength?: number;
  togglePassword?: () => void;
  multiline?: boolean;
};

export type MaterialIconType = React.ComponentProps<
  typeof MaterialCommunityIcons
>["name"];

export type IoniconsIconType = React.ComponentProps<typeof Ionicons>["name"];

export type UserPayload = {
  userId: string;
  fullName: string;
  email: string;
  role: string;
};

export interface Report {
  id: string;
  emergencyType: string;
  createdAt: string;
  updatedAt: string | null;
  latitude: number;
  longitude: number;
  locationAddress: string;
  status: string;
  details: string;
  note: string | null;
}
