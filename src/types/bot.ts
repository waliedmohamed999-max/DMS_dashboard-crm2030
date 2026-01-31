export type BotListItem = {
  id: number;
  name: string;
  code: string;
};

export type BotSubmenuRow = {
  id: number;
  order: number;
  interactive: boolean;
  enabled: boolean;
  hasChildren: boolean;
  name: string;
  code: string;
};

export type BotLinkedMessage = {
  id: number;
  code: string;
  action: string;
  position: "قبل" | "بعد";
  enabled: boolean;
};

export type BotKeyword = {
  id: number;
  keyword: string;
  action: string;
  message: string;
  filter: string;
  duration: string;
  enabled: boolean;
};

export type BotMessage = {
  id: number;
  title: string;
  code: string;
};

export type BotWorkHour = {
  id: number;
  day: string;
  schedule: string;
  period: string;
  from?: string;
  to?: string;
  outOfHoursMessage?: string;
  handoffMessage?: string;
};

export type BotDefinition = {
  id: number;
  key: string;
  value: string;
};

export type BotSetting = {
  id: number;
  label: string;
  enabled: boolean;
};
