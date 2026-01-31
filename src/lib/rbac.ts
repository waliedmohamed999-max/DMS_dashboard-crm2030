export type Role = "ADMIN" | "MANAGER" | "AGENT";

const pageAccess: Record<Role, string[]> = {
  ADMIN: ["*"],
  MANAGER: [
    "/",
    "/dashboard",
    "/channels",
    "/inbox",
    "/customers",
    "/campaigns",
    "/campaigns/send",
    "/templates",
    "/settings",
    "/bot-tree",
    "/incoming-messages",
    "/outgoing-messages",
    "/scheduled-messages",
    "/ads-messages",
    "/interactive-services",
    "/interactive-template-send",
    "/interactive-templates-workflow",
    "/organization-settings",
    "/store-platform",
    "/ticketing-system",
    "/my-data",
    "/notifications-ads",
    "/marketing-campaigns",
  ],
  AGENT: [
    "/",
    "/dashboard",
    "/inbox",
    "/customers",
    "/templates",
    "/incoming-messages",
    "/outgoing-messages",
    "/scheduled-messages",
    "/interactive-template-send",
  ],
};

const apiAccess: Record<Role, string[]> = {
  ADMIN: ["*"],
  MANAGER: [
    "/api/auth/me",
    "/api/dashboard",
    "/api/channels",
    "/api/customers",
    "/api/campaigns",
    "/api/templates",
    "/api/inbox",
    "/api/bot",
    "/api/integrations",
    "/api/webhooks",
    "/api/users",
  ],
  AGENT: [
    "/api/auth/me",
    "/api/dashboard",
    "/api/customers",
    "/api/templates",
    "/api/inbox",
    "/api/bot",
  ],
};

function matchPrefix(pathname: string, prefix: string) {
  if (prefix === "*") return true;
  if (pathname === prefix) return true;
  return pathname.startsWith(`${prefix}/`);
}

export function isAllowedPath(pathname: string, role: Role, isApi: boolean) {
  const access = isApi ? apiAccess : pageAccess;
  const prefixes = access[role] || [];
  if (prefixes.includes("*")) return true;
  return prefixes.some((prefix) => matchPrefix(pathname, prefix));
}
