import { type ClassValue, clsx } from "clsx"
import { twMerge } from "tailwind-merge"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}

/** Formats internal verification document enum values into user-facing labels. */
export function formatDocumentTypeLabel(documentType: string): string {
  switch (documentType) {
    case "STUDENT_ID":
      return "Government ID / Identity Document";
    case "DRIVING_LICENCE":
      return "Driving Licence";
    case "VEHICLE_RC":
      return "Vehicle RC";
    default:
      return documentType.replace(/_/g, " ");
  }
}
