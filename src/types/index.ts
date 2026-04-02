/**
 * This file contains TypeScript interfaces for our Chat App
 * Think of interfaces as "blueprints" that define the shape of our data
 */

export interface Message {
  id: string;
  role: "user" | "assistant"; // "user" = message from user, "assistant" = response from AI
  content: string;
  timestamp: Date;
  isStreaming?: boolean; // Flag to show if message is still being streamed
}

export interface ChatContextType {
  messages: Message[];
  sendMessage: (userMessage: string) => Promise<void>;
  isLoading: boolean;
}
