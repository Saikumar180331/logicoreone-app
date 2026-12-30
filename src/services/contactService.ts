import type { ContactFormData } from "../types/contact";
import { apiRequest } from "./api";

export const submitContactForm = async (
  data: ContactFormData
): Promise<void> => {
  await apiRequest("/contact", {
    method: "POST",
    body: JSON.stringify(data),
  });
};