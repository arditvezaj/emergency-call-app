import i18n from "@/utils/i18n";
import type { SerializedError } from "@reduxjs/toolkit";
import type { FetchBaseQueryError } from "@reduxjs/toolkit/query";

export type ApiError = FetchBaseQueryError | SerializedError | undefined;

export const getStatus = (error: unknown) =>
  typeof error === "object" && error !== null && "status" in error
    ? (error as FetchBaseQueryError).status
    : undefined;

/** Turns anything an API call can fail with into a text for the user. */
export const getErrorMessage = (error: unknown): string => {
  const status = getStatus(error);

  if (status === "FETCH_ERROR") {
    return i18n.t("No connection to the server. Check your internet.");
  }
  if (status === "TIMEOUT_ERROR") {
    return i18n.t("The server did not answer in time.");
  }
  if (status === 429) {
    return i18n.t("Too many attempts. Wait a minute and try again.");
  }
  if (typeof status === "number" && status >= 500) {
    return i18n.t("The service is unavailable right now. Try again soon.");
  }

  const message = (error as { data?: { message?: unknown } } | undefined)?.data
    ?.message;
  if (Array.isArray(message) && message.length > 0) {
    return message.map((line) => i18n.t(String(line))).join("\n");
  }
  if (typeof message === "string" && message) return i18n.t(message);

  return i18n.t("An error occurred, please try again later");
};
