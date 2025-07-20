import { format } from "date-fns";

export function formatDisplayDate(dateString: string): string {
  return format(new Date(dateString), "yyyy-MM-dd");
}
