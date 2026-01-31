export type Permission =
  | "users.create"
  | "users.edit"
  | "users.disable"
  | "company.edit"
  | "integrations.manage"
  | "customers.manage"
  | "campaigns.manage"
  | "templates.manage"
  | "messages.send";

export type Role = "ADMIN" | "MANAGER" | "AGENT";

const rolePermissions: Record<Role, Permission[]> = {
  ADMIN: [
    "users.create",
    "users.edit",
    "users.disable",
    "company.edit",
    "integrations.manage",
    "customers.manage",
    "campaigns.manage",
    "templates.manage",
    "messages.send",
  ],
  MANAGER: [
    "company.edit",
    "integrations.manage",
    "customers.manage",
    "campaigns.manage",
    "templates.manage",
    "messages.send",
  ],
  AGENT: ["messages.send"],
};

export function hasPermission(role: Role, permission: Permission) {
  return rolePermissions[role]?.includes(permission) ?? false;
}
