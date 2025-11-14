"use client";

import { useEffect, useState, useRef } from "react";
import { AssetsService } from "@/lib/api";
import type { Comment } from "@/types";
import { formatDate } from "@/lib/utils/format";
import { ArrowUpIcon } from "@heroicons/react/16/solid";
import AutoGrowTextarea from "../ui/AutoGrowTextarea";

interface AssetMessagesProps {
  assetId: number;
}

const AssetMessages = ({ assetId }: AssetMessagesProps) => {
  const [message, setMessage] = useState("");
  const [comments, setComments] = useState<Comment[]>([]);
  const [loading, setLoading] = useState(true);

  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  /** Scroll to bottom */
  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  /** Fetch all comments */
  const loadComments = async () => {
    try {
      setLoading(true);
      const res: any = await AssetsService.getApiAssetsAssetIdComments(assetId);
      setComments(res || []);
      setTimeout(scrollToBottom, 50);
    } catch (err) {
      console.error("Failed to load comments:", err);
    } finally {
      setLoading(false);
    }
  };

  /** Send (POST) message */
  const handleSend = async () => {
    if (!message.trim()) return;

    try {
      await AssetsService.postApiAssetsAssetIdComments(assetId, {
        comment: message,
      });

      setMessage("");
      await loadComments();
    } catch (err) {
      console.error("Failed to post message:", err);
    }
  };

  /** initial load */
  useEffect(() => {
    loadComments();
  }, []);

  /** auto-scroll */
  useEffect(() => {
    scrollToBottom();
  }, [comments]);

  return (
    <div className="flex h-full flex-col md:h-[calc(100vh_-_110px)]">
      {/* Messages Area */}
      {/* Messages area (bottom aligned) */}
      <div className="flex flex-1 flex-col justify-end overflow-y-auto p-6">
        <div className="space-y-6">
          {!loading &&
            comments.map((msg) => (
              <div key={msg.id} className="flex items-start gap-3">
                {/* Avatar */}
                <div className="flex h-7 w-10 items-center justify-center rounded-lg bg-purple-600 font-semibold text-white">
                  {msg.name.charAt(0).toUpperCase()}
                </div>

                {/* Message */}
                <div className="flex w-full flex-col">
                  <p className="text-sm font-semibold text-white">{msg.name}</p>

                  <div className="mt-1 w-full rounded-2xl bg-[#1b1b1c] px-4 py-3 text-gray-200">
                    {msg.comment}
                  </div>

                  {/* Time */}
                  <span className="mt-1 text-right text-xs text-gray-500">
                    {formatDate(msg.timestamp, {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </span>
                </div>
              </div>
            ))}
        </div>

        <div ref={messagesEndRef} />
      </div>

      {/* Input Section */}
      <div className="border-t border-white/10 p-4">
        <div className="relative w-full">
          {/* Input field */}
          <AutoGrowTextarea
            value={message}
            onChange={(value) => setMessage(value)}
            placeholder="Write a message..."
            maxLines={4}
          />

          {/* Floating send button */}
          <button
            onClick={handleSend}
            disabled={!message.trim()}
            className="absolute bottom-3 right-3 flex h-10 w-10 items-center justify-center transition disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ArrowUpIcon className="h-5 w-5 text-gray-300" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default AssetMessages;
