import React from "react";
import ChannelBadge from "./ChannelBadge";
import { Conversation } from "@/types/crm";

interface ConversationsListProps {
  conversations: Conversation[];
  activeId?: string | null;
  onSelect: (conversationId: string) => void;
  title?: string;
}

export default function ConversationsList({
  conversations,
  activeId,
  onSelect,
  title = "المحادثات",
}: ConversationsListProps) {
  return (
    <div className="rounded-2xl border border-gray-200 bg-white p-4 dark:border-gray-800 dark:bg-white/[0.03]">
      <div className="mb-4 flex items-center justify-between">
        <h2 className="text-base font-semibold text-gray-800 dark:text-white/90">{title}</h2>
        <span className="text-xs text-gray-500">{conversations.length} محادثة</span>
      </div>
      <div className="max-h-[520px] space-y-3 overflow-y-auto pr-1">
        {conversations.map((conversation) => {
          const isActive = conversation.id === activeId;
          return (
            <button
              key={conversation.id}
              onClick={() => onSelect(conversation.id)}
              className={`w-full rounded-xl border p-3 text-right transition ${
                isActive
                  ? "border-brand-300 bg-brand-50/60"
                  : "border-gray-100 hover:border-brand-200 hover:bg-gray-50"
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <ChannelBadge channel={conversation.channel} />
                  {conversation.unreadCount > 0 && (
                    <span className="rounded-full bg-brand-500 px-2 py-0.5 text-xs text-white">
                      {conversation.unreadCount}
                    </span>
                  )}
                </div>
                <span className="text-xs text-gray-400">{conversation.updatedAt}</span>
              </div>
              <div className="mt-2">
                <h3 className="text-sm font-semibold text-gray-800">{conversation.customerName}</h3>
                <p className="mt-1 line-clamp-1 text-xs text-gray-500">{conversation.lastMessage}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
