import { useState } from "react";

function Chatbot({ isChatbotOpen, setIsChatbotOpen }) {
  const [messages, setMessages] = useState([]);
  const [prompt, setPrompt] = useState("");

  const sendMessage = () => {
    if (!prompt.trim()) return;

    setMessages([
      ...messages,
      {
        role: "You",
        text: prompt,
      },
    ]);

    setPrompt("");

    // Dummy AI Reply
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        {
          role: "AI",
          text: "Hello! This is a demo AI response.",
        },
      ]);
    }, 700);
  };

  return (
    <>
      {/* Floating Button */}
      <button
        onClick={() => setIsChatbotOpen(!isChatbotOpen)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full bg-blue-600 text-white shadow-xl hover:bg-blue-700 text-xl"
      >
        🤖
      </button>

      {/* Chat Window */}
      {isChatbotOpen && (
        <div className="fixed bottom-24 right-6 w-96 h-[550px] bg-white rounded-2xl shadow-2xl border flex flex-col">

          {/* Header */}
          <div className="bg-blue-600 text-white p-4 rounded-t-2xl flex justify-between items-center">
            <h2 className="font-bold text-lg">
              AI Assistant
            </h2>

            <button
              onClick={() => setIsChatbotOpen(false)}
              className="text-xl"
            >
              ✕
            </button>
          </div>

          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 bg-gray-100 space-y-3">

            {messages.length === 0 && (
              <div className="text-center text-gray-500 mt-20">
                Start a conversation...
              </div>
            )}

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`flex ${
                  msg.role === "You"
                    ? "justify-end"
                    : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[70%] px-4 py-2 rounded-xl ${
                    msg.role === "You"
                      ? "bg-blue-600 text-white"
                      : "bg-white shadow"
                  }`}
                >
                  <p className="text-sm font-semibold">
                    {msg.role}
                  </p>

                  <p>{msg.text}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Input */}
          <div className="p-3 border-t flex gap-2">
            <input
              type="text"
              placeholder="Type your message..."
              value={prompt}
              onChange={(e) => setPrompt(e.target.value)}
              onKeyDown={(e) =>
                e.key === "Enter" && sendMessage()
              }
              className="flex-1 border rounded-lg px-3 py-2 outline-none"
            />

            <button
              onClick={sendMessage}
              className="bg-blue-600 text-white px-5 rounded-lg hover:bg-blue-700"
            >
              Send
            </button>
          </div>

        </div>
      )}
    </>
  );
}

export default Chatbot;