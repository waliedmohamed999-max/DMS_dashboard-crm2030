import React from "react";
import Badge from "../ui/badge/Badge";

const channelColorMap: Record<string, "success" | "warning" | "info" | "light"> =
  {
    WhatsApp: "success",
    Instagram: "warning",
    Facebook: "info",
    TikTok: "light",
  };

export default function ChannelBadge({ channel }: { channel: string }) {
  const color = channelColorMap[channel] || "light";
  return (
    <Badge size="sm" color={color} variant="light">
      {channel}
    </Badge>
  );
}
