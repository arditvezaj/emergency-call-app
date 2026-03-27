import { format, parseISO } from "date-fns";

export const formatDate = (date: string) => {
  return format(new Date(date), "dd/MM/yyyy");
};

export const formatHour = (date: string) => {
  return format(new Date(date), "HH:mm");
};

export const formatToHour = (timestamp: string) => {
  const date = parseISO(timestamp);
  return format(date, "HH:mm");
};

export const formatTo12Hour = (timeStr: string) => {
  const [hours, minutes, seconds] = timeStr?.split(":");
  const date = new Date();
  date.setHours(parseInt(hours), parseInt(minutes), parseInt(seconds));

  return format(date, "hh:mm a");
};

export const formatTo24Hour = (timeStr: string) => {
  const [hours, minutes, seconds] = timeStr?.split(":");
  const date = new Date();
  date.setHours(parseInt(hours), parseInt(minutes), parseInt(seconds));

  return format(date, "HH:mm");
};

export const timeStringToDate = (timeStr: string) => {
  const [hours, minutes] = timeStr?.split(":").map(Number);
  const d = new Date();
  d.setHours(hours, minutes, 0, 0);
  return d;
};
