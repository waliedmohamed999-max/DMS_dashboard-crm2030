export type ChannelStatus = "connected" | "disconnected" | "beta";

export interface Kpis {
  orders: number;
  customers: number;
  revenue: number;
  targetPercent: number;
}

export interface Channel {
  id: string;
  name: string;
  status: ChannelStatus;
}

export interface Conversation {
  id: string;
  channel: string;
  customerName: string;
  customerId?: string;
  lastMessage: string;
  updatedAt: string;
  status: "open" | "pending" | "closed";
  unreadCount: number;
}

export type MessageType = "text" | "image" | "video" | "audio" | "document";

export interface Message {
  id: string;
  sender: "customer" | "agent";
  text: string;
  type?: MessageType;
  mediaUrl?: string | null;
  timestamp: string;
}

export interface Customer {
  id: string;
  name: string;
  phone: string;
  email: string;
  country: string;
  totalOrders: number;
  totalSpent: number;
}

export interface Campaign {
  id: string;
  name: string;
  channel: string;
  channelId?: string;
  status: "draft" | "running" | "paused" | "completed";
  stats: {
    sent: number;
    delivered: number;
    replied: number;
  };
  createdAt?: string;
}

export interface Template {
  id: string;
  name: string;
  language: string;
  status: "approved" | "pending";
  variablesCount: number;
  updatedAt?: string;
}

export interface TemplateSendRequest {
  templateId: string;
  customerId: string;
  variables: Record<string, string>;
}

export interface TemplateSendResponse {
  success: boolean;
  requestId: string;
  sentAt: string;
}
