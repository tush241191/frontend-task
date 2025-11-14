"use client";

import { useState } from "react";

const AssetMessages = () => {
  const [message, setMessage] = useState("");

  return (
    <div className="flex h-full flex-col justify-between">
      {/* Messages */}
      <div className="space-y-6 overflow-y-auto p-6">
        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-full bg-purple-500" />
          <div>
            <p className="font-semibold text-white">John Doe</p>
            <p className="text-gray-300">
              Can we make the product more visible in the opening frame?
            </p>
            <span className="text-xs text-gray-500">00:02</span>
          </div>
        </div>

        <div className="flex items-start gap-3">
          <div className="h-10 w-10 rounded-full bg-green-500" />
          <div>
            <p className="font-semibold text-white">Jane Smith</p>
            <p className="text-gray-300">
              For sure! Our guidelines are at https://google.com.
            </p>
            <span className="text-xs text-gray-500">Nov 05, 14:41</span>
          </div>
        </div>
      </div>

      {/* Input */}
      <div className="border-t border-white/10 p-4">
        <div className="flex items-center gap-3">
          <input
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Write a message..."
            className="flex-1 rounded-xl bg-[#1b1b1c] px-4 py-3 text-white"
          />
          <button className="rounded-xl bg-purple-600 p-3 text-white hover:bg-purple-700">
            Send
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssetMessages;
