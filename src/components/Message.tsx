import type { Message as MessageType } from "../types/index";

interface MessageProps {
  message: MessageType;
}

export function Message({ message }: MessageProps) {
  const isUser = message.role === "user";
  const time = message.timestamp.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <div className={`flex gap-3 mb-4 message-bubble ${isUser ? "justify-end" : "justify-start"}`}>
      {!isUser && (
        /* AI Avatar - Groq Purple */
        <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold bg-gradient-to-br from-purple-600 to-cyan-500 text-white shadow-lg">
          ⚡
        </div>
      )}

      {/* Message Bubble */}
      <div className="flex flex-col gap-1 max-w-xs lg:max-w-md">
        <div
          className={`px-5 py-4 rounded-2xl shadow-lg ${
            isUser
              ? "bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-br-none ml-auto border border-purple-500/50"
              : "bg-slate-700 text-white rounded-bl-none border border-purple-700/50"
          }`}
        >
          <p className="wrap-break-word whitespace-pre-wrap text-lg leading-relaxed font-medium">{message.content}</p>
          {message.isStreaming && (
            <div className="mt-3 flex items-center gap-1.5">
              <div className="w-2 h-2 bg-cyan-400 rounded-full typing-dot" style={{ animationDelay: "0s" }}></div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full typing-dot" style={{ animationDelay: "0.2s" }}></div>
              <div className="w-2 h-2 bg-cyan-400 rounded-full typing-dot" style={{ animationDelay: "0.4s" }}></div>
            </div>
          )}
        </div>
        {/* Timestamp */}
        <div className={`text-sm text-purple-200 px-2 font-medium ${isUser ? "text-right" : "text-left"}`}>{time}</div>
      </div>

      {isUser && (
        /* User Avatar */
        <div className="shrink-0 w-10 h-10 rounded-full flex items-center justify-center text-lg font-bold bg-gradient-to-br from-cyan-500 to-purple-600 text-white shadow-lg">
          👤
        </div>
      )}
    </div>
  );
}
