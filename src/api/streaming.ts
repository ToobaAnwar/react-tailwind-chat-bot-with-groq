/**
 * API Utility File - Handles communication with Groq API
 * 
 * Groq provides FREE, super-fast streaming AI responses!
 * No credit card needed. Perfect for development and production.
 * 
 * STREAMING EXPLANATION:
 * Instead of waiting for the entire response, streaming sends back chunks of text
 * as they're generated. This creates a "typing" effect that feels more interactive.
 * 
 * Example without streaming:
 *   Wait 5 seconds... then get entire response "Hello! How can I help?"
 * 
 * Example with streaming:
 *   Get "Hello!" → Wait 100ms → Get " How" → Wait 100ms → Get " can" → etc.
 */

import type { Message } from "../types/index";

// Get API key from environment variables
const GROQ_API_KEY = import.meta.env.VITE_GROQ_API_KEY;

/**
 * Send a message to Groq API and stream the response
 * Groq is FREE, super fast, and requires no payment!
 * 
 * How it works:
 * 1. Convert chat history to Groq format (OpenAI compatible)
 * 2. Send request with stream: true
 * 3. Read response in chunks
 * 4. Extract text from each chunk
 * 5. Call callback function with each chunk
 */
export async function streamGroqResponse(
  messages: Message[],
  onChunk: (chunk: string) => void,
  onError?: (error: string) => void
): Promise<void> {
  try {
    if (!GROQ_API_KEY) {
      throw new Error("VITE_GROQ_API_KEY is not set in environment variables. Get it from https://console.groq.com");
    }

    // Convert our Message format to Groq format (compatible with OpenAI)
    const groqMessages = messages.map((msg) => ({
      role: msg.role,
      content: msg.content,
    }));

    // Make request to Groq API with streaming
    const response = await fetch("https://api.groq.com/openai/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${GROQ_API_KEY}`,
      },
      body: JSON.stringify({
        model: "llama-3.3-70b-versatile", // Latest, fully supported model
        messages: groqMessages,
        stream: true, // THIS is what enables streaming!
        temperature: 0.7, // Controls randomness (0.7 = creative, 0 = deterministic)
        max_tokens: 10000, // Max length of response
      }),
    });

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.error?.message || "Groq API error");
    }

    if (!response.body) {
      throw new Error("Response body is empty");
    }

    // Read the response stream
    // A ReadableStream lets us process data as it arrives, chunk by chunk
    const reader = response.body.getReader();
    // console.log('reader', reader);
    const decoder = new TextDecoder();
    let buffer = "";

    while (true) {
      const { done, value } = await reader.read();
      if (done) break;

      // Decode the chunk and add to buffer
      buffer += decoder.decode(value, { stream: true });

      // Process complete lines from the buffer
      const lines = buffer.split("\n");
      buffer = lines[lines.length - 1]; // Keep incomplete line in buffer
    //   console.log('buffer', buffer);
      for (let i = 0; i < lines.length - 1; i++) {
        const line = lines[i].trim();
        if (!line || line === "data: [DONE]") continue;
        // console.log('line', line);
        if (line.startsWith("data: ")) {
          try {
            const data = JSON.parse(line.slice(6)); // Remove "data: " prefix
            //   console.log('data', data);
      
            const content = data.choices?.[0]?.delta?.content;
            if (content) {
                //   console.log('content', content);
      
              onChunk(content); // Send each chunk to our callback
            }
          } catch {
            // Skip lines that aren't valid JSON
            continue;
          }
        }
      }
    }
  } catch (error) {
    const errorMessage =
      error instanceof Error ? error.message : "Unknown error occurred";
    console.error("Streaming error:", errorMessage);
    if (onError) {
      onError(errorMessage);
    }
  }
}

/**
 * Main function - uses Groq for FREE streaming responses
 */
export async function streamResponse(
  messages: Message[],
  onChunk: (chunk: string) => void,
  onError?: (error: string) => void
): Promise<void> {
    console.log('streamResponse', messages);
  await streamGroqResponse(messages, onChunk, onError);
}
