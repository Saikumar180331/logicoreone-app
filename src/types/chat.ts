export interface ChatMessage {
  id: number;

  sender: "assistant" | "user";

  text: string;

  time?: string;
}

export interface QuickAction {
  id: string;

  label: string;

  response: string;

  followUps?: string[];
}