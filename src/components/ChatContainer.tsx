/**
 * ChatContainer - Main Chat Component
 * 
 * This component:
 * 1. Manages all chat messages (stored in browser's memory)
 * 2. Handles user input
 * 3. Sends messages to the AI API
 * 4. Displays streamed responses in real-time
 * 5. Shows loading state while waiting for responses
 */

import { useState, useRef, useEffect } from "react"; // Modern React hooks for state management
import type { Message as MessageType } from "../types/index";
import { streamResponse } from "../api/streaming";
import { Message } from "./Message";

export function ChatContainer() {
  // STATE MANAGEMENT - These variables store the app's data
  // When they change, React automatically re-renders the UI

  // Array of all messages in the conversation
  const [messages, setMessages] = useState<MessageType[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "👋 Hello! I'm your AI Assistant. How can I help you today? Try asking me anything!",
      timestamp: new Date(),
    },
  ]);

  // The text the user is currently typing
  const [userInput, setUserInput] = useState("");

  // Is the AI currently responding? (used to disable send button, show loading state)
  const [isLoading, setIsLoading] = useState(false);

  // Error message if something goes wrong
  const [error, setError] = useState("");

  // Reference to scroll to the latest message
  const messagesEndRef = useRef<HTMLDivElement>(null);

  /**
   * Scroll to the bottom of the chat when new messages arrive
   * This is called whenever messages change
   */
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  // useEffect: Run code when messages change
  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  /**
   * MAIN FUNCTION: Handle sending a message
   * Steps:
   * 1. Take user's message
   * 2. Add it to our messages list (show it in chat)
   * 3. Send it to the AI API
   * 4. Create a new "assistant" message
   * 5. Stream the response chunks into that message
   */
  const handleSendMessage = async () => {
    // Validation: Don't send empty messages or if AI is already responding
    if (!userInput.trim() || isLoading) return;

    setError("");

    // Create a new message object for the user's message
    const newUserMessage: MessageType = {
      id: Date.now().toString(), // Simple unique ID using timestamp
      role: "user",
      content: userInput,
      timestamp: new Date(),
    };

    // Add user message to the messages list
    setMessages((prev) => [...prev, newUserMessage]);

    // Clear the input field
    setUserInput("");

    // Set loading state (shows spinner, disables button)
    setIsLoading(true);

    // Create a placeholder for the AI response
    const assistantMessageId = (Date.now() + 1).toString();
    const assistantMessage: MessageType = {
      id: assistantMessageId,
      role: "assistant",
      content: "", // Start empty, will be filled by streaming
      timestamp: new Date(),
      isStreaming: true,
    };

    // Add the empty assistant message to the list
    setMessages((prev) => [...prev, assistantMessage]);

    try {
      // Send the message to the API and stream the response
      await streamResponse(
        [...messages, newUserMessage], // Pass full conversation history

        // This callback is called for each chunk of text received
        (chunk) => {
            // console.log('Received chunk:', chunk);
          setMessages((prev) =>
            prev.map((msg) =>
              msg.id === assistantMessageId
                ? {
                    ...msg,
                    content: msg.content + chunk, // Append chunk to message
                  }
                : msg
            )
          );
        },

        // This callback is called if there's an error
        (errorMsg) => {
          setError(errorMsg);
        }
      );
    } catch (err) {
      const errorMessage =
        err instanceof Error ? err.message : "Failed to get response";
      setError(errorMessage);
      console.error("Error:", err);
    } finally {
      // Always run this when we're done (success or error)
      setIsLoading(false);

      // Mark the message as no longer streaming
      setMessages((prev) =>
        prev.map((msg) =>
          msg.id === assistantMessageId ? { ...msg, isStreaming: false } : msg
        )
      );
    }
  };

  /**
   * Handle Enter key press to send message
   * Shift+Enter creates a new line instead
   */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault(); // Don't add a newline
      handleSendMessage();
    }
  };

  /**
   * Clear the entire conversation history
   */
  const handleClearChat = () => {
    if (confirm("Are you sure you want to clear the chat history?")) {
      setMessages([
        {
          id: "1",
          role: "assistant",
          content:
            "👋 Hello! I'm your AI Assistant. How can I help you today? Try asking me anything!",
          timestamp: new Date(),
        },
      ]);
      setError("");
    }
  };

  return (
    <div className="flex flex-col h-screen bg-gradient-to-b from-slate-950 to-black">
      {/* GROQ-STYLE HEADER */}
      <div className="bg-gradient-to-r from-slate-900 via-purple-900 to-slate-900 px-8 py-8 shadow-2xl border-b border-purple-800/30">
        <div className="flex justify-between items-center max-w-7xl mx-auto">
          <div className="space-y-2">
            <h1 className="text-5xl font-black text-white drop-shadow-lg">⚡ Groq Chat</h1>
            <p className="text-purple-100 text-lg font-semibold">Ultra-fast AI • Zero cost • Powered by Groq</p>
          </div>
          <button
            onClick={handleClearChat}
            className="px-8 py-4 bg-white text-purple-700 font-black rounded-xl hover:bg-purple-50 active:scale-95 shadow-lg hover:shadow-xl transition duration-200 text-lg"
          >
            🗑️ Clear Chat
          </button>
        </div>
      </div>

      {/* MESSAGES AREA */}
      <div className="flex-1 overflow-y-auto px-8 py-6 space-y-4 bg-gradient-to-b from-slate-950 via-slate-900 to-black">
        {messages.map((msg) => (
          <Message key={msg.id} message={msg} />
        ))}
        <div ref={messagesEndRef} />
      </div>

      {/* ERROR DISPLAY */}
      {error && (
        <div className="px-8 py-4 bg-red-600 border-l-4 border-red-400 text-white shadow-lg">
          <p className="font-black text-lg">⚠️ Error</p>
          <p className="text-base mt-1">{error}</p>
        </div>
      )}

      {/* INPUT AREA */}
      <div className="bg-gradient-to-b from-slate-900 to-slate-950 border-t border-purple-800/20 px-8 py-6 shadow-2xl">
        <div className="flex gap-4 max-w-7xl mx-auto">
          {/* Textarea for message input */}
          <textarea
            value={userInput}
            onChange={(e) => setUserInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="💬 Ask me anything... (Enter to send, Shift+Enter for new line)"
            disabled={isLoading}
            className="flex-1 px-5 py-4 bg-slate-700 text-white border border-purple-600 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent disabled:bg-slate-800 disabled:opacity-50 resize-none placeholder-slate-300 focus:outline-none text-lg font-medium"
            rows={3}
          />

          {/* Send button */}
          <button
            onClick={handleSendMessage}
            disabled={isLoading || !userInput.trim()}
            className="px-8 py-4 bg-gradient-to-r from-purple-600 to-purple-700 text-white font-black rounded-xl hover:from-purple-500 hover:to-purple-600 disabled:from-slate-500 disabled:to-slate-600 disabled:cursor-not-allowed active:scale-95 transition duration-200 flex items-center justify-center shadow-lg hover:shadow-purple-500/50 whitespace-nowrap text-lg"
          >
            {isLoading ? (
              <div className="flex items-center gap-2">
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                <span className="hidden sm:inline text-base">Sending...</span>
              </div>
            ) : (
              <span>✨ Send</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
